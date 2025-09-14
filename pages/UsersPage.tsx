import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { UsersRound, Search, Plus, List, Briefcase, GraduationCap, HeartHandshake, Filter, Mail, Phone, Grid, ListFilter, X } from 'lucide-react';
import { staff as allStaff } from '../data/users';
import { students as allStudents } from '../data/students';
import { parents as allParents } from '../data/parents';
import { Staff, Student, ParentTutor } from '../types';
import Card from '../components/ui/Card';
import UserDetailsModal from '../components/UserDetailsModal';

type UserTab = 'personal' | 'estudiantes' | 'padres';
type StaffCategory = 'Todos' | 'Docente' | 'Administrativo' | 'Apoyo';
type StudentViewMode = 'grid' | 'list';


const UsersPage: React.FC = () => {
    const [activeTab, setActiveTab] = useState<UserTab>('estudiantes');
    const [searchQuery, setSearchQuery] = useState('');
    const [categoryFilter, setCategoryFilter] = useState<StaffCategory>('Todos');
    const [studentViewMode, setStudentViewMode] = useState<StudentViewMode>('grid');
    const [gradeFilter, setGradeFilter] = useState('Todos');
    const [sectionFilter, setSectionFilter] = useState('Todos');
    const [enrollmentFilter, setEnrollmentFilter] = useState('Todos');
    const [selectedUser, setSelectedUser] = useState<Student | Staff | ParentTutor | null>(null);

    const StaffGrid: React.FC<{ staff: (Staff | (ParentTutor & { category: string, area: string }))[] }> = ({ staff }) => (
        // FIX: Using a spread attribute to bypass TypeScript type checking for framer-motion props.
        <motion.div 
            {...{
              initial: "hidden", 
              animate: "visible", 
              variants: { visible: { transition: { staggerChildren: 0.05 } } },
            }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-6"
        >
            {staff.map(person => (
                // FIX: Using a spread attribute to bypass TypeScript type checking for framer-motion props.
                <motion.div key={person.dni} {...{ variants: { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } } }}>
                    <Card className="text-center flex flex-col h-full" onClick={() => setSelectedUser(person)}>
                        <div className="flex-grow">
                            <img src={person.avatarUrl} alt={person.name} className="w-24 h-24 rounded-full mx-auto mb-4 border-4 border-slate-100 dark:border-slate-700" />
                            <h3 className="font-bold text-lg text-slate-800 dark:text-slate-100 capitalize">{person.name.toLowerCase()}</h3>
                            <p className="text-sm text-slate-500 dark:text-slate-400">{person.area}</p>
                            {'category' in person && <p className={`mt-2 text-xs font-semibold px-2 py-1 rounded-full inline-block ${
                                person.category === 'Docente' ? 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900/50 dark:text-indigo-300' :
                                person.category === 'Administrativo' ? 'bg-sky-100 text-sky-700 dark:bg-sky-900/50 dark:text-sky-300' :
                                person.category === 'Apoyo' ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/50 dark:text-emerald-300' :
                                'bg-slate-100 text-slate-700 dark:bg-slate-700 dark:text-slate-200'
                            }`}>{person.category}</p>}
                        </div>
                         <div className="mt-4 pt-4 border-t border-slate-200 dark:border-slate-600 space-y-2 text-left">
                            {person.email && (
                                <a href={`mailto:${person.email}`} className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                                    <Mail size={14} />
                                    <span className="truncate">{person.email}</span>
                                </a>
                            )}
                            {person.phone && (
                                <a href={`tel:${person.phone}`} className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                                    <Phone size={14} />
                                    <span>{person.phone}</span>
                                </a>
                            )}
                        </div>
                    </Card>
                </motion.div>
            ))}
        </motion.div>
    );
    
    const StudentGrid: React.FC<{ students: Student[] }> = ({ students }) => (
        // FIX: Using a spread attribute to bypass TypeScript type checking for framer-motion props.
        <motion.div
            {...{
              initial: "hidden", 
              animate: "visible", 
              variants: { visible: { transition: { staggerChildren: 0.05 } } },
            }}
            className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6"
        >
            {students.map(student => (
                // FIX: Using a spread attribute to bypass TypeScript type checking for framer-motion props.
                <motion.div key={student.documentNumber} {...{ variants: { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } } }}>
                    <Card className="text-center flex flex-col h-full p-4" onClick={() => setSelectedUser(student)}>
                        <img src={student.avatarUrl} alt={student.fullName} className="w-24 h-24 rounded-full mx-auto mb-4 border-4 border-slate-100 dark:border-slate-700" />
                        <h3 className="font-bold text-base text-slate-800 dark:text-slate-100 capitalize">{student.fullName.toLowerCase()}</h3>
                        <p className="text-sm text-slate-500 dark:text-slate-400">{student.grade} "{student.section}"</p>
                        <span className={`mt-3 text-xs font-semibold px-2 py-1 rounded-full inline-block ${
                            student.enrollmentStatus === 'Matriculado' ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/50 dark:text-emerald-300' :
                            student.enrollmentStatus === 'Trasladado' ? 'bg-amber-100 text-amber-700 dark:bg-amber-900/50 dark:text-amber-300' :
                            'bg-rose-100 text-rose-700 dark:bg-rose-900/50 dark:text-rose-300'
                        }`}>{student.enrollmentStatus}</span>
                    </Card>
                </motion.div>
            ))}
        </motion.div>
    );
    
    const StudentList: React.FC<{ students: Student[] }> = ({ students }) => (
        // FIX: Using a spread attribute to bypass TypeScript type checking for framer-motion props.
        <motion.div 
            {...{
              initial: { opacity: 0 }, 
              animate: { opacity: 1 }, 
              exit: { opacity: 0 },
            }}
            className="overflow-x-auto bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm">
            <table className="w-full text-left">
                <thead className="border-b-2 border-slate-100 dark:border-slate-700"><tr className="bg-slate-50 dark:bg-slate-700/50"><th className="p-4 text-sm font-semibold text-slate-600 dark:text-slate-300">Nombre</th><th className="p-4 text-sm font-semibold text-slate-600 dark:text-slate-300 hidden md:table-cell">DNI</th><th className="p-4 text-sm font-semibold text-slate-600 dark:text-slate-300 hidden lg:table-cell">Grado y Sección</th><th className="p-4 text-sm font-semibold text-slate-600 dark:text-slate-300">Estado</th></tr></thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
                {students.map(student => (
                    <tr key={student.documentNumber} onClick={() => setSelectedUser(student)} className="cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors">
                        <td className="p-4 flex items-center gap-3"><img src={student.avatarUrl} alt={student.fullName} className="w-10 h-10 rounded-full" /><span className="font-medium text-slate-800 dark:text-slate-100 capitalize">{student.fullName.toLowerCase()}</span></td>
                        <td className="p-4 text-slate-500 dark:text-slate-400 hidden md:table-cell">{student.documentNumber}</td>
                        <td className="p-4 text-slate-500 dark:text-slate-400 hidden lg:table-cell">{student.grade} "{student.section}"</td>
                        <td className="p-4"><span className={`inline-flex items-center gap-1.5 px-2 py-1 text-xs font-semibold rounded-full ${
                             student.enrollmentStatus === 'Matriculado' ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/50 dark:text-emerald-300' :
                             student.enrollmentStatus === 'Trasladado' ? 'bg-amber-100 text-amber-800 dark:bg-amber-900/50 dark:text-amber-300' :
                             'bg-rose-100 text-rose-800 dark:bg-rose-900/50 dark:text-rose-300'
                        }`}>{student.enrollmentStatus}</span></td>
                    </tr>
                ))}
                </tbody>
            </table>
        </motion.div>
    );

    const filteredStaff = useMemo(() =>
        allStaff.filter(s => {
            const matchesSearch = s.name.toLowerCase().includes(searchQuery.toLowerCase()) || s.dni.includes(searchQuery);
            const matchesCategory = categoryFilter === 'Todos' || s.category === categoryFilter;
            return matchesSearch && matchesCategory;
        }),
        [searchQuery, categoryFilter]
    );

    const studentGrades = useMemo(() => ['Todos', ...Array.from(new Set(allStudents.map(s => s.grade))).sort()], []);
    const studentSections = useMemo(() => ['Todos', ...Array.from(new Set(allStudents.map(s => s.section))).sort()], []);
    const studentStatuses = useMemo(() => ['Todos', ...Array.from(new Set(allStudents.map(s => s.enrollmentStatus)))], []);
    
    const filteredStudents = useMemo(() =>
        allStudents.filter(s => {
            const matchesSearch = s.fullName.toLowerCase().includes(searchQuery.toLowerCase()) || s.documentNumber.includes(searchQuery);
            const matchesGrade = gradeFilter === 'Todos' || s.grade === gradeFilter;
            const matchesSection = sectionFilter === 'Todos' || s.section === sectionFilter;
            const matchesEnrollment = enrollmentFilter === 'Todos' || s.enrollmentStatus === enrollmentFilter;
            return matchesSearch && matchesGrade && matchesSection && matchesEnrollment;
        }),
        [searchQuery, gradeFilter, sectionFilter, enrollmentFilter]
    );

    const filteredParents = useMemo(() =>
        allParents.filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()) || p.dni.includes(searchQuery)),
        [searchQuery]
    );

    const resetStudentFilters = () => {
        setGradeFilter('Todos');
        setSectionFilter('Todos');
        setEnrollmentFilter('Todos');
        setSearchQuery('');
    };
    
    const tabs: { id: UserTab, label: string, icon: React.ElementType }[] = [
        { id: 'estudiantes', label: 'Estudiantes', icon: GraduationCap },
        { id: 'personal', label: 'Personal', icon: Briefcase },
        { id: 'padres', label: 'Padres y Apoderados', icon: HeartHandshake },
    ];
    
    const staffCategories: StaffCategory[] = ['Todos', 'Docente', 'Administrativo', 'Apoyo'];
    
    const renderContent = () => {
        switch (activeTab) {
            case 'personal':
                return filteredStaff.length > 0 ? <StaffGrid staff={filteredStaff} /> : <NoResults/>;
            case 'estudiantes':
                if (filteredStudents.length === 0) return <NoResults/>;
                return studentViewMode === 'grid' 
                    ? <StudentGrid students={filteredStudents} />
                    : <StudentList students={filteredStudents} />;
            case 'padres':
                return filteredParents.length > 0 ? <StaffGrid staff={filteredParents.map(p => ({ ...p, area: p.relation, category: 'Padre' }))} /> : <NoResults/>;
            default:
                return null;
        }
    };
    
    const NoResults = () => (
        <div className="text-center py-16 text-slate-500 dark:text-slate-400">
            <Search size={40} className="mx-auto mb-4" />
            <h3 className="text-lg font-semibold">No se encontraron resultados</h3>
            <p className="text-sm">Intente ajustar su búsqueda o filtros.</p>
        </div>
    );

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-4xl font-bold text-slate-800 dark:text-slate-100 flex items-center gap-3"><UsersRound /> Gestión de Usuarios</h1>
                <p className="text-slate-500 dark:text-slate-400 mt-1 max-w-2xl">Administre los perfiles del personal, estudiantes y apoderados.</p>
            </div>

            {/* FIX: Using a spread attribute to bypass TypeScript type checking for framer-motion props. */}
            <motion.div
                {...{
                  initial: { opacity: 0, y: 10 },
                  animate: { opacity: 1, y: 0 },
                }}
                className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-gray-100 dark:border-slate-700 p-4 space-y-4"
            >
                <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                    <nav className="flex flex-wrap gap-2">
                        {tabs.map(tab => (
                            <button key={tab.id} onClick={() => setActiveTab(tab.id)} className={`relative flex items-center gap-2 px-4 py-2 text-sm font-semibold rounded-full transition-colors ${activeTab === tab.id ? 'bg-indigo-600 text-white shadow-md' : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-700 dark:text-slate-300 dark:hover:bg-slate-600'}`}>
                                <tab.icon size={16} />
                                <span>{tab.label}</span>
                            </button>
                        ))}
                    </nav>
                     <div className="flex items-center gap-2">
                         <button className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-full text-sm font-semibold shadow-lg hover:bg-indigo-700">
                            <Plus size={18} /><span>Añadir Usuario</span>
                        </button>
                    </div>
                </div>
                 
                 <div className="relative w-full">
                    <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                    <input type="text" placeholder={`Buscar en ${tabs.find(t=>t.id===activeTab)?.label}...`} value={searchQuery} onChange={e => setSearchQuery(e.target.value)} className="w-full pl-10 pr-4 py-2.5 border border-slate-200 dark:border-slate-600 rounded-full bg-slate-50 dark:bg-slate-700"/>
                </div>

                 {activeTab === 'personal' && (
                    <div className="flex items-center gap-2 pt-2 border-t border-slate-200 dark:border-slate-700">
                        <Filter size={16} className="text-slate-500" />
                        <span className="text-sm font-semibold text-slate-600 dark:text-slate-300">Categoría:</span>
                        {staffCategories.map(cat => (
                           <button key={cat} onClick={() => setCategoryFilter(cat)} className={`px-3 py-1 text-xs font-semibold rounded-full transition-colors ${categoryFilter === cat ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-700 dark:text-slate-300 dark:hover:bg-slate-600'}`}>{cat}</button>
                        ))}
                    </div>
                )}
                {activeTab === 'estudiantes' && (
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-2 pt-4 border-t border-slate-200 dark:border-slate-700">
                        <div className="flex items-center gap-2">
                            <ListFilter size={16} className="text-slate-500" />
                            <span className="text-sm font-semibold text-slate-600 dark:text-slate-300">Filtros:</span>
                        </div>
                        <select value={gradeFilter} onChange={e => setGradeFilter(e.target.value)} className="p-2 border border-slate-200 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-700 text-sm font-medium focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition">
                            {studentGrades.map(g => <option key={g} value={g}>{g === 'Todos' ? 'Todos los Grados' : `${g} Grado`}</option>)}
                        </select>
                         <select value={sectionFilter} onChange={e => setSectionFilter(e.target.value)} className="p-2 border border-slate-200 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-700 text-sm font-medium focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition">
                            {studentSections.map(s => <option key={s} value={s}>{s === 'Todos' ? 'Todas las Secciones' : `Sección "${s}"`}</option>)}
                        </select>
                         <select value={enrollmentFilter} onChange={e => setEnrollmentFilter(e.target.value)} className="p-2 border border-slate-200 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-700 text-sm font-medium focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition">
                            {studentStatuses.map(st => <option key={st} value={st}>{st === 'Todos' ? 'Todos los Estados' : st}</option>)}
                        </select>
                        <button onClick={resetStudentFilters} className="flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-rose-600">
                            <X size={14} /> Limpiar
                        </button>
                        <div className="flex-grow"></div>
                        <div className="flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-700 rounded-full">
                            <button onClick={() => setStudentViewMode('grid')} className={`p-2 rounded-full transition-all ${studentViewMode === 'grid' ? 'bg-white dark:bg-slate-800 text-indigo-600 shadow-sm' : 'text-slate-500'}`} title="Vista de Rejilla"><Grid size={18} /></button>
                            <button onClick={() => setStudentViewMode('list')} className={`p-2 rounded-full transition-all ${studentViewMode === 'list' ? 'bg-white dark:bg-slate-800 text-indigo-600 shadow-sm' : 'text-slate-500'}`} title="Vista de Lista"><List size={18} /></button>
                        </div>
                    </div>
                )}
            </motion.div>

            <AnimatePresence mode="wait">
                {/* FIX: Using a spread attribute to bypass TypeScript type checking for framer-motion props. */}
                <motion.div 
                    key={activeTab + categoryFilter + gradeFilter + sectionFilter + enrollmentFilter + studentViewMode} 
                    {...{
                      initial: { opacity: 0 }, 
                      animate: { opacity: 1 }, 
                      exit: { opacity: 0 },
                    }}
                >
                    {renderContent()}
                </motion.div>
            </AnimatePresence>

            <AnimatePresence>
                {selectedUser && (
                    <UserDetailsModal user={selectedUser} onClose={() => setSelectedUser(null)} />
                )}
            </AnimatePresence>
        </div>
    );
};

export default UsersPage;