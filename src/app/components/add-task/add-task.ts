import { Component, EventEmitter, Output, ViewChild, ElementRef } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MaterialModule } from '../../shared/material.module';

/**
 * AddTaskComponent
 * ---------------------------------------------------------
 * Renders a sleek Material form to add a new task.
 */
@Component({
  selector: 'app-add-task',
  standalone: true,
  imports: [FormsModule, MaterialModule],
  template: `
    <mat-card class="add-task-card elevation-z2">
      <mat-card-content class="form-container">
        
        <mat-form-field appearance="outline" class="input-field" color="primary">
          <mat-label>What needs to be done?</mat-label>
          <input
            matInput
            type="text"
            placeholder="e.g., Finalize project report"
            [(ngModel)]="newTitle"
            (keydown.enter)="submit()"
            maxlength="120"
            autocomplete="off"
            #taskInput
          />
          <mat-icon matPrefix class="add-icon text-primary">add_circle_outline</mat-icon>
          @if(newTitle) {
            <button mat-icon-button matSuffix (click)="newTitle=''" aria-label="Clear">
              <mat-icon>close</mat-icon>
            </button>
          }
          <mat-hint align="end">{{newTitle.length || 0}}/120</mat-hint>
        </mat-form-field>

        <button
          mat-flat-button
          color="primary"
          class="btn-submit"
          [disabled]="!newTitle.trim()"
          (click)="submit()"
        >
          Add Task
        </button>
      </mat-card-content>
    </mat-card>
  `,
  styles: [`
    .add-task-card {
      border-radius: 12px;
      margin-bottom: 32px;
    }

    .form-container {
      display: flex;
      gap: 16px;
      align-items: flex-start;
      padding: 24px;
    }

    .input-field {
      flex: 1;
    }

    .add-icon { color: #6366f1; margin-right: 8px; }

    .btn-submit {
      margin-top: 4px; /* aligned to input inside form field */
      height: 52px;
      border-radius: 8px;
      padding: 0 32px;
      font-size: 1rem;
      letter-spacing: 0.5px;
      font-weight: 600;
    }

    ::ng-deep .mat-mdc-form-field-subscript-wrapper {
      margin-top: 4px !important;
    }

    @media (max-width: 600px) {
      .form-container { flex-direction: column; gap: 8px; }
      .btn-submit { width: 100%; margin-top: 0; }
    }
  `]
})
export class AddTaskComponent {
  newTitle = '';
  @Output() taskAdded = new EventEmitter<string>();

  submit(): void {
    const title = this.newTitle.trim();
    if (title) {
      this.taskAdded.emit(title);
      this.newTitle = '';
    }
  }
}
