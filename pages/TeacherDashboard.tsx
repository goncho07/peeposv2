import React from 'react';
import { motion } from 'framer-motion';
import { Home, Calendar, Bell, Edit, MessageSquare, ArrowRight } from 'lucide-react';
import Card from '../components/ui/Card';
import { useNavigate } from 'react-router-dom';

const TeacherDashboard: React.FC = () => {
    const navigate = useNavigate();
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-4xl font-bold text-slate-800 dark:text-slate-100">Hola, Docente 👋</h1>
        <p className="text-slate-500 dark:text-slate-400 mt-1 text-lg">Aquí tienes un resumen de tus actividades.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Card>
              <h3 className="font-bold text-lg text-slate-800 dark:text-slate-100">Próxima Clase</h3>
              <p className="text-indigo-600 dark:text-indigo-400 font-semibold">Matemática - 5to "A"</p>
              <p className="text-slate-500 dark:text-slate-400">10:00 AM - Aula 301</p>
          </Card>
           <Card>
              <h3 className="font-bold text-lg text-slate-800 dark:text-slate-100">Carga de Notas</h3>
              <p className="text-2xl font-bold text-emerald-600 dark:text-emerald-400">85% Completado</p>
              <p className="text-sm text-slate-500 dark:text-slate-400">Bimestre III</p>
          </Card>
           <Card>
              <h3 className="font-bold text-lg text-slate-800 dark:text-slate-100">Comunicados</h3>
              <p className="text-2xl font-bold text-sky-600 dark:text-sky-400">3 Nuevos</p>
              <p className="text-sm text-slate-500 dark:text-slate-400">Desde su último ingreso</p>
          </Card>
      </div>

       <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
           <Card>
                <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100 mb-4">Acciones Rápidas</h2>
                <div className="space-y-3">
                    <button onClick={() => navigate('/registrar-notas')} className="w-full flex justify-between items-center p-3 bg-slate-50 dark:bg-slate-700/50 rounded-lg hover:bg-indigo-50 dark:hover:bg-indigo-900/50 group">
                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-indigo-100 dark:bg-indigo-900/50 text-indigo-600 dark:text-indigo-300 rounded-lg"><Edit size={20}/></div>
                            <span className="font-semibold text-slate-700 dark:text-slate-200">Registrar Notas</span>
                        </div>
                        <ArrowRight size={18} className="text-slate-400 group-hover:text-indigo-600"/>
                    </button>
                    <button className="w-full flex justify-between items-center p-3 bg-slate-50 dark:bg-slate-700/50 rounded-lg hover:bg-sky-50 dark:hover:bg-sky-900/50 group">
                         <div className="flex items-center gap-3">
                            <div className="p-2 bg-sky-100 dark:bg-sky-900/50 text-sky-600 dark:text-sky-300 rounded-lg"><MessageSquare size={20}/></div>
                            <span className="font-semibold text-slate-700 dark:text-slate-200">Enviar Comunicado</span>
                        </div>
                        <ArrowRight size={18} className="text-slate-400 group-hover:text-sky-600"/>
                    </button>
                </div>
           </Card>
            <Card>
                <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100 mb-4">Alertas Pendientes</h2>
                <div className="text-center py-8 text-slate-500 dark:text-slate-400">
                    <Bell size={32} className="mx-auto mb-2" />
                    <p>No tienes alertas pendientes.</p>
                </div>
            </Card>
       </div>

    </div>
  );
};

export default TeacherDashboard;