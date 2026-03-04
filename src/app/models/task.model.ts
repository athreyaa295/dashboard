/**
 * Task model interface
 * Represents a single task/todo item in the application
 */
export interface Task {
    id: number;
    title: string;
    completed: boolean;
    priority: string;
    dueDate: string;
}

/**
 * Filter type for the task list view
 */
export type TaskFilter = 'all' | 'completed' | 'pending';
