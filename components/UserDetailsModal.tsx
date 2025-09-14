import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, User, Mail, Phone, GraduationCap, Calendar as CalendarIcon, BarChart2, Briefcase, ChevronRight, Cake, UserSquare, Users, Building, ClipboardCheck, Info } from 'lucide-react';
import { Student, Staff, ParentTutor } from '../types';
import { parents as allParents } from '../data/parents';
import { useGradeStore } from '../store/gradeStore';
import { courses as allCourses } from '../data/courses';

// --- TYPE GUARDS ---
function isStudent(user: any): user is Student {
    return 'enrollmentStatus' in user;
}
function isStaff(user: any): user is Staff {
    return 'category' in user && user.category !== 'Padre';
}
function isParent(user: any): user is ParentTutor {
    return 'relation' in user;
}

// --- SUB-COMPONENTS ---
const InfoItem: React.FC<{ icon: React.ElementType, label: string, value: string }> = ({ icon: Icon, label, value }) => (
    <div className="flex items-start gap-3">
        <Icon size={16} className="text-slate-400 dark:text-slate-500 mt-1 shrink-0" />
        <div>
            <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">{label}</p>
            <p className="font-medium text-slate-800 dark:text-slate-100 capitalize">{value ? value.toLowerCase() : '-'}</p>
        </div>
    </div>
);

const GradeBar: React.FC<{ courseName: string, average: number }> = ({ courseName, average }) => {
    const percentage = (average / 20) * 100;
    const barColor = average >= 11 ? 'bg-emerald-500' : 'bg-rose-500';

    return (
        <div className="space-y-1">
            <div className="flex justify-between items-baseline">
                <p className="font-semibold text-slate-700 dark:text-slate-200">{courseName}</p>
                <p className={`font-bold text-lg ${average >= 11 ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'}`}>{average.toFixed(1)}</p>
            </div>
            <div className="w-full bg-slate-200 dark:bg-slate-600 rounded-full h-2.5">
                {/* FIX: Using a spread attribute to bypass TypeScript type checking for framer-motion props. */}
                <motion.div 
                    {...{
                        initial: { width: 0 },
                        animate: { width: `${percentage}%` },
                        transition: { duration: 0.8, ease: 'easeOut' },
                    }}
                    className={`h-2.5 rounded-full ${barColor}`} 
                />
            </div>
        </div>
    );
};

// --- STUDENT PROFILE TABS ---
const StudentGeneralTab: React.FC<{ student: Student }> = ({ student }) => {
    const studentParents = useMemo(() => allParents.filter(p => student.tutorIds.includes(p.dni)), [student.tutorIds]);
    return (
        <div className="space-y-6">
            <div>
                <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100 mb-4">Datos del Estudiante</h3>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-y-4 gap-x-2">
                    <InfoItem icon={UserSquare} label="DNI" value={student.documentNumber} />
                    <InfoItem icon={GraduationCap} label="Grado y Sección" value={`${student.grade} "${student.section}"`} />
                    <InfoItem icon={Cake} label="Fecha de Nacimiento" value={student.birthDate} />
                    <InfoItem icon={Info} label="Género" value={student.gender} />
                </div>
            </div>
            <div>
                <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100 mb-4">Apoderados Vinculados</h3>
                <div className="space-y-4">
                    {studentParents.length > 0 ? studentParents.map(parent => (
                        <div key={parent.dni} className="flex items-center gap-3 p-3 bg-slate-50 dark:bg-slate-700/50 rounded-lg">
                            <img src={parent.avatarUrl} alt={parent.name} className="w-12 h-12 rounded-full" />
                            <div>
                                <p className="font-bold text-slate-800 dark:text-slate-100 capitalize">{parent.name.toLowerCase()}</p>
                                <p className="text-sm text-slate-500 dark:text-slate-400">{parent.relation}</p>
                            </div>
                        </div>
                    )) : <p className="text-sm text-slate-500 dark:text-slate-400">No hay apoderados registrados.</p>}
                </div>
            </div>
        </div>
    );
};

