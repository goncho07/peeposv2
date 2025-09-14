import { create } from 'zustand';
import { Task } from '../types';

interface TaskState {
  tasks: Task[];
  addTask: (task: Omit<Task, 'id' | 'status'>) => void;
  toggleTaskStatus: (id: number) => void;
}

const initialTasks: Task[] = [
  { id: 1, text: 'Aprobar Acta de 5to Grado "A"', status: 'pending', user: 'A. Barreto' },
  { id: 2, text: 'Revisar solicitud de materiales de laboratorio', status: 'pending', user: 'V. Buendia' },
  { id: 3, text: 'Contactar apoderado de estudiante con inasistencias', status: 'completed', user: 'Quispe, Ana' },
];

export const useTaskStore = create<TaskState>((set) => ({
  tasks: initialTasks,
  addTask: (task) =>
    set((state) => ({
      tasks: [
        { ...task, id: Date.now(), status: 'pending' },
        ...state.tasks,
      ],
    })),
  toggleTaskStatus: (id) =>
    set((state) => ({
      tasks: state.tasks.map((task) =>
        task.id === id
          ? { ...task, status: task.status === 'pending' ? 'completed' : 'pending' }
          : task
      ),
    })),
}));