import React from 'react';
import { motion } from 'framer-motion';
import { ClipboardCheck, QrCode, Users, Clock, UserX, ArrowRight, CheckCircle, AlertTriangle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Card from '../components/ui/Card';
import { AttendanceRecord } from '../types';

// Mock Data
const mockAttendance: AttendanceRecord[] = [
    { studentId: '71234567', studentName: 'Quispe Rojas, Ana Sofía', timestamp: '08:02:15', status: 'tarde', synced: true },
    { studentId: '72345678', studentName: 'Mendoza Castillo, Luis Fernando', timestamp: '07:55:48', status: 'presente', synced: true },
    { studentId: '74567890', studentName: 'García Pérez, Mateo', timestamp: '07:58:10', status: 'presente', synced: false },
];

const AsistenciaPage: React.FC = () => {
    const navigate = useNavigate();

    const summary = {
        presentes: mockAttendance.filter(a => a.status === 'presente' || a.status === 'tarde').length,
        tardes: mockAttendance.filter(a => a.status === 'tarde').length,
        ausentes: 2, // Mocked
    };

    const kpiData = [
        { title: 'Estudiantes Presentes', value: summary.presentes, icon: Users, color: 'from-emerald-400 to-teal-500' },
        { title: 'Llegadas Tarde', value: summary.tardes, icon: Clock, color: 'from-amber-400 to-orange-500' },
        { title: 'Ausencias (Justificadas)', value: summary.ausentes, icon: UserX, color: 'from-rose-400 to-red-500' },
    ];
    
    const getStatusInfo = (status: AttendanceRecord['status']) => {
        switch (status) {
            case 'presente': return { text: 'Presente', color: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/50 dark:text-emerald-300' };
            case 'tarde': return { text: 'Tarde', color: 'bg-amber-100 text-amber-800 dark:bg-amber-900/50 dark:text-amber-300' };
            case 'ausente': return { text: 'Ausente', color: 'bg-rose-100 text-rose-800 dark:bg-rose-900/50 dark:text-rose-300' };
        }
    };

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-4xl font-bold text-slate-800 dark:text-slate-100 flex items-center gap-3"><ClipboardCheck /> Gestión de Asistencia</h1>
                <p className="text-slate-500 dark:text-slate-400 mt-1 max-w-2xl">Monitoree la asistencia en tiempo real, gestione justificaciones y acceda al escáner QR.</p>
            </div>

            <motion.div 
                {...{
                  initial: { opacity: 0, y: 10 }, 
                  animate: { opacity: 1, y: 0 },
                }}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
                {kpiData.map(kpi => (
                    <div key={kpi.title} className={`relative overflow-hidden rounded-2xl text-white p-6 shadow-lg flex flex-col justify-between h-40 bg-gradient-to-br ${kpi.color}`}>
                         <div className="absolute -right-6 -top-6 text-white/10">
                            <kpi.icon size={90} strokeWidth={1.5} />
                        </div>
                        <div className="relative z-10">
                            <p className="font-semibold text-white/90">{kpi.title}</p>
                            <p className="text-4xl font-bold mt-2">{kpi.value}</p>
                        </div>
                    </div>
                ))}
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <motion.div 
                    {...{
                      initial: { opacity: 0, y: 10 }, 
                      animate: { opacity: 1, y: 0 }, 
                      transition: { delay: 0.1 },
                    }}
                    className="lg:col-span-2"
                >
                    <Card>
                        <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100 mb-4">Registros Recientes del Día</h2>
                        <div className="overflow-x-auto">
                            <table className="w-full text-left">
                                <thead className="bg-slate-50 dark:bg-slate-700/50">
                                    <tr className="border-b-2 border-slate-100 dark:border-slate-700">
                                        <th className="p-4 text-sm font-semibold text-slate-600 dark:text-slate-300">Estudiante</th>
                                        <th className="p-4 text-sm font-semibold text-slate-600 dark:text-slate-300">Hora de Ingreso</th>
                                        <th className="p-4 text-sm font-semibold text-slate-600 dark:text-slate-300">Estado</th>
                                        <th className="p-4 text-sm font-semibold text-slate-600 dark:text-slate-300">Sincronizado</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
                                    {mockAttendance.map(record => (
                                        <tr key={record.studentId} className="hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors">
                                            <td className="p-4 font-medium text-slate-800 dark:text-slate-100 capitalize">{record.studentName.toLowerCase()}</td>
                                            <td className="p-4 text-slate-500 dark:text-slate-400">{record.timestamp}</td>
                                            <td className="p-4">
                                                <span className={`inline-flex items-center gap-1.5 px-2 py-1 text-xs font-semibold rounded-full ${getStatusInfo(record.status).color}`}>
                                                    {getStatusInfo(record.status).text}
                                                </span>
                                            </td>
                                            <td className="p-4 text-center">
                                                {record.synced ?
                                                    <span title="Sincronizado">
                                                        <CheckCircle size={18} className="text-emerald-500" />
                                                    </span> :
                                                    <span title="Pendiente de Sincronización">
                                                        <AlertTriangle size={18} className="text-amber-500" />
                                                    </span>
                                                }
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </Card>
                </motion.div>
                
                <motion.div 
                    {...{
                      initial: { opacity: 0, y: 10 }, 
                      animate: { opacity: 1, y: 0 }, 
                      transition: { delay: 0.2 },
                    }}
                    className="space-y-6"
                >
                    <Card onClick={() => navigate('/asistencia/scan')} className="group cursor-pointer bg-indigo-600 hover:bg-indigo-700 text-white shadow-lg shadow-indigo-500/30">
                        <div className="text-center py-8">
                            <QrCode size={48} className="mx-auto mb-4" />
                            <h3 className="text-2xl font-bold">Escanear QR</h3>
                            <p className="opacity-80 mt-1">Iniciar el escáner para tomar asistencia en tiempo real.</p>
                             <div className="flex items-center justify-center text-white font-semibold mt-6">
                                <span>Ir al escáner</span>
                                <ArrowRight size={18} className="ml-1 transition-transform group-hover:translate-x-1" />
                            </div>
                        </div>
                    </Card>
                    <Card>
                        <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100">Otras Acciones</h3>
                         <div className="mt-4 space-y-2">
                             <button className="w-full text-left p-3 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 font-medium text-slate-600 dark:text-slate-300">Justificar Inasistencia</button>
                             <button className="w-full text-left p-3 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 font-medium text-slate-600 dark:text-slate-300">Ver Reporte del Día</button>
                         </div>
                    </Card>
                </motion.div>
            </div>
        </div>
    );
};

export default AsistenciaPage;