import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from './components/navbar/navbar';
import { SidebarComponent } from './components/sidebar/sidebar.component';
import { MaterialModule } from './shared/material.module';

/**
 * Root application component.
 * Features a Material Sidenav responsive layout.
 */
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, NavbarComponent, SidebarComponent, MaterialModule],
  template: `
    <mat-sidenav-container class="app-container" autosize>
      
      <!-- Left Sidebar -->
      <mat-sidenav mode="side" opened class="sidebar-slot border-right">
        <app-sidebar></app-sidebar>
      </mat-sidenav>

      <!-- Main Content Area -->
      <mat-sidenav-content class="content-wrapper">
        
        <!-- Top Toolbar -->
        <app-navbar></app-navbar>

        <!-- Route Component -->
        <main class="main-content">
          <router-outlet></router-outlet>
        </main>

      </mat-sidenav-content>
      
    </mat-sidenav-container>
  `,
  styles: [`
    .app-container {
      height: 100vh;
      background-color: #f8fafc; /* light modern gray */
    }

    .sidebar-slot {
      width: 250px;
      border-right: none !important;
    }

    .content-wrapper {
      display: flex;
      flex-direction: column;
      height: 100vh;
      overflow-x: hidden;
    }

    .main-content {
      flex: 1;
      padding: 32px 40px;
      max-width: 1400px;
      margin: 0 auto;
      width: 100%;
      overflow-y: auto;
    }

    @media (max-width: 768px) {
      .main-content {
        padding: 24px 16px;
      }
    }
  `]
})
export class App {
  title = 'task-manager-dashboard';
}
