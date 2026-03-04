import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable } from 'rxjs';
import { Task } from '../models/task.model';

/**
 * TaskService
 * ---------------------------------------------------------
 * Responsible for:
 *   - Fetching initial task list from JSONPlaceholder API
 *   - Maintaining a local in-memory copy via BehaviorSubject
 *   - Providing add / delete / toggle-complete operations
 *
 * Components subscribe to `tasks$` to receive live updates
 * whenever the task list changes.
 */
@Injectable({
    providedIn: 'root'
})
export class TaskService {

    /** JSONPlaceholder endpoint – we load the first 20 todos */
    private readonly API_URL = 'https://jsonplaceholder.typicode.com/todos?_limit=20';

    /** Internal state – the authoritative task list */
    private tasksSubject = new BehaviorSubject<Task[]>([]);

    /** Public observable that components subscribe to */
    tasks$: Observable<Task[]> = this.tasksSubject.asObservable();

    /** Auto-increment counter for locally-created tasks */
    private nextId = 10000;

    constructor(private http: HttpClient) {
        this.loadTasksFromApi();
    }

    // ─────────────────────────────────────────────
    // API
    // ─────────────────────────────────────────────

    /**
     * Fetch tasks from the REST API and populate local state.
     * Only called once on service instantiation.
     */
    private loadTasksFromApi(): void {
        this.http.get<any[]>(this.API_URL).subscribe({
            next: (data) => {
                const priorities = ['High', 'Medium', 'Low'];
                const tasks: Task[] = data.map(item => {
                    const randomPriority = priorities[Math.floor(Math.random() * priorities.length)];
                    const randomDays = Math.floor(Math.random() * 10);
                    const date = new Date();
                    date.setDate(date.getDate() + randomDays);

                    return {
                        id: item.id,
                        title: item.title,
                        completed: item.completed,
                        priority: randomPriority,
                        dueDate: date.toISOString().split('T')[0]
                    };
                });
                this.tasksSubject.next(tasks);
            },
            error: (err) => {
                console.error('Failed to fetch tasks from API:', err);
                // Fall back to empty list so the app still works
                this.tasksSubject.next([]);
            }
        });
    }

    // ─────────────────────────────────────────────
    // READ helpers (synchronous snapshots)
    // ─────────────────────────────────────────────

    /** Returns the current task list snapshot */
    getTasks(): Task[] {
        return this.tasksSubject.getValue();
    }

    /** Returns only completed tasks */
    getCompletedTasks(): Task[] {
        return this.getTasks().filter(t => t.completed);
    }

    /** Returns only pending (incomplete) tasks */
    getPendingTasks(): Task[] {
        return this.getTasks().filter(t => !t.completed);
    }

    // ─────────────────────────────────────────────
    // WRITE operations (local state only)
    // ─────────────────────────────────────────────

    /**
     * Add a brand-new task with the given title.
     * New tasks start as pending (completed = false).
     */
    addTask(title: string): void {
        const date = new Date();
        date.setDate(date.getDate() + 3); // default 3 days from now
        const newTask: Task = {
            id: this.nextId++,
            title: title.trim(),
            completed: false,
            priority: 'Medium',
            dueDate: date.toISOString().split('T')[0]
        };
        const updated = [...this.getTasks(), newTask];
        this.tasksSubject.next(updated);
    }

    /**
     * Toggle the completed status of a task by its id.
     */
    toggleTask(id: number): void {
        const updated = this.getTasks().map(t =>
            t.id === id ? { ...t, completed: !t.completed } : t
        );
        this.tasksSubject.next(updated);
    }

    /**
     * Permanently remove a task by its id.
     */
    deleteTask(id: number): void {
        const updated = this.getTasks().filter(t => t.id !== id);
        this.tasksSubject.next(updated);
    }

    /**
     * Edit a task's full properties.
     */
    editTask(updatedTask: Task): void {
        const updated = this.getTasks().map(t =>
            t.id === updatedTask.id ? updatedTask : t
        );
        this.tasksSubject.next(updated);
    }
}
