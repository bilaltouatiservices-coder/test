
export interface Task {
  id: string;
  title: string;
  description: string;
  status: 'todo' | 'in-progress' | 'done';
  priority: 'low' | 'medium' | 'high';
  estimatedHours: number;
}

export interface Milestone {
  id: string;
  title: string;
  date: string;
  completed: boolean;
}

export interface Project {
  id: string;
  name: string;
  description: string;
  category: string;
  tasks: Task[];
  milestones: Milestone[];
  healthScore: number;
  createdAt: string;
}

export interface ProjectAnalytics {
  name: string;
  value: number;
}
