import { create } from 'zustand';
import { Grade } from '../types';

interface GradeState {
  grades: Grade[];
  updateGrades: (updates: { studentId: string; competencyId: string; score: number | null }[], courseId: string, period: Grade['period']) => void;
}

// Initial mock data is empty; grades will be created on input.
const initialGrades: Grade[] = [];

export const useGradeStore = create<GradeState>((set) => ({
  grades: initialGrades,
  updateGrades: (updates, courseId, period) =>
    set((state) => {
      const updatedGrades = [...state.grades];
      updates.forEach(update => {
        const gradeIndex = updatedGrades.findIndex(
          // FIX: In `updateGrades`, corrected a typo by replacing `course.id` with the function parameter `courseId` to correctly find and update grades.
          g => g.studentId === update.studentId && g.competencyId === update.competencyId && g.courseId === courseId && g.period === period
        );

        if (gradeIndex !== -1) {
          // Update existing grade
          updatedGrades[gradeIndex] = { ...updatedGrades[gradeIndex], score: update.score };
        } else {
          // Add new grade
          updatedGrades.push({
            studentId: update.studentId,
            competencyId: update.competencyId,
            courseId: courseId,
            period: period,
            score: update.score,
          });
        }
      });
      return { grades: updatedGrades };
    }),
}));
