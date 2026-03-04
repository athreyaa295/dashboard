/* ──────────────────────────────────────────────
   app.routes.ts  –  Application routing config
   Routes:
     /           →  redirect to /dashboard
     /dashboard  →  DashboardComponent
     /tasks      →  TaskListComponent
────────────────────────────────────────────── */
import { Routes } from '@angular/router';
import { DashboardComponent } from './components/dashboard/dashboard';
import { TaskListComponent } from './components/task-list/task-list';

export const routes: Routes = [
    { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
    { path: 'dashboard', component: DashboardComponent },
    { path: 'tasks', component: TaskListComponent },
    { path: '**', redirectTo: 'dashboard' }   // catch-all fallback
];
