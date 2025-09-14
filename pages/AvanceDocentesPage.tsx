import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, UserCheck, Search, Bell, Edit, Download, FilterX, BarChartHorizontal } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { staff } from '../data/users';
import { Staff } from '../types';

interface TeacherProgress extends Staff {
  progress: number;
  courseCount: number;
  lastUpdate: string;
  status: 'al-dia' | 'en-riesgo' | 'atrasado';
}

const AvanceDocentesPage: React.FC = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');

  const teacherProgressData: TeacherProgress[] = useMemo(() => {
    return staff.filter(s => s.category === 'Docente').map((user, index) => {
      const progress = Math.floor(Math.random() * 101);
      let status: 'al-dia' | 'en-riesgo' | 'atrasado';
      if (progress >= 90) status = 'al-dia';
      else if (progress >= 60) status = 'en-riesgo';
      else status = 'atrasado';
      
      const lastUpdate = new Date();
      lastUpdate.setDate(lastUpdate.getDate() - Math.floor(Math.random() * 10));

      return {
        ...user,
        progress,
        status,
        courseCount: Math.floor(Math.random() * 5) + 1,
        lastUpdate: lastUpdate.toLocaleDateString('es-PE'),
      };
    }).sort((a,b) => a.progress - b.progress);
  }, []);

  const filteredData = useMemo(() =>
    teacherProgressData.filter(teacher =>
      teacher.name.toLowerCase().includes(searchQuery.toLowerCase())
    ), [searchQuery, teacherProgressData]);

  const getStatusInfo = (status: TeacherProgress['status']) => {
    switch (status) {
      case 'al-dia':
        return { text: 'Al día', color: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/50 dark:text-emerald-300', barColor: 'bg-emerald-500' };
      case 'en-riesgo':
        return { text: 'En riesgo', color: 'bg-amber-100 text-amber-800 dark:bg-amber-900/50 dark:text-amber-300', barColor: 'bg-amber-500' };
      case 'atrasado':
        return { text: 'Atrasado', color: 'bg-rose-100 text-rose-800 dark:bg-rose-900/50 dark:text-rose-300', barColor: 'bg-rose-500' };
    }
  };

  const summary = useMemo(() => {
    const total = teacherProgressData.length;
    const alDia = teacherProgressData.filter(t => t.status === 'al-dia').length;
    const enRiesgo = teacherProgressData.filter(t => t.status === 'en-riesgo').length;
    const atrasado = teacherProgressData.filter(t => t.status === 'atrasado').length;
    const overallProgress = Math.round(teacherProgressData.reduce((sum, t) => sum + t.progress, 0) / total);
    return { alDia, enRiesgo, atrasado, overallProgress };
  }, [teacherProgressData]);

  return (
    <div className="space-y-6">
      <div>
        <button onClick={() => navigate('/academico')} className="flex items-center gap-2 mb-4 text-sm text-slate-600 dark:text-slate-300 font-semibold hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
            <ArrowLeft size={18} /> Volver al Panel Principal
        </button>
        <h1 className="text-4xl font-bold text-slate-800 dark:text-slate-100 flex items-center gap-3"><UserCheck/> Avance de Carga por Docente</h1>
        <p className="text-slate-500 dark:text-slate-400 mt-1 max-w-2xl">Monitoree el porcentaje de avance, identifique cuellos de botella y envíe recordatorios.</p>
      </div>

      <motion.div 
        {...{
          initial: { opacity: 0, y: 10 }, 
          animate: { opacity: 1, y: 0 },
        }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
      >
          <div className="bg-white dark:bg-slate-800 p-5 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm">
            <p className="text-sm font-semibold text-slate-500 dark:text-slate-400">Avance General</p>
            <p className="text-4xl font-bold text-indigo-600 dark:text-indigo-400 mt-1">{summary.overallProgress}%</p>
          </div>
          <div className="bg-white dark:bg-slate-800 p-5 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm">
            <p className="text-sm font-semibold text-emerald-600 dark:text-emerald-400">Docentes al Día</p>
            <p className="text-4xl font-bold text-emerald-600 dark:text-emerald-400 mt-1">{summary.alDia}</p>
          </div>
          <div className="bg-white dark:bg-slate-800 p-5 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm">
            <p className="text-sm font-semibold text-amber-600 dark:text-amber-400">Docentes en Riesgo</p>
            <p className="text-4xl font-bold text-amber-600 dark:text-amber-400 mt-1">{summary.enRiesgo}</p>
          </div>
          <div className="bg-white dark:bg-slate-800 p-5 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm">
            <p className="text-sm font-semibold text-rose-600 dark:text-rose-400">Docentes Atrasados</p>
            <p className="text-4xl font-bold text-rose-600 dark:text-rose-400 mt-1">{summary.atrasado}</p>
          </div>
      </motion.div>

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
              <input
                  type="text"
                  placeholder="Buscar docente..."
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 border border-slate-200 dark:border-slate-600 rounded-full bg-slate-50 dark:bg-slate-700 text-slate-800 dark:text-slate-200 focus:bg-white dark:focus:bg-slate-600 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all"
              />
          </div>
          <div className="flex items-center gap-2">
            <button className="flex items-center gap-2 px-4 py-2 bg-slate-100 text-slate-700 dark:bg-slate-700 dark:text-slate-200 rounded-full text-sm font-semibold hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors">
              <BarChartHorizontal size={16} />
              <span>Filtrar por Área</span>
            </button>
            <button className="flex items-center gap-2 px-4 py-2 bg-slate-100 text-slate-700 dark:bg-slate-700 dark:text-slate-200 rounded-full text-sm font-semibold hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors">
              <Download size={16} />
              <span>Exportar</span>
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-50 dark:bg-slate-700/50">
              <tr className="border-b-2 border-slate-100 dark:border-slate-700">
                <th className="p-4 text-sm font-semibold text-slate-600 dark:text-slate-300">Docente</th>
                <th className="p-4 text-sm font-semibold text-slate-600 dark:text-slate-300">Avance</th>
                <th className="p-4 text-sm font-semibold text-slate-600 dark:text-slate-300 hidden md:table-cell text-center">Cursos</th>
                <th className="p-4 text-sm font-semibold text-slate-600 dark:text-slate-300 hidden lg:table-cell">Últ. Actualización</th>
                <th className="p-4 text-sm font-semibold text-slate-600 dark:text-slate-300">Estado</th>
                <th className="p-4 text-sm font-semibold text-slate-600 dark:text-slate-300 text-right">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
              {filteredData.map(teacher => {
                const statusInfo = getStatusInfo(teacher.status);
                return (
                  <tr key={teacher.dni} className="hover:bg-slate-50/70 dark:hover:bg-slate-700/50">
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                          <img src={teacher.avatarUrl} alt={teacher.name} className="w-10 h-10 rounded-full" />
                          <div>
                            <p className="font-bold text-slate-800 dark:text-slate-100 capitalize">{teacher.name.toLowerCase()}</p>
                            <p className="text-xs text-slate-500 dark:text-slate-400">{teacher.area}</p>
                          </div>
                      </div>
                    </td>
                    <td className="p-4">
                        <div className="flex items-center gap-3">
                           <div className="w-24 bg-slate-200 dark:bg-slate-600 rounded-full h-2.5">
                               <div className={`${statusInfo.barColor} h-2.5 rounded-full`} style={{width: `${teacher.progress}%`}}></div>
                           </div>
                           <span className="font-semibold text-sm text-slate-700 dark:text-slate-200">{teacher.progress}%</span>
                        </div>
                    </td>
                    <td className="p-4 text-slate-500 dark:text-slate-400 hidden md:table-cell text-center font-medium">{teacher.courseCount}</td>
                    <td className="p-4 text-slate-500 dark:text-slate-400 hidden lg:table-cell">{teacher.lastUpdate}</td>
                    <td className="p-4">
                        <span className={`px-2.5 py-1 text-xs font-bold rounded-full ${statusInfo.color}`}>
                            {statusInfo.text}
                        </span>
                    </td>
                    <td className="p-4 text-right">
                       <div className="flex justify-end gap-1">
                          <button title="Enviar Recordatorio" className="p-2 text-slate-500 dark:text-slate-400 hover:text-amber-600 dark:hover:text-amber-400 hover:bg-amber-50 dark:hover:bg-amber-900/50 rounded-full transition-colors"><Bell size={18} /></button>
                          <button title="Solicitar Corrección" className="p-2 text-slate-500 dark:text-slate-400 hover:text-sky-600 dark:hover:text-sky-400 hover:bg-sky-50 dark:hover:bg-sky-900/50 rounded-full transition-colors"><Edit size={18} /></button>
                       </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        {filteredData.length === 0 && (
          <div className="text-center py-12 text-slate-500 dark:text-slate-400">
              <FilterX size={32} className="mx-auto mb-2 text-slate-400" />
              <p className="font-semibold">No se encontraron docentes.</p>
              <p className="text-sm">Intente con otro término de búsqueda o ajuste los filtros.</p>
          </div>
        )}
      </motion.div>
    </div>
  );
};

export default AvanceDocentesPage;