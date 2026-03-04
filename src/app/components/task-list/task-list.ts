import { Component, OnInit, OnDestroy } from '@angular/core';
import { TaskService } from '../../services/task.service';
import { Task, TaskFilter } from '../../models/task.model';
import { AddTaskComponent } from '../add-task/add-task';
import { MaterialModule } from '../../shared/material.module';
import { MatTableDataSource } from '@angular/material/table';
import { Subscription } from 'rxjs';

/**
 * TaskListComponent
 * ---------------------------------------------------------
 * Full task manager page. Uses Material Data Table.
 */
@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [AddTaskComponent, MaterialModule],
  template: `
    <section class="task-page">

      <header class="page-header">
        <h1>Task Manager</h1>
        <p class="subtitle mt-1">Organize and track your daily priorities.</p>
      </header>

      <!-- Add task form -->
      <app-add-task (taskAdded)="onTaskAdded($event)"></app-add-task>

      <!-- Toolbar & Filters -->
      <div class="table-toolbar">
        
        <mat-button-toggle-group [value]="activeFilter" (change)="setFilter($event.value)" class="filter-group">
          @for (f of filterOptions; track f.value) {
            <mat-button-toggle [value]="f.value">
              <span class="filter-label">{{ f.label }}</span>
              <span class="filter-badge">{{ getCount(f.value) }}</span>
            </mat-button-toggle>
          }
        </mat-button-toggle-group>

        <!-- Search Feature could go here -->
        <span class="spacer"></span>
        <button mat-icon-button (click)="refresh()" aria-label="Refresh Data">
          <mat-icon>refresh</mat-icon>
        </button>

      </div>

      <!-- Material Table -->
      <mat-card class="table-card elevation-z3">
        @if (dataSource.data.length > 0) {
          <table mat-table [dataSource]="dataSource" class="tasks-table">
            
            <!-- Checkbox Column -->
            <ng-container matColumnDef="select">
              <th mat-header-cell *matHeaderCellDef class="w-12"></th>
              <td mat-cell *matCellDef="let task" class="w-12 px-4">
                <mat-checkbox 
                  (click)="$event.stopPropagation()"
                  (change)="toggleTask(task.id)"
                  [checked]="task.completed"
                  color="primary">
                </mat-checkbox>
              </td>
            </ng-container>

            <!-- ID Column -->
            <ng-container matColumnDef="id">
              <th mat-header-cell *matHeaderCellDef class="font-bold text-gray">ID</th>
              <td mat-cell *matCellDef="let task" class="text-xs text-mono text-gray">#{{ task.id }}</td>
            </ng-container>

            <!-- Title Column -->
            <ng-container matColumnDef="title">
              <th mat-header-cell *matHeaderCellDef class="font-bold text-gray">Title</th>
              <td mat-cell *matCellDef="let task" [class.line-through]="task.completed" [class.text-muted]="task.completed">
                {{ task.title }}
              </td>
            </ng-container>

            <!-- Status Column -->
            <ng-container matColumnDef="status">
              <th mat-header-cell *matHeaderCellDef class="font-bold text-gray">Status</th>
              <td mat-cell *matCellDef="let task">
                <span class="status-chip" [class.bg-green]="task.completed" [class.bg-amber]="!task.completed">
                  {{ task.completed ? 'Done' : 'In Progress' }}
                </span>
              </td>
            </ng-container>

            <!-- Priority Column -->
            <ng-container matColumnDef="priority">
              <th mat-header-cell *matHeaderCellDef class="font-bold text-gray">Priority</th>
              <td mat-cell *matCellDef="let task">
                <span class="priority-indicator" [class]="'priority-' + task.priority.toLowerCase()">
                  <mat-icon class="priority-icon">
                    {{ task.priority === 'High' ? 'arrow_upward' : task.priority === 'Medium' ? 'remove' : 'arrow_downward' }}
                  </mat-icon>
                  {{ task.priority }}
                </span>
              </td>
            </ng-container>

            <!-- Due Date Column -->
            <ng-container matColumnDef="dueDate">
              <th mat-header-cell *matHeaderCellDef class="font-bold text-gray">Due Date</th>
              <td mat-cell *matCellDef="let task" class="text-sm">
                 <mat-icon class="date-icon text-gray">calendar_today</mat-icon> {{ task.dueDate }}
              </td>
            </ng-container>

            <!-- Actions Column -->
            <ng-container matColumnDef="actions">
              <th mat-header-cell *matHeaderCellDef class="text-right pr-6 font-bold text-gray">Actions</th>
              <td mat-cell *matCellDef="let task" class="text-right pr-6">
                
                <button mat-icon-button color="accent" matTooltip="Edit Task">
                    <mat-icon>edit</mat-icon>
                </button>

                <button mat-icon-button color="warn" matTooltip="Delete" (click)="deleteTask(task.id)">
                    <mat-icon>delete_outline</mat-icon>
                </button>
                
              </td>
            </ng-container>

            <tr mat-header-row *matHeaderRowDef="displayedColumns; sticky: true"></tr>
            <tr mat-row *matRowDef="let row; columns: displayedColumns;" class="task-row"></tr>
          </table>
        } @else {
          <!-- Empty state -->
          <div class="empty-state">
            <mat-icon class="empty-icon text-disabled">inbox</mat-icon>
            <h2>No Tasks Found</h2>
            <p class="text-disabled">There are no {{ activeFilter === 'all' ? '' : activeFilter }} tasks right now.</p>
          </div>
        }
      </mat-card>

    </section>
  `,
  styles: [`
    .task-page { animation: fadeIn 0.4s ease; padding-bottom: 40px; }

    @keyframes fadeIn {
      from { opacity: 0; transform: translateY(10px); }
      to   { opacity: 1; transform: translateY(0); }
    }

    .page-header { margin-bottom: 32px; }
    .page-header h1 { font-size: 2rem; color: #1e293b; margin: 0; font-weight: 700; letter-spacing: -0.5px; }
    .subtitle { color: #64748b; font-size: 1rem; }
    .mt-1 { margin-top: 4px; }
    .w-12 { width: 3rem; }
    .px-4 { padding-left: 1rem; padding-right: 1rem; }
    .pr-6 { padding-right: 1.5rem; }
    .text-right { text-align: right; }
    
    .text-xs { font-size: 0.75rem; }
    .text-sm { font-size: 0.875rem; }
    .text-gray { color: #64748b; }
    .text-mono { font-family: monospace; letter-spacing: 0.5px; }
    .font-bold { font-weight: 600; }
    
    .spacer { flex: 1; }

    /* ── Toolbar ── */
    .table-toolbar {
      display: flex;
      align-items: center;
      margin-bottom: 16px;
    }

    .filter-group {
      border-radius: 8px;
      box-shadow: 0 1px 3px rgba(0,0,0,0.1);
    }

    .filter-label { font-weight: 500; font-size: 0.875rem; }
    
    .filter-badge {
      display: inline-block;
      min-width: 20px;
      padding: 2px 6px;
      margin-left: 8px;
      border-radius: 12px;
      background: #e2e8f0;
      color: #334155;
      font-size: 0.75rem;
      font-weight: 700;
      text-align: center;
    }

    /* Target the selected button to highlight the badge */
    ::ng-deep .mat-button-toggle-checked .filter-badge {
      background: rgba(255,255,255,0.25);
      color: white;
    }

    ::ng-deep .mat-button-toggle-checked {
      background-color: #6366f1 !important;
      color: white !important;
    }

    /* ── Table & Cards ── */
    .table-card {
      border-radius: 12px;
      overflow: hidden;
      background: white;
      padding: 0 !important;
    }

    .tasks-table {
      width: 100%;
    }

    tr.mat-mdc-header-row {
      background-color: #f8fafc;
    }

    .task-row {
      transition: background-color 0.2s;
    }
    .task-row:hover {
      background-color: #f8fafc;
    }

    .line-through { text-decoration: line-through; }
    .text-muted { color: #94a3b8; }

    /* Chips */
    .status-chip {
      padding: 4px 12px;
      border-radius: 16px;
      font-size: 0.75rem;
      font-weight: 600;
      letter-spacing: 0.5px;
    }
    .bg-green { background: #d1fae5; color: #065f46; }
    .bg-amber { background: #fef3c7; color: #92400e; }

    /* Priority Indicator */
    .priority-indicator {
      display: inline-flex;
      align-items: center;
      font-size: 0.85rem;
      font-weight: 500;
    }
    .priority-icon {
      font-size: 16px;
      width: 16px;
      height: 16px;
      margin-right: 4px;
    }

    .priority-high { color: #ef4444; }
    .priority-medium { color: #3b82f6; }
    .priority-low { color: #84cc16; }

    .date-icon { font-size: 14px; width: 14px; height: 14px; vertical-align: middle; margin-right: 4px; }
    .text-disabled { color: #cbd5e1; }

    /* Empty state */
    .empty-state {
      text-align: center;
      padding: 64px 20px;
    }
    .empty-icon { font-size: 64px; width: 64px; height: 64px; margin-bottom: 24px; }
    .empty-state h2 { font-size: 1.5rem; color: #334155; margin-bottom: 8px; }
  `]
})
export class TaskListComponent implements OnInit, OnDestroy {

