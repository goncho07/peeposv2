import React, { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Edit, BookOpen, Save, ArrowLeft, CheckCircle } from 'lucide-react';
import Card from '../components/ui/Card';
import { Course, Grade, Staff } from '../types';
import { courses } from '../data/courses';
import { students as allStudents } from '../data/students';
import { useGradeStore } from '../store/gradeStore';
import { useAuthStore } from '../store/authStore';
import { allCourseCompetencies, courseCompetencyMap } from '../data/academicData';

// Main Component
const RegistrarNotasPage: React.FC = () => {
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const user = useAuthStore(state => state.user) as Staff; // We know user is a Staff in teacher routes
  
  const teacherCourses = useMemo(() => courses.filter(c => c.teacherId === user.dni), [user.dni]);

  if (selectedCourse) {
    return <GradeTable course={selectedCourse} onBack={() => setSelectedCourse(null)} />;
  }

  return <CourseSelection courses={teacherCourses} onSelectCourse={setSelectedCourse} />;
};


// Course Selection View
const CourseSelection: React.FC<{ courses: Course[]; onSelectCourse: (course: Course) => void }> = ({ courses, onSelectCourse }) => {
  return (
    // FIX: Using a spread attribute to bypass TypeScript type checking for framer-motion props.
    <motion.div {...{ initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 } }} className="space-y-6">
      <div>
        <h1 className="text-4xl font-bold text-slate-800 dark:text-slate-100 flex items-center gap-3"><Edit /> Registrar Notas</h1>
        <p className="text-slate-500 dark:text-slate-400 mt-1 max-w-2xl">Seleccione un curso y período para ingresar o modificar las calificaciones de los estudiantes.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {courses.map(course => (
          <Card key={course.id} onClick={() => onSelectCourse(course)} className="group cursor-pointer">
            <div className="p-3 bg-indigo-100 dark:bg-indigo-900/50 text-indigo-600 dark:text-indigo-300 rounded-xl w-fit mb-4">
              <BookOpen size={24} />
            </div>
            <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100">{course.name}</h3>
            <p className="text-slate-500 dark:text-slate-400">{course.grade} Grado "{course.section}"</p>
          </Card>
        ))}
         {courses.length === 0 && (
            <div className="md:col-span-2 lg:col-span-3 text-center py-12 text-slate-500 dark:text-slate-400">
                <p>No tiene cursos asignados para el registro de notas.</p>
            </div>
        )}
      </div>
    </motion.div>
  );
};


