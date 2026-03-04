import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { MaterialModule } from '../../shared/material.module';

@Component({
    selector: 'app-sidebar',
    standalone: true,
    imports: [RouterLink, RouterLinkActive, MaterialModule],
    template: `
    <div class="sidebar-container bg-gradient-primary">
      <div class="brand">
        <mat-icon class="brand-icon">check_circle</mat-icon>
        <span class="brand-text">TaskFlow</span>
      </div>

      <div class="nav-section">
        <p class="nav-title">MAIN MENU</p>
        <mat-nav-list>
          <a mat-list-item routerLink="/dashboard" routerLinkActive="active" class="nav-item">
            <mat-icon matListItemIcon>dashboard</mat-icon>
            <span matListItemTitle>Dashboard</span>
          </a>
          <a mat-list-item routerLink="/tasks" routerLinkActive="active" class="nav-item">
            <mat-icon matListItemIcon>list_alt</mat-icon>
            <span matListItemTitle>Tasks</span>
          </a>
        </mat-nav-list>
      </div>

      <div class="sidebar-footer">
        <mat-icon class="footer-icon">verified_user</mat-icon>
        <span>Pro Plan Active</span>
      </div>
    </div>
  `,
    styles: [`
    .sidebar-container {
      height: 100%;
      display: flex;
      flex-direction: column;
      box-shadow: 2px 0 10px rgba(0,0,0,0.1);
      width: 250px;
    }

    .brand {
      height: 64px; /* Matches navbar height */
      display: flex;
      align-items: center;
      padding: 0 24px;
      border-bottom: 1px solid rgba(255,255,255,0.1);
    }

    .brand-icon {
      color: #38ef7d;
      margin-right: 12px;
      font-size: 28px;
      width: 28px;
      height: 28px;
    }

    .brand-text {
      font-size: 1.25rem;
      font-weight: 600;
      letter-spacing: 0.5px;
    }

    .nav-section {
      padding: 24px 12px;
      flex: 1;
    }

    .nav-title {
      font-size: 0.75rem;
      color: rgba(255,255,255,0.5);
      font-weight: 700;
      letter-spacing: 1px;
      margin-bottom: 8px;
      padding-left: 16px;
    }

    .nav-item {
      border-radius: 8px;
      margin-bottom: 8px;
      color: rgba(255,255,255,0.7) !important;
      transition: all 0.2s ease;
    }

    .nav-item:hover {
      background: rgba(255,255,255,0.08);
      color: white !important;
    }

    .nav-item.active {
      background: rgba(99, 102, 241, 0.4);
      color: white !important;
      border-left: 4px solid #818cf8;
    }

    .sidebar-footer {
      padding: 24px;
      display: flex;
      align-items: center;
      gap: 12px;
      border-top: 1px solid rgba(255,255,255,0.1);
      font-size: 0.85rem;
      color: rgba(255,255,255,0.6);
    }
    .footer-icon { font-size: 20px; width: 20px; height: 20px; color: #fbbf24; }
  `]
})
export class SidebarComponent { }
