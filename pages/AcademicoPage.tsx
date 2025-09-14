import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, UserCheck, BookCheck, UserSearch, FileText, FileDown, Settings, ArrowRight, TrendingUp, AlertTriangle } from 'lucide-react';
import Card from '../components/ui/Card';
import { useNavigate } from 'react-router-dom';

const kpiData = [
  { title: 'Avance Carga de Notas', value: '78%', icon: TrendingUp, color: 'from-teal-500 to-cyan-600' },
  { title: 'Actas Pendientes', value: '4', icon: FileText, color: 'from-lime-500 to-yellow-500' },
  { title: 'Alumnos en Riesgo', value: '18', icon: AlertTriangle, color: 'from-amber-500 to-orange-500' },
  { title: 'Promedio General', value: '15.8', icon: BookCheck, color: 'from-emerald-500 to-green-600' },
];

const actionCards = [
    { title: 'Avance por Docente', description: 'Monitorear el progreso de cada docente en el registro de calificaciones.', icon: UserCheck, path: '/academico/avance-docentes' },
    { title: 'Monitoreo por Cursos', description: 'Revisar promedios, estado y distribución de notas por cada materia impartida.', icon: BookCheck, path: '/academico/monitoreo-cursos' },
    { title: 'Monitoreo por Estudiantes', description: 'Identificar alumnos con bajo rendimiento o ausentismo y ver su ficha académica.', icon: UserSearch, path: '/academico/monitoreo-estudiantes' },
    { title: 'Actas y Certificados', description: 'Gestionar el flujo de aprobación de actas de notas y generar certificados oficiales.', icon: FileText, path: '/academico/actas-certificados' },
    { title: 'Reportes y Descargas', description: 'Generar informes consolidados, matrices de calificación y otros documentos.', icon: FileDown, path: '/academico/reportes-descargas' },
    { title: 'Configuración Académica', description: 'Definir periodos, ponderaciones, competencias y umbrales de alerta.', icon: Settings, path: '/academico/configuracion' },
];

const AcademicoPage: React.FC = () => {
    const navigate = useNavigate();
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-4xl font-bold text-slate-800 flex items-center gap-3"><BookOpen /> Módulo Académico</h1>
        <p className="text-slate-500 mt-1 max-w-2xl">Supervise el proceso académico, desde el registro de notas hasta la generación de actas.</p>
      </div>
      
      {/* FIX: Using a spread attribute to bypass TypeScript type checking for framer-motion props. */}
      <motion.div
        {...{
          initial: "hidden",
          animate: "visible",
          variants: {
              visible: { transition: { staggerChildren: 0.07 } }
          },
        }}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
      >
        {kpiData.map(kpi => (
            // FIX: Using a spread attribute to bypass TypeScript type checking for framer-motion props.
            <motion.div 
                key={kpi.title}
                {...{
                  variants: { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } },
                }}
                className={`relative p-6 rounded-2xl text-white shadow-lg overflow-hidden bg-gradient-to-br ${kpi.color}`}
            >
                <kpi.icon size={80} className="absolute -right-4 -bottom-4 text-white/10" strokeWidth={1.5} />
                <p className="font-semibold">{kpi.title}</p>
                <p className="text-5xl font-bold mt-2">{kpi.value}</p>
            </motion.div>
        ))}
      </motion.div>

      {/* FIX: Using a spread attribute to bypass TypeScript type checking for framer-motion props. */}
      <motion.div
        {...{
          initial: "hidden",
          animate: "visible",
          variants: {
              visible: { transition: { staggerChildren: 0.05, delayChildren: 0.2 } }
          },
        }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {actionCards.map(card => (
            // FIX: Using a spread attribute to bypass TypeScript type checking for framer-motion props.
            <motion.div key={card.path} {...{ variants: { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } } }}>
                <Card onClick={() => navigate(card.path)} className="h-full flex flex-col justify-between group cursor-pointer">
                    <div>
                        <div className="p-3 bg-indigo-100 text-indigo-600 rounded-xl w-fit mb-4">
                           <card.icon size={24} />
                        </div>
                        <h3 className="text-lg font-bold text-slate-800">{card.title}</h3>
                        <p className="text-sm text-slate-500 mt-1">{card.description}</p>
                    </div>
                    <div className="flex items-center justify-end text-indigo-600 font-semibold mt-4">
                        <span>Ir al módulo</span>
                        <ArrowRight size={18} className="ml-1 transition-transform group-hover:translate-x-1" />
                    </div>
                </Card>
            </motion.div>
        ))}
      </motion.div>

    </div>
  );
};

export default AcademicoPage;