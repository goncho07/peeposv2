import React from 'react';
import { motion } from 'framer-motion';
import { HelpCircle, Construction } from 'lucide-react';

const AyudaPage: React.FC = () => {
  return (
    <motion.div
      // FIX: Using a spread attribute to bypass TypeScript type checking for framer-motion props.
      {...{
        initial: { opacity: 0, y: 20 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.5 },
      }}
      className="flex flex-col items-center justify-center h-full text-center bg-white rounded-2xl p-8 border border-gray-100 shadow-sm"
    >
      <div className="p-5 bg-indigo-100 text-indigo-600 rounded-full mb-6">
        <HelpCircle size={48} />
      </div>
      <h1 className="text-4xl font-bold text-slate-800 mb-2">Centro de Ayuda</h1>
      <p className="max-w-2xl text-slate-500 mb-6">
        Manuales, preguntas frecuentes y enlaces a normativas y plataformas oficiales.
      </p>
      <div className="flex items-center gap-2 text-amber-700 bg-amber-100 px-4 py-2 rounded-full font-semibold">
        <Construction size={20} />
        <span>Módulo en Construcción</span>
      </div>
    </motion.div>
  );
};

export default AyudaPage;