  allTasks: Task[] = [];

  // Material Table Data Source
  dataSource = new MatTableDataSource<Task>([]);
  displayedColumns: string[] = ['select', 'id', 'title', 'status', 'priority', 'dueDate', 'actions'];

  activeFilter: TaskFilter = 'all';

  filterOptions: { label: string; value: TaskFilter }[] = [
    { label: 'All Tasks', value: 'all' },
    { label: 'In Progress', value: 'pending' },
    { label: 'Completed', value: 'completed' }
  ];

  private taskSub!: Subscription;

  constructor(private taskService: TaskService) { }

  ngOnInit(): void {
    // Reactively track task list from the service
    this.taskSub = this.taskService.tasks$.subscribe((tasks: Task[]) => {
      this.allTasks = tasks;
      this.applyFilter();
    });
  }

  ngOnDestroy(): void {
    if (this.taskSub) this.taskSub.unsubscribe();
  }

  onTaskAdded(title: string): void {
    this.taskService.addTask(title);
  }

  toggleTask(id: number): void {
    this.taskService.toggleTask(id);
  }

  deleteTask(id: number): void {
    this.taskService.deleteTask(id);
  }

  // Triggered manually from header toolbar to reload from API structure
  refresh(): void {
    // In a real app this would trigger an API re-fetch
    this.applyFilter();
  }

  setFilter(filter: TaskFilter): void {
    this.activeFilter = filter;
    this.applyFilter();
  }

  getCount(filter: TaskFilter): number {
    if (filter === 'all') return this.allTasks.length;
    if (filter === 'completed') return this.allTasks.filter(t => t.completed).length;
    return this.allTasks.filter(t => !t.completed).length;
  }

  private applyFilter(): void {
    let filtered: Task[] = [];
    switch (this.activeFilter) {
      case 'completed': filtered = this.allTasks.filter(t => t.completed); break;
      case 'pending': filtered = this.allTasks.filter(t => !t.completed); break;
      default: filtered = [...this.allTasks];
    }
    // Update Material Table
    this.dataSource.data = filtered;
  }
}
