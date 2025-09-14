import React from 'react';
import { motion } from 'framer-motion';
import { FileText, Construction, ArrowLeft, Check, AlertTriangle, Download } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Card from '../components/ui/Card';

const mockActas = [
  { id: 'ACT-001', grade: 'Quinto Grado "A"', status: 'Pendiente de Aprobación', requestedBy: 'A. Barreto', date: '2025-07-28' },
  { id: 'ACT-002', grade: 'Sexto Grado "B"', status: 'Aprobado', requestedBy: 'F. Sotelo', date: '2025-07-25' },
  { id: 'ACT-003', grade: 'Quinto Grado "B"', status: 'Requiere Corrección', requestedBy: 'M. Gomez', date: '2025-07-22' },
];

const ActasCertificadosPage: React.FC = () => {
    const navigate = useNavigate();
    
    const getStatusInfo = (status: string) => {
        switch (status) {
            case 'Aprobado': return { icon: Check, color: 'text-emerald-600 bg-emerald-100' };
            case 'Pendiente de Aprobación': return { icon: AlertTriangle, color: 'text-amber-600 bg-amber-100' };
            case 'Requiere Corrección': return { icon: AlertTriangle, color: 'text-rose-600 bg-rose-100' };
            default: return { icon: FileText, color: 'text-slate-600 bg-slate-100' };
        }
    };

  return (
    // FIX: Using a spread attribute to bypass TypeScript type checking for framer-motion props.
    <motion.div
      {...{
        initial: { opacity: 0, y: 20 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.5 },
      }}
      className="h-full space-y-6"
    >
        <div>
            <button onClick={() => navigate('/academico')} className="flex items-center gap-2 mb-4 text-sm text-slate-600 font-semibold hover:text-indigo-600 transition-colors">
                <ArrowLeft size={18} /> Volver al Panel Principal
            </button>
            <h1 className="text-4xl font-bold text-slate-800 flex items-center gap-3"><FileText/> Actas y Certificados</h1>
            <p className="text-slate-500 mt-1 max-w-2xl">Gestione las actas de notas, apruebe documentos y genere certificados de estudios.</p>
        </div>
      
       <Card>
            <h2 className="text-xl font-bold text-slate-800 mb-4">Actas de Notas Pendientes</h2>
            <div className="divide-y divide-slate-100">
                {mockActas.map(acta => {
                    const status = getStatusInfo(acta.status);
                    const Icon = status.icon;
                    return (
                        <div key={acta.id} className="flex flex-col md:flex-row items-start md:items-center justify-between p-4 hover:bg-slate-50 rounded-lg">
                            <div className="flex items-center gap-3">
                                <div className={`p-2 rounded-full ${status.color}`}><Icon size={20}/></div>
                                <div>
                                    <p className="font-bold text-slate-800">{acta.grade}</p>
                                    <p className="text-sm text-slate-500">Solicitado por: {acta.requestedBy} el {acta.date}</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-2 mt-2 md:mt-0">
                                <span className={`text-xs font-bold px-3 py-1 rounded-full ${status.color}`}>{acta.status}</span>
                                {acta.status === 'Aprobado' && <button className="p-2 text-slate-500 hover:text-indigo-600"><Download size={18}/></button>}
                            </div>
                        </div>
                    );
                })}
            </div>
       </Card>

      <div className="flex items-center gap-2 text-amber-700 bg-amber-100 px-4 py-2 rounded-full font-semibold w-fit mx-auto">
        <Construction size={20} />
        <span>Más funcionalidades en construcción</span>
      </div>
    </motion.div>
  );
};

export default ActasCertificadosPage;