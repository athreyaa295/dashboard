import { Component, OnInit, OnDestroy } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TaskService } from '../../services/task.service';
import { Task } from '../../models/task.model';
import { MaterialModule } from '../../shared/material.module';
import { BaseChartDirective } from 'ng2-charts';

// Chart.js imports needed for ng2-charts
import { Chart, ArcElement, Tooltip, Legend, DoughnutController } from 'chart.js';
import { Subscription } from 'rxjs';

Chart.register(ArcElement, Tooltip, Legend, DoughnutController);

/**
 * DashboardComponent
 * ---------------------------------------------------------
 * Displays three summary stat cards, a doughnut chart, and a quick task view.
 *
 * NOTE: Uses Angular 17+ built-in @if control flow.
 */
@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [RouterLink, MaterialModule, BaseChartDirective],
  template: `
    <section class="dashboard">
      <header class="page-header">
        <div>
          <h1>Welcome back, Frontend Dev 👋</h1>
          <p class="subtitle mt-1">Here is what's happening with your projects today.</p>
        </div>
        <button mat-raised-button color="primary" routerLink="/tasks" class="header-action">
          <mat-icon>add_task</mat-icon>
          Manage Tasks
        </button>
      </header>

      <!-- ── Stat cards ── -->
      <div class="cards-grid fade-in">
        
        <mat-card class="stat-card blue-gradient elevation-z4">
          <mat-card-content>
            <div class="stat-icon-wrapper"><mat-icon>assignment</mat-icon></div>
            <div class="stat-details">
              <span class="stat-value">{{ totalCount }}</span>
              <span class="stat-label">Total Tasks</span>
            </div>
          </mat-card-content>
        </mat-card>

        <mat-card class="stat-card green-gradient elevation-z4">
          <mat-card-content>
            <div class="stat-icon-wrapper"><mat-icon>check_circle</mat-icon></div>
            <div class="stat-details">
              <span class="stat-value">{{ completedCount }}</span>
              <span class="stat-label">Completed</span>
            </div>
            @if (totalCount > 0) {
              <div class="stat-badge">+{{ completedPercent }}%</div>
            }
          </mat-card-content>
        </mat-card>

        <mat-card class="stat-card amber-gradient elevation-z4">
          <mat-card-content>
            <div class="stat-icon-wrapper"><mat-icon>hourglass_empty</mat-icon></div>
            <div class="stat-details">
              <span class="stat-value">{{ pendingCount }}</span>
              <span class="stat-label">Pending</span>
            </div>
          </mat-card-content>
        </mat-card>

      </div>

      <!-- ── Secondary Row ── -->
      <div class="metrics-row fade-in-delay">
        
        <!-- Chart Section -->
        <mat-card class="chart-card elevation-z2">
          <mat-card-header>
            <mat-card-title>Task Breakdown</mat-card-title>
            <mat-card-subtitle>Status overview</mat-card-subtitle>
          </mat-card-header>
          <mat-card-content class="chart-container">
            @if(totalCount > 0) {
              <canvas baseChart
                [data]="doughnutChartData"
                [type]="'doughnut'"
                [options]="chartOptions">
              </canvas>
            } @else {
              <div class="empty-chart">No tasks data available</div>
            }
          </mat-card-content>
        </mat-card>

        <!-- Progress Overview -->
        <mat-card class="progress-card elevation-z2">
          <mat-card-header>
            <mat-card-title>Current Progress</mat-card-title>
            <button mat-icon-button class="header-more"><mat-icon>more_vert</mat-icon></button>
          </mat-card-header>
          <mat-card-content>
            
            <div class="progress-item mt-4">
              <div class="progress-header">
                <span class="progress-title">Overall Completion</span>
                <span class="progress-percent font-bold">{{ completedPercent }}%</span>
              </div>
              <mat-progress-bar mode="determinate" [value]="completedPercent" color="primary"></mat-progress-bar>
            </div>

            <div class="divider my-6"></div>

            <h3 class="recent-title mb-4">Recent Tasks</h3>
            <mat-nav-list class="recent-list">
              @for (task of recentTasks; track task.id) {
                <a mat-list-item routerLink="/tasks" class="recent-task-item">
                  <mat-icon matListItemIcon [class.text-green]="task.completed" [class.text-amber]="!task.completed">
                    {{ task.completed ? 'check_circle' : 'radio_button_unchecked' }}
                  </mat-icon>
                  <span matListItemTitle class="truncate">{{ task.title }}</span>
                  <span matListItemLine class="text-xs text-mono text-gray">ID: #{{ task.id }}</span>
                </a>
              }
            </mat-nav-list>

          </mat-card-content>
        </mat-card>

      </div>

    </section>
  `,
  styles: [`
    /* Typography & Utilities */
    .dashboard { animation: fadeIn 0.4s ease; }
    .page-header { 
      display: flex; 
      justify-content: space-between; 
      align-items: center;
      margin-bottom: 32px; 
    }
    .page-header h1 { font-size: 2rem; color: #1e293b; margin: 0; font-weight: 700; letter-spacing: -0.5px; }
    .subtitle { color: #64748b; font-size: 1rem; }
    .mt-1 { margin-top: 4px; }
    .mt-4 { margin-top: 16px; }
    .mb-4 { margin-bottom: 16px; }
    .my-6 { margin-top: 24px; margin-bottom: 24px; }
    .font-bold { font-weight: 600; }
    .text-xs { font-size: 0.75rem; }
    .text-gray { color: #94a3b8; }
    .text-mono { font-family: monospace; }
    .truncate { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; max-width: 250px; }
    .text-green { color: #10b981; }
    .text-amber { color: #f59e0b; }
    .divider { height: 1px; background: #e2e8f0; width: 100%; }

    .header-action { padding: 0 24px; border-radius: 8px; font-weight: 600; letter-spacing: 0.5px; }
    .header-more { position: absolute; right: 8px; top: 8px; color: #94a3b8; }

    /* Animations */
    @keyframes fadeIn { from { opacity: 0; transform: translateY(15px); } to { opacity: 1; transform: translateY(0); } }
    .fade-in { animation: fadeIn 0.5s ease; }
    .fade-in-delay { animation: fadeIn 0.5s ease 0.1s both; }

    /* ── Stat cards ── */
    .cards-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
      gap: 24px;
      margin-bottom: 32px;
    }

    .stat-card {
      border-radius: 16px;
      overflow: hidden;
      transition: transform 0.2s, box-shadow 0.2s;
      cursor: default;
    }
    .stat-card:hover {
      transform: translateY(-4px);
      box-shadow: 0 12px 24px rgba(0,0,0,0.12) !important;
    }
    
    .blue-gradient { background: linear-gradient(135deg, #4f46e5 0%, #3b82f6 100%); color: white; }
    .green-gradient { background: linear-gradient(135deg, #059669 0%, #10b981 100%); color: white; }
    .amber-gradient { background: linear-gradient(135deg, #d97706 0%, #f59e0b 100%); color: white; }

    .stat-card mat-card-content {
      display: flex;
      align-items: center;
      padding: 24px !important;
      position: relative;
    }

    .stat-icon-wrapper {
      background: rgba(255,255,255,0.2);
      width: 56px; height: 56px;
      border-radius: 16px;
      display: flex; align-items: center; justify-content: center;
      margin-right: 20px;
    }
    .stat-icon-wrapper mat-icon { font-size: 32px; width: 32px; height: 32px; color: white; }

    .stat-details { display: flex; flex-direction: column; }
    .stat-value { font-size: 2.25rem; font-weight: 700; line-height: 1; letter-spacing: -1px; }
    .stat-label { font-size: 0.875rem; font-weight: 500; opacity: 0.9; margin-top: 6px; letter-spacing: 0.5px; }

    .stat-badge {
      position: absolute; right: 24px; top: 24px;
      background: rgba(255,255,255,0.25);
      padding: 4px 10px; border-radius: 20px;
      font-size: 0.75rem; font-weight: 700;
      backdrop-filter: blur(4px);
    }

    /* ── Metrics Row ── */
    .metrics-row {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 24px;
    }

    .chart-card, .progress-card {
      border-radius: 16px; padding: 12px;
      background: #ffffff;
    }

    .chart-container {
      position: relative; height: 260px;
      display: flex; justify-content: center; align-items: center;
      padding: 20px 0;
    }

    .recent-list { padding-top: 0; }
    .recent-title { color: #334155; font-size: 1.1rem; font-weight: 600; margin: 0; }
    .recent-task-item { border-radius: 8px; transition: background 0.2s; }
    .recent-task-item:hover { background: #f8fafc; }

    @media (max-width: 1024px) {
      .metrics-row { grid-template-columns: 1fr; }
    }
  `]
})
export class DashboardComponent implements OnInit, OnDestroy {

  totalCount = 0;
  completedCount = 0;
  pendingCount = 0;
  completedPercent = 0;
  recentTasks: Task[] = [];

  private sub_tasks!: Subscription;

  // Chart Setup
  public doughnutChartData: any = {
    labels: ['Completed', 'Pending'],
    datasets: [{
      data: [0, 0],
      backgroundColor: ['#10b981', '#f59e0b'],
      hoverBackgroundColor: ['#059669', '#d97706'],
      borderWidth: 0,
    }]
  };

  public chartOptions: any = {
    responsive: true,
    maintainAspectRatio: false,
    cutout: '75%',
    plugins: {
      legend: { position: 'bottom', labels: { usePointStyle: true, padding: 20, font: { family: 'Inter', size: 13 } } }
    }
  };

  constructor(private taskService: TaskService) { }

  ngOnInit(): void {
    // Subscribe to live task updates from the service
    this.sub_tasks = this.taskService.tasks$.subscribe((tasks: Task[]) => {
      this.totalCount = tasks.length;
      this.completedCount = tasks.filter(t => t.completed).length;
      this.pendingCount = tasks.filter(t => !t.completed).length;

      // Update chart
      this.doughnutChartData.datasets[0].data = [this.completedCount, this.pendingCount];
      // trigger angular change detection to update the chart (ng2-charts relies on object mutation)
      this.doughnutChartData = { ...this.doughnutChartData };

      this.recentTasks = tasks.slice(-3).reverse(); // show last 3 created tasks

      // Avoid divide-by-zero
      this.completedPercent = this.totalCount > 0
        ? Math.round((this.completedCount / this.totalCount) * 100)
        : 0;
    });
  }

  ngOnDestroy(): void {
    if (this.sub_tasks) this.sub_tasks.unsubscribe();
  }
}
