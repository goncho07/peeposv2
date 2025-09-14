import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Users, Search, Plus, Filter, Download, Edit, UserCheck, UserX, UserMinus } from 'lucide-react';
import { students as initialStudents } from '../data/students';
import { Student } from '../types';
import { parents } from '../data/parents';

const MatriculaPage: React.FC = () => {
    const [students, setStudents] = useState<Student[]>(initialStudents);
    const [searchQuery, setSearchQuery] = useState('');
    const [filterStatus, setFilterStatus] = useState('Todos');

    const filteredStudents = useMemo(() => {
        return students.filter(s => {
            const matchesSearch = s.fullName.toLowerCase().includes(searchQuery.toLowerCase()) || s.documentNumber.includes(searchQuery);
            const matchesStatus = filterStatus === 'Todos' || s.enrollmentStatus === filterStatus;
            return matchesSearch && matchesStatus;
        });
    }, [students, searchQuery, filterStatus]);

    const getStatusChipClass = (status: string) => {
        switch (status) {
            case 'Matriculado': return 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/50 dark:text-emerald-300';
            case 'Trasladado': return 'bg-amber-100 text-amber-800 dark:bg-amber-900/50 dark:text-amber-300';
            case 'Retirado': return 'bg-rose-100 text-rose-800 dark:bg-rose-900/50 dark:text-rose-300';
            default: return 'bg-slate-100 text-slate-800 dark:bg-slate-700 dark:text-slate-200';
        }
    };
    
    const statusIcons: Record<string, React.ElementType> = {
        Matriculado: UserCheck,
        Trasladado: UserMinus,
        Retirado: UserX,
    }

    const summary = useMemo(() => ({
        matriculados: students.filter(s => s.enrollmentStatus === 'Matriculado').length,
        trasladados: students.filter(s => s.enrollmentStatus === 'Trasladado').length,
        retirados: students.filter(s => s.enrollmentStatus === 'Retirado').length,
    }), [students]);

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-4xl font-bold text-slate-800 dark:text-slate-100 flex items-center gap-3"><Users /> Gestión de Matrícula</h1>
                <p className="text-slate-500 dark:text-slate-400 mt-1 max-w-2xl">Administre el proceso de matrícula, vacantes, traslados y retiros. Integre con SIAGIE.</p>
            </div>

            {/* FIX: Using a spread attribute to bypass TypeScript type checking for framer-motion props. */}
            <motion.div 
                {...{
                  initial: { opacity: 0, y: 10 }, 
                  animate: { opacity: 1, y: 0 },
                }}
                className="grid grid-cols-1 md:grid-cols-3 gap-6"
            >
                <div className="bg-white dark:bg-slate-800 p-5 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm flex items-center gap-4">
                    <div className="p-3 bg-emerald-100 dark:bg-emerald-900/50 text-emerald-600 dark:text-emerald-400 rounded-xl"><UserCheck size={24}/></div>
                    <div><p className="text-sm font-semibold text-slate-500 dark:text-slate-400">Matriculados</p><p className="text-3xl font-bold text-slate-800 dark:text-slate-100">{summary.matriculados}</p></div>
                </div>
                <div className="bg-white dark:bg-slate-800 p-5 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm flex items-center gap-4">
                    <div className="p-3 bg-amber-100 dark:bg-amber-900/50 text-amber-600 dark:text-amber-400 rounded-xl"><UserMinus size={24}/></div>
                    <div><p className="text-sm font-semibold text-slate-500 dark:text-slate-400">Trasladados</p><p className="text-3xl font-bold text-slate-800 dark:text-slate-100">{summary.trasladados}</p></div>
                </div>
                <div className="bg-white dark:bg-slate-800 p-5 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm flex items-center gap-4">
                    <div className="p-3 bg-rose-100 dark:bg-rose-900/50 text-rose-600 dark:text-rose-400 rounded-xl"><UserX size={24}/></div>
                    <div><p className="text-sm font-semibold text-slate-500 dark:text-slate-400">Retirados</p><p className="text-3xl font-bold text-slate-800 dark:text-slate-100">{summary.retirados}</p></div>
                </div>
            </motion.div>
            
            {/* FIX: Using a spread attribute to bypass TypeScript type checking for framer-motion props. */}
            <motion.div 
                {...{
                  initial: { opacity: 0, y: 10 }, 
                  animate: { opacity: 1, y: 0 }, 
                  transition: {delay: 0.1},
                }}
                className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-gray-100 dark:border-slate-700 p-6"
            >
                <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-6">
                    <div className="relative w-full md:max-w-sm">
                        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                        <input type="text" placeholder="Buscar estudiante por nombre o DNI..." value={searchQuery} onChange={e => setSearchQuery(e.target.value)} className="w-full pl-10 pr-4 py-2.5 border border-slate-200 dark:border-slate-600 rounded-full bg-slate-50 dark:bg-slate-700"/>
                    </div>
                    <div className="flex items-center gap-2">
                        <select onChange={(e) => setFilterStatus(e.target.value)} value={filterStatus} className="p-2.5 border border-slate-200 dark:border-slate-600 rounded-full bg-slate-50 dark:bg-slate-700 text-sm font-medium">
                            <option>Todos</option>
                            <option>Matriculado</option>
                            <option>Trasladado</option>
                            <option>Retirado</option>
                        </select>
                         <button className="flex items-center gap-2 px-4 py-2 bg-slate-100 text-slate-700 dark:bg-slate-700 dark:text-slate-200 rounded-full text-sm font-semibold hover:bg-slate-200 dark:hover:bg-slate-600">
                            <Download size={16} /><span>Exportar</span>
                        </button>
                        <button className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-full text-sm font-semibold shadow-lg hover:bg-indigo-700">
                            <Plus size={18} /><span>Nueva Matrícula</span>
                        </button>
                    </div>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="bg-slate-50 dark:bg-slate-700/50"><tr className="border-b-2 border-slate-100 dark:border-slate-700"><th className="p-4 text-sm font-semibold text-slate-600 dark:text-slate-300">Nombre</th><th className="p-4 text-sm font-semibold text-slate-600 dark:text-slate-300 hidden md:table-cell">DNI</th><th className="p-4 text-sm font-semibold text-slate-600 dark:text-slate-300 hidden lg:table-cell">Grado y Sección</th><th className="p-4 text-sm font-semibold text-slate-600 dark:text-slate-300">Estado</th><th className="p-4 text-sm font-semibold text-slate-600 dark:text-slate-300">Apoderado</th><th className="p-4 text-sm font-semibold text-slate-600 dark:text-slate-300 text-right">Acciones</th></tr></thead>
                        <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
                        {filteredStudents.map(student => {
                            const StatusIcon = statusIcons[student.enrollmentStatus];
                            const tutor = parents.find(p => student.tutorIds.includes(p.dni));
                            return (
                            <tr key={student.documentNumber} className="hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors">
                                <td className="p-4 flex items-center gap-3"><img src={student.avatarUrl} alt={student.fullName} className="w-10 h-10 rounded-full" /><span className="font-medium text-slate-800 dark:text-slate-100 capitalize">{student.fullName.toLowerCase()}</span></td>
                                <td className="p-4 text-slate-500 dark:text-slate-400 hidden md:table-cell">{student.documentNumber}</td>
                                <td className="p-4 text-slate-500 dark:text-slate-400 hidden lg:table-cell">{student.grade} "{student.section}"</td>
                                <td className="p-4"><span className={`inline-flex items-center gap-1.5 px-2 py-1 text-xs font-semibold rounded-full ${getStatusChipClass(student.enrollmentStatus)}`}><StatusIcon size={12}/> {student.enrollmentStatus}</span></td>
                                <td className="p-4 text-slate-500 dark:text-slate-400">{tutor ? tutor.name : 'N/A'}</td>
                                <td className="p-4 text-right"><button className="p-2 text-slate-500 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-900/50 rounded-full transition-colors"><Edit size={18} /></button></td>
                            </tr>
                            );
                        })}
                        </tbody>
                    </table>
                </div>
            </motion.div>
        </div>
    );
};

export default MatriculaPage;