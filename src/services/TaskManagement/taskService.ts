export interface Task {
  id: string;
  name: string;
  description: string;
  deadline: string; // ISO String
  priority: 'High' | 'Medium' | 'Low';
  tags: string[];
  status: 'To Do' | 'In Progress' | 'Done';
}

const TASKS_STORAGE_KEY = 'kanban_tasks';

export const getTasks = (): Task[] => {
  const data = localStorage.getItem(TASKS_STORAGE_KEY);
  if (data) {
    try {
      return JSON.parse(data) as Task[];
    } catch (e) {
      console.error('Failed to parse tasks from localStorage', e);
      return [];
    }
  }
  return [];
};

export const saveTasks = (tasks: Task[]): void => {
  localStorage.setItem(TASKS_STORAGE_KEY, JSON.stringify(tasks));
};

export const addTask = (task: Omit<Task, 'id'>): Task => {
  const tasks = getTasks();
  const newTask: Task = { ...task, id: Math.random().toString(36).substring(2, 9) };
  tasks.push(newTask);
  saveTasks(tasks);
  return newTask;
};

export const updateTask = (id: string, updatedFields: Partial<Task>): Task | null => {
  const tasks = getTasks();
  const index = tasks.findIndex(t => t.id === id);
  if (index > -1) {
    tasks[index] = { ...tasks[index], ...updatedFields };
    saveTasks(tasks);
    return tasks[index];
  }
  return null;
};

export const deleteTask = (id: string): void => {
  let tasks = getTasks();
  tasks = tasks.filter(t => t.id !== id);
  saveTasks(tasks);
};

export const seedMockTasks = () => {
  const existing = getTasks();
  if (existing.length === 0) {
    const mockTasks: Task[] = [
      {
        id: Math.random().toString(36).substring(2, 9),
        name: 'Phân tích yêu cầu',
        description: 'Phân tích yêu cầu chức năng quản lý công việc',
        deadline: new Date(Date.now() - 86400000).toISOString(), // Yesterday
        priority: 'High',
        tags: ['Analysis'],
        status: 'Done',
      },
      {
        id: Math.random().toString(36).substring(2, 9),
        name: 'Thiết kế giao diện',
        description: 'Lên mockup cho Kanban board',
        deadline: new Date(Date.now() + 86400000).toISOString(), // Tomorrow
        priority: 'Medium',
        tags: ['Design'],
        status: 'In Progress',
      },
      {
        id: Math.random().toString(36).substring(2, 9),
        name: 'Phát triển Dashboard',
        description: 'Viết code cho trang Dashboard',
        deadline: new Date(Date.now() + 86400000 * 2).toISOString(),
        priority: 'High',
        tags: ['Frontend', 'React'],
        status: 'To Do',
      },
      {
        id: Math.random().toString(36).substring(2, 9),
        name: 'Kiểm thử ứng dụng',
        description: 'Viết unit test và manual test',
        deadline: new Date(Date.now() - 86400000 * 2).toISOString(), // Overdue
        priority: 'Low',
        tags: ['Testing'],
        status: 'To Do',
      },
    ];
    saveTasks(mockTasks);
  }
};