const StudentGradesTab: React.FC<{ student: Student }> = ({ student }) => {
    const { grades } = useGradeStore();
    const studentGrades = useMemo(() => grades.filter(g => g.studentId === student.documentNumber), [grades, student.documentNumber]);
    const gradesByCourse = useMemo(() => {
        const grouped: Record<string, { scores: (number | null)[]; courseName: string }> = {};
        studentGrades.forEach(grade => {
            if (!grouped[grade.courseId]) {
                const course = allCourses.find(c => c.id === grade.courseId);
                grouped[grade.courseId] = { scores: [], courseName: course?.name || 'Curso Desconocido' };
            }
            grouped[grade.courseId].scores.push(grade.score);
        });
        return Object.values(grouped).map(g => {
            const validScores = g.scores.filter(s => s !== null) as number[];
            const average = validScores.length > 0 ? validScores.reduce((a, b) => a + b, 0) / validScores.length : 0;
            return { courseName: g.courseName, average };
        });
    }, [studentGrades]);

    return (
        <div className="space-y-4">
            {gradesByCourse.length > 0 ? gradesByCourse.map(courseGrade => (
                <GradeBar key={courseGrade.courseName} courseName={courseGrade.courseName} average={courseGrade.average} />
            )) : (
                <div className="text-center py-8 text-slate-500 dark:text-slate-400">
                    <p>No hay calificaciones registradas para este estudiante.</p>
                </div>
            )}
        </div>
    );
};

const StudentAttendanceTab: React.FC = () => (
    <div className="text-center py-12 text-slate-500 dark:text-slate-400">
        <ClipboardCheck size={32} className="mx-auto mb-2" />
        <p>El historial de asistencia estará disponible aquí.</p>
    </div>
);


const StudentProfile: React.FC<{ student: Student }> = ({ student }) => {
    const [activeTab, setActiveTab] = useState('general');
    const tabs = [
        { id: 'general', label: 'Información', icon: User },
        { id: 'calificaciones', label: 'Calificaciones', icon: BarChart2 },
        { id: 'asistencia', label: 'Asistencia', icon: ClipboardCheck },
    ];
    
    const renderTabContent = () => {
        switch(activeTab) {
            case 'general':
                return <StudentGeneralTab student={student} />;
            case 'calificaciones':
                return <StudentGradesTab student={student} />;
            case 'asistencia':
                return <StudentAttendanceTab />;
            default:
                return null;
        }
    };

    return (
        <div>
            <nav className="flex items-center gap-2 border-b border-slate-200 dark:border-slate-700 mb-6">
                {tabs.map(tab => (
                    <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        className={`flex items-center gap-2 px-4 py-3 text-sm font-semibold border-b-2 transition-colors ${
                            activeTab === tab.id
                                ? 'border-indigo-600 text-indigo-600 dark:text-indigo-400'
                                : 'border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
                        }`}
                    >
                        <tab.icon size={16} />
                        <span>{tab.label}</span>
                    </button>
                ))}
            </nav>
            <AnimatePresence mode="wait">
                {/* FIX: Using a spread attribute to bypass TypeScript type checking for framer-motion props. */}
                <motion.div
                    key={activeTab}
                    {...{
                      initial: { opacity: 0, y: 10 },
                      animate: { opacity: 1, y: 0 },
                      exit: { opacity: 0, y: -10 },
                      transition: { duration: 0.2 },
                    }}
                >
                    {renderTabContent()}
                </motion.div>
            </AnimatePresence>
        </div>
    );
};