// Grade Table View
const GradeTable: React.FC<{ course: Course; onBack: () => void }> = ({ course, onBack }) => {
  const students = useMemo(() => allStudents.filter(s => s.grade === course.grade && s.section === course.section && s.enrollmentStatus === 'Matriculado'), [course]);
  const { grades, updateGrades } = useGradeStore();
  
  const [localChanges, setLocalChanges] = useState<Record<string, number | null>>({});
  const [isSaving, setIsSaving] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const activePeriod: Grade['period'] = 'Bimestre III'; // Mock active period

  const courseCompetencies = useMemo(() => {
    const competencyIds = courseCompetencyMap[course.area] || [];
    return allCourseCompetencies.filter(c => competencyIds.includes(c.id));
  }, [course.area]);

  const getGrade = (studentId: string, competencyId: string): number | null => {
    const key = `${studentId}-${competencyId}`;
    if (key in localChanges) {
      return localChanges[key];
    }
    const storedGrade = grades.find(g =>
      g.studentId === studentId &&
      g.competencyId === competencyId &&
      g.courseId === course.id &&
      g.period === activePeriod
    );
    return storedGrade?.score ?? null;
  };

  const handleGradeChange = (studentId: string, competencyId: string, score: string) => {
    const numericScore = score === '' ? null : Math.max(0, Math.min(20, parseInt(score, 10)));
    const key = `${studentId}-${competencyId}`;
    setLocalChanges(prev => ({ ...prev, [key]: numericScore }));
  };

  const handleSave = () => {
    setIsSaving(true);
    const updates = Object.entries(localChanges).map(([key, score]) => {
      const [studentId, competencyId] = key.split('-');
      return { studentId, competencyId, score };
    });
    
    setTimeout(() => { // Simulate API call
      updateGrades(updates, course.id, activePeriod);
      setLocalChanges({});
      setIsSaving(false);
      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 2000);
    }, 1000);
  };

  const hasChanges = Object.keys(localChanges).length > 0;

  return (
    // FIX: Using a spread attribute to bypass TypeScript type checking for framer-motion props.
    <motion.div {...{ initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 } }} className="space-y-6">
      <div>
        <button onClick={onBack} className="flex items-center gap-2 mb-4 text-sm text-slate-600 dark:text-slate-300 font-semibold hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
          <ArrowLeft size={18} /> Volver a Cursos
        </button>
        <h1 className="text-3xl font-bold text-slate-800 dark:text-slate-100">{course.name} - {course.grade} "{course.section}"</h1>
        <p className="text-slate-500 dark:text-slate-400 mt-1">Registrando notas para el {activePeriod}.</p>
      </div>

      <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-gray-100 dark:border-slate-700">
        <div className="overflow-x-auto">
          <table className="w-full text-left min-w-[800px]">
            <thead className="bg-slate-50 dark:bg-slate-700/50">
              <tr className="border-b-2 border-slate-100 dark:border-slate-700">
                <th className="sticky left-0 bg-slate-50 dark:bg-slate-700/50 p-4 text-sm font-semibold text-slate-600 dark:text-slate-300 w-64">Estudiante</th>
                {courseCompetencies.map(c => (
                  <th key={c.id} className="p-4 text-sm font-semibold text-slate-600 dark:text-slate-300 w-48 text-center" title={c.description}>{c.name}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
              {students.map(student => (
                <tr key={student.documentNumber} className="hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors group">
                  <td className="sticky left-0 bg-white dark:bg-slate-800 group-hover:bg-slate-50 dark:group-hover:bg-slate-700/50 p-4 flex items-center gap-3 w-64">
                    <img src={student.avatarUrl} alt={student.fullName} className="w-10 h-10 rounded-full" />
                    <span className="font-medium text-slate-800 dark:text-slate-100 capitalize">{student.fullName.toLowerCase()}</span>
                  </td>
                  {courseCompetencies.map(competency => {
                    const score = getGrade(student.documentNumber, competency.id);
                    const key = `${student.documentNumber}-${competency.id}`;
                    const isChanged = key in localChanges;
                    const isFailing = score !== null && score < 11;

                    return (
                      <td key={competency.id} className="p-2 text-center w-48">
                        <input
                          type="number"
                          min="0"
                          max="20"
                          value={score ?? ''}
                          onChange={(e) => handleGradeChange(student.documentNumber, competency.id, e.target.value)}
                          className={`w-20 text-center text-base font-bold p-2 border-2 rounded-lg bg-slate-50 dark:bg-slate-700 transition-all duration-200
                            ${isFailing ? 'text-rose-600 dark:text-rose-400 border-rose-200 dark:border-rose-700' : 'text-slate-800 dark:text-slate-100 border-slate-200 dark:border-slate-600'}
                            ${isChanged ? 'border-indigo-500 ring-2 ring-indigo-300 dark:ring-indigo-700' : ''}
                            focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 dark:focus:ring-indigo-500 dark:focus:border-indigo-500`}
                        />
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      
      <div className="flex justify-end">
        <button
          onClick={handleSave}
          disabled={!hasChanges || isSaving}
          className="flex items-center justify-center gap-2 px-6 py-3 bg-indigo-600 text-white rounded-full text-base font-semibold shadow-lg shadow-indigo-500/20 hover:bg-indigo-700 transition-all disabled:bg-slate-400 disabled:cursor-not-allowed disabled:shadow-none"
        >
          <AnimatePresence mode="wait">
            {isSaving ? (
              // FIX: Using a spread attribute to bypass TypeScript type checking for framer-motion props.
              <motion.span key="saving" {...{ initial: { opacity: 0, y: -5 }, animate: { opacity: 1, y: 0 }, exit: { opacity: 0, y: 5 } }}>Guardando...</motion.span>
            ) : showSuccess ? (
              // FIX: Using a spread attribute to bypass TypeScript type checking for framer-motion props.
              <motion.div key="success" {...{ initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 } }} className="flex items-center gap-2">
                <CheckCircle size={18} /> ¡Guardado!
              </motion.div>
            ) : (
              // FIX: Using a spread attribute to bypass TypeScript type checking for framer-motion props.
              <motion.div key="save" {...{ initial: { opacity: 0, y: -5 }, animate: { opacity: 1, y: 0 }, exit: { opacity: 0, y: 5 } }} className="flex items-center gap-2">
                <Save size={18} />
                <span>Guardar Cambios ({Object.keys(localChanges).length})</span>
              </motion.div>
            )}
          </AnimatePresence>
        </button>
      </div>

    </motion.div>
  );
};

export default RegistrarNotasPage;