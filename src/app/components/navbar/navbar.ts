import { Component } from '@angular/core';
import { MaterialModule } from '../../shared/material.module';

/**
 * NavbarComponent
 * Top toolbar acting as a header
 */
@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [MaterialModule],
  template: `
    <mat-toolbar color="primary" class="top-navbar bg-gradient-primary">
      <div class="toolbar-spacer"></div>

      <!-- Action Icons -->
      <button mat-icon-button aria-label="Notifications" class="toolbar-btn">
        <mat-icon matBadge="3" matBadgeColor="accent">notifications</mat-icon>
      </button>

      <button mat-icon-button aria-label="Settings" class="toolbar-btn">
        <mat-icon>settings</mat-icon>
      </button>

      <!-- User Profile -->
      <div class="user-profile">
        <img src="https://ui-avatars.com/api/?name=Frontend+Dev&background=6366f1&color=fff" alt="User" class="avatar">
        <span class="user-name">Frontend Dev</span>
        <mat-icon class="dropdown-icon">expand_more</mat-icon>
      </div>
    </mat-toolbar>
  `,
  styles: [`
    .top-navbar {
      height: 64px;
      display: flex;
      align-items: center;
      padding: 0 24px;
      box-shadow: 0 4px 12px rgba(0,0,0,0.05);
      z-index: 10;
    }

    .toolbar-spacer {
      flex: 1 1 auto;
    }

    .toolbar-btn {
      color: rgba(255,255,255,0.7);
      margin-left: 8px;
      transition: color 0.2s;
    }
    .toolbar-btn:hover {
      color: white;
    }

    .user-profile {
      display: flex;
      align-items: center;
      margin-left: 24px;
      padding-left: 24px;
      border-left: 1px solid rgba(255,255,255,0.2);
      cursor: pointer;
    }

    .avatar {
      width: 36px;
      height: 36px;
      border-radius: 50%;
      margin-right: 12px;
      border: 2px solid rgba(255,255,255,0.2);
    }

    .user-name {
      font-size: 0.9rem;
      font-weight: 500;
      letter-spacing: 0.5px;
    }

    .dropdown-icon {
      color: rgba(255,255,255,0.7);
      margin-left: 4px;
      font-size: 20px;
    }
  `]
})
export class NavbarComponent { }