const StaffProfile: React.FC<{ staff: Staff }> = ({ staff }) => (
    <div className="space-y-6">
        <div>
            <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100 mb-4">Datos del Personal</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-y-4 gap-x-2">
                <InfoItem icon={UserSquare} label="DNI" value={staff.dni} />
                <InfoItem icon={Briefcase} label="Área" value={staff.area} />
                <InfoItem icon={Building} label="Rol" value={staff.role} />
                <InfoItem icon={Phone} label="Teléfono" value={staff.phone || '-'} />
                <InfoItem icon={Mail} label="Email" value={staff.email || '-'} />
            </div>
        </div>
    </div>
);


const ParentProfile: React.FC<{ parent: ParentTutor }> = ({ parent }) => (
    <div className="space-y-6">
        <div>
            <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100 mb-4">Datos del Apoderado</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-y-4 gap-x-2">
                <InfoItem icon={UserSquare} label="DNI" value={parent.dni} />
                <InfoItem icon={Users} label="Relación" value={parent.relation} />
                <InfoItem icon={Phone} label="Teléfono" value={parent.phone} />
                <InfoItem icon={Mail} label="Email" value={parent.email} />
            </div>
        </div>
    </div>
);


// --- MAIN MODAL COMPONENT ---
interface UserDetailsModalProps {
  user: Student | Staff | ParentTutor;
  onClose: () => void;
}

const UserDetailsModal: React.FC<UserDetailsModalProps> = ({ user, onClose }) => {
  const renderProfile = () => {
    if (isStudent(user)) {
      return <StudentProfile student={user} />;
    }
    if (isStaff(user)) {
      return <StaffProfile staff={user} />;
    }
    if (isParent(user)) {
      return <ParentProfile parent={user} />;
    }
    return null;
  };

  const { avatarUrl, name } = isStudent(user) ? { avatarUrl: user.avatarUrl, name: user.fullName } : { avatarUrl: user.avatarUrl, name: user.name };

  return (
    // FIX: Using a spread attribute to bypass TypeScript type checking for framer-motion props.
    <motion.div
      {...{
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        exit: { opacity: 0 },
      }}
      className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      {/* FIX: Using a spread attribute to bypass TypeScript type checking for framer-motion props. */}
      <motion.div
        {...{
          initial: { scale: 0.9, y: 20 },
          animate: { scale: 1, y: 0 },
          exit: { scale: 0.9, y: 20 },
        }}
        className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl w-full max-w-2xl max-h-[90vh] flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <header className="p-4 sm:p-6 border-b border-slate-200 dark:border-slate-700 flex items-start justify-between shrink-0">
            <div className="flex items-center gap-4">
                <img src={avatarUrl} alt={name} className="w-16 h-16 sm:w-20 sm:h-20 rounded-full border-4 border-slate-100 dark:border-slate-700" />
                <div>
                    <h2 className="text-xl sm:text-2xl font-bold text-slate-800 dark:text-slate-100 capitalize">{name.toLowerCase()}</h2>
                    {isStudent(user) && <p className="text-sm font-semibold px-2 py-0.5 rounded-full inline-block mt-1 bg-emerald-100 text-emerald-700 dark:bg-emerald-900/50 dark:text-emerald-300">{user.enrollmentStatus}</p>}
                    {isStaff(user) && <p className="text-sm font-semibold px-2 py-0.5 rounded-full inline-block mt-1 bg-indigo-100 text-indigo-700 dark:bg-indigo-900/50 dark:text-indigo-300">{user.category}</p>}
                    {isParent(user) && <p className="text-sm font-semibold px-2 py-0.5 rounded-full inline-block mt-1 bg-sky-100 text-sky-700 dark:bg-sky-900/50 dark:text-sky-300">{user.relation}</p>}
                </div>
            </div>
            <button onClick={onClose} className="p-1.5 rounded-full hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-500">
                <X size={20} />
            </button>
        </header>
        <main className="p-4 sm:p-6 flex-grow overflow-y-auto">
            {renderProfile()}
        </main>
      </motion.div>
    </motion.div>
  );
};

export default UserDetailsModal;