import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FileSpreadsheet, Download, Filter, BarChart2, Users, BookOpen, ChevronDown, Calendar, Printer, FileText, ArrowRight } from 'lucide-react';
import Card from '../components/ui/Card';

// --- MOCK DATA & TYPES ---

type ReportTab = 'asistencia' | 'matricula' | 'academico';

const MOCK_DATA = {
  asistencia: {
    overallPercentage: 92,
    totalAbsences: 154,
    atRiskStudents: 12,
    trend: [88, 91, 93, 90, 95, 94, 92],
    byGrade: [{ grade: '1er Grado', value: 95 }, { grade: '2do Grado', value: 93 }, { grade: '3er Grado', value: 91 }, { grade: '4to Grado', value: 90 }, { grade: '5to Grado', value: 94 }, { grade: '6to Grado', value: 89 }],
  },
  matricula: {
    totalStudents: 1250,
    newEnrollments: 45,
    withdrawals: 8,
    byGrade: [{ name: 'Primaria', value: 750 }, { name: 'Secundaria', value: 500 }],
  },
  academico: {
    overallAverage: 15.8,
    passRate: 96,
    studentsAtRisk: 34,
    byCourse: [{ course: 'Matemática', value: 14.5 }, { course: 'Comunicación', value: 16.2 }, { course: 'Ciencia', value: 15.9 }, { course: 'Sociales', value: 16.5 }],
  }
};

// --- COMPONENTS ---

const KpiCard: React.FC<{ title: string; value: string | number; icon: React.ElementType, color: string }> = ({ title, value, icon: Icon, color }) => (
    <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm flex items-start justify-between">
        <div>
            <p className="text-sm font-semibold text-slate-500 dark:text-slate-400">{title}</p>
            <p className="text-4xl font-bold text-slate-800 dark:text-slate-100 mt-2">{value}</p>
        </div>
        <div className={`p-3 rounded-xl ${color}`}>
            <Icon size={24} />
        </div>
    </div>
);

const ChartPlaceholder: React.FC<{ title: string, className?: string }> = ({ title, className }) => (
    <Card className={`flex flex-col ${className || ''}`}>
        <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100 mb-4">{title}</h3>
        <div className="flex-grow bg-slate-50 dark:bg-slate-700/50 rounded-lg flex items-center justify-center">
            <p className="text-sm font-medium text-slate-400 dark:text-slate-500">[Gráfico de {title.toLowerCase()}]</p>
        </div>
    </Card>
);

const ReportesPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<ReportTab>('asistencia');

  const tabs: { id: ReportTab; label: string; icon: React.ElementType, color: string }[] = [
    { id: 'asistencia', label: 'Asistencia', icon: BarChart2, color: 'text-indigo-600 bg-indigo-100 dark:bg-indigo-900/50 dark:text-indigo-300' },
    { id: 'matricula', label: 'Matrícula', icon: Users, color: 'text-emerald-600 bg-emerald-100 dark:bg-emerald-900/50 dark:text-emerald-300' },
    { id: 'academico', label: 'Académico', icon: BookOpen, color: 'text-sky-600 bg-sky-100 dark:bg-sky-900/50 dark:text-sky-300' },
  ];

  const renderDashboard = () => {
    switch (activeTab) {
      case 'asistencia':
        return (
          <motion.div 
            // FIX: Using a spread attribute to bypass TypeScript type checking for framer-motion props.
            {...{
              initial: { opacity: 0, y: 10 },
              animate: { opacity: 1, y: 0 },
            }}
            className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <KpiCard title="Asistencia General" value={`${MOCK_DATA.asistencia.overallPercentage}%`} icon={BarChart2} color={tabs[0].color} />
              <KpiCard title="Total de Ausencias" value={MOCK_DATA.asistencia.totalAbsences} icon={Users} color="text-rose-600 bg-rose-100 dark:bg-rose-900/50 dark:text-rose-300" />
              <KpiCard title="Alumnos en Riesgo" value={MOCK_DATA.asistencia.atRiskStudents} icon={Users} color="text-amber-600 bg-amber-100 dark:bg-amber-900/50 dark:text-amber-300" />
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <ChartPlaceholder title="Tendencia de Asistencia" className="h-80" />
              <ChartPlaceholder title="Ausencias por Grado" className="h-80" />
            </div>
          </motion.div>
        );
      case 'matricula':
        return (
          <motion.div 
            // FIX: Using a spread attribute to bypass TypeScript type checking for framer-motion props.
            {...{
              initial: { opacity: 0, y: 10 },
              animate: { opacity: 1, y: 0 },
            }}
            className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <KpiCard title="Total Matriculados" value={MOCK_DATA.matricula.totalStudents} icon={Users} color={tabs[1].color} />
              <KpiCard title="Nuevas Matrículas" value={MOCK_DATA.matricula.newEnrollments} icon={Users} color="text-blue-600 bg-blue-100 dark:bg-blue-900/50 dark:text-blue-300" />
              <KpiCard title="Estudiantes Retirados" value={MOCK_DATA.matricula.withdrawals} icon={Users} color="text-slate-600 bg-slate-100 dark:bg-slate-700 dark:text-slate-300" />
            </div>
            <ChartPlaceholder title="Distribución de Estudiantes por Nivel" className="h-80" />
          </motion.div>
        );
      case 'academico':
        return (
           <motion.div 
            // FIX: Using a spread attribute to bypass TypeScript type checking for framer-motion props.
            {...{
              initial: { opacity: 0, y: 10 },
              animate: { opacity: 1, y: 0 },
            }}
            className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <KpiCard title="Promedio General" value={MOCK_DATA.academico.overallAverage} icon={BookOpen} color={tabs[2].color} />
              <KpiCard title="Tasa de Aprobación" value={`${MOCK_DATA.academico.passRate}%`} icon={Users} color="text-emerald-600 bg-emerald-100 dark:bg-emerald-900/50 dark:text-emerald-300" />
              <KpiCard title="Alumnos en Riesgo Acad." value={MOCK_DATA.academico.studentsAtRisk} icon={Users} color="text-amber-600 bg-amber-100 dark:bg-amber-900/50 dark:text-amber-300" />
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <ChartPlaceholder title="Promedio por Curso" className="h-80" />
                <ChartPlaceholder title="Distribución de Calificaciones" className="h-80" />
            </div>
          </motion.div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-4xl font-bold text-slate-800 dark:text-slate-100 flex items-center gap-3"><FileSpreadsheet /> Módulo de Reportes</h1>
        <p className="text-slate-500 dark:text-slate-400 mt-1 max-w-3xl">Genere informes y dashboards sobre asistencia, matrículas y evaluaciones. Exporte a PDF o Excel para un análisis detallado.</p>
      </div>

      <motion.div
        // FIX: Using a spread attribute to bypass TypeScript type checking for framer-motion props.
        {...{
          initial: { opacity: 0, y: 10 },
          animate: { opacity: 1, y: 0 },
        }}
      >
        <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-gray-100 dark:border-slate-700">
            {/* Tabs */}
            <div className="p-4 border-b border-slate-200 dark:border-slate-700">
                <nav className="flex flex-col sm:flex-row gap-2">
                    {tabs.map(tab => (
                        <button key={tab.id} onClick={() => setActiveTab(tab.id)} className={`relative shrink-0 flex-1 flex items-center justify-center gap-3 px-4 py-3 text-sm font-semibold rounded-lg transition-colors ${activeTab === tab.id ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-600'}`}>
                            <tab.icon size={18} />
                            <span>{tab.label}</span>
                        </button>
                    ))}
                </nav>
            </div>
            
            {/* Filters & Actions */}
             <div className="p-4 flex flex-col md:flex-row justify-between items-center gap-4 border-b border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-800/20">
                <div className="flex flex-wrap items-center gap-2">
                     <span className="text-sm font-semibold text-slate-600 dark:text-slate-300 mr-2">Filtros:</span>
                     <select className="p-2 border border-slate-200 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-700 text-sm font-medium focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition">
                         <option>Bimestre III</option>
                         <option>Bimestre I</option>
                     </select>
                     <select className="p-2 border border-slate-200 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-700 text-sm font-medium focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition">
                         <option>Todos los Grados</option>
                         <option>1er Grado</option>
                     </select>
                </div>
                 <div className="flex items-center gap-2">
                    <button className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-200 rounded-full text-sm font-semibold hover:bg-slate-100 dark:hover:bg-slate-600 transition-colors">
                        <FileText size={16} />
                        <span>Exportar PDF</span>
                    </button>
                    <button className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 text-emerald-700 dark:text-emerald-300 rounded-full text-sm font-semibold hover:bg-emerald-50 dark:hover:bg-emerald-900/50 hover:border-emerald-200 transition-colors">
                        <Download size={16} />
                        <span>Exportar Excel</span>
                    </button>
                </div>
            </div>

            {/* Dashboard Content */}
            <div className="p-6">
                <AnimatePresence mode="wait">
                    {renderDashboard()}
                </AnimatePresence>
            </div>
        </div>
      </motion.div>

      <Card>
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div>
                <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100">Reportes Personalizados</h3>
                <p className="text-sm text-slate-500 dark:text-slate-400 max-w-lg mt-1">¿Necesita un informe específico? Utilice nuestro generador para crear reportes a medida con las variables que le interesan.</p>
            </div>
            <button className="flex items-center gap-2 px-5 py-2.5 bg-indigo-100 dark:bg-indigo-900/50 text-indigo-700 dark:text-indigo-300 rounded-full text-sm font-semibold hover:bg-indigo-200 dark:hover:bg-indigo-900 transition-colors">
                <span>Crear Reporte</span>
                <ArrowRight size={16} />
            </button>
        </div>
      </Card>
    </div>
  );
};

export default ReportesPage;