import { Competency } from '../types';

export interface DetailedCompetency extends Competency {
  area: string;
}

export const allCourseCompetencies: DetailedCompetency[] = [
  // Matemática
  { id: 'MAT-C1', name: 'Resuelve problemas de cantidad', description: 'Traduce cantidades a expresiones numéricas...', area: 'MATEMÁTICA' },
  { id: 'MAT-C2', name: 'Resuelve problemas de regularidad, equivalencia y cambio', description: 'Traduce datos y condiciones a expresiones algebraicas...', area: 'MATEMÁTICA' },
  { id: 'MAT-C3', name: 'Resuelve problemas de forma, movimiento y localización', description: 'Modela objetos con formas geométricas y sus transformaciones...', area: 'MATEMÁTICA' },
  { id: 'MAT-C4', name: 'Resuelve problemas de gestión de datos e incertidumbre', description: 'Representa datos con gráficos y medidas estadísticas...', area: 'MATEMÁTICA' },

  // Comunicación
  { id: 'COM-C1', name: 'Se comunica oralmente en su lengua materna', description: 'Recupera información explícita de textos orales...', area: 'COMUNICACIÓN' },
  { id: 'COM-C2', name: 'Lee diversos tipos de textos escritos en su lengua materna', description: 'Identifica información explícita, relevante y complementaria...', area: 'COMUNICACIÓN' },
  { id: 'COM-C3', name: 'Escribe diversos tipos de textos en su lengua materna', description: 'Adecúa el texto a la situación comunicativa...', area: 'COMUNICACIÓN' },
  
  // Ciencia y Tecnología
  { id: 'CYT-C1', name: 'Indaga mediante métodos científicos para construir sus conocimientos', description: 'Problematiza situaciones para hacer indagación...', area: 'CIENCIA Y TECNOLOGÍA' },
  { id: 'CYT-C2', name: 'Explica el mundo físico basándose en conocimientos científicos', description: 'Comprende y usa conocimientos sobre los seres vivos...', area: 'CIENCIA Y TECNOLOGÍA' },
  { id: 'CYT-C3', name: 'Diseña y construye soluciones tecnológicas para resolver problemas', description: 'Determina una alternativa de solución tecnológica...', area: 'CIENCIA Y TECNOLOGÍA' },

  // Ciencias Sociales (Personal Social)
  { id: 'SOC-C1', name: 'Construye su identidad', description: 'Se valora a sí mismo. Autorregula sus emociones.', area: 'CIENCIAS SOCIALES' },
  { id: 'SOC-C2', name: 'Convive y participa democráticamente', description: 'Interactúa con todas las personas. Construye normas y asume acuerdos y leyes.', area: 'CIENCIAS SOCIALES' },
  { id: 'SOC-C3', name: 'Construye interpretaciones históricas', description: 'Interpreta críticamente fuentes diversas. Comprende el tiempo histórico.', area: 'CIENCIAS SOCIALES' },
  { id: 'SOC-C4', name: 'Gestiona responsablemente el espacio y el ambiente', description: 'Comprende las relaciones entre los elementos naturales y sociales.', area: 'CIENCIAS SOCIALES' },
  { id: 'SOC-C5', name: 'Gestiona responsablemente los recursos económicos', description: 'Comprende las relaciones entre los elementos del sistema económico y financiero.', area: 'CIENCIAS SOCIALES' },

  // Arte y Cultura
  { id: 'ART-C1', name: 'Aprecia de manera crítica manifestaciones artístico-culturales', description: 'Percibe manifestaciones artístico-culturales...', area: 'ARTE Y CULTURA' },
  { id: 'ART-C2', name: 'Crea proyectos desde los lenguajes artísticos', description: 'Explora y experimenta los lenguajes del arte...', area: 'ARTE Y CULTURA' },
  
  // Educación Física
  { id: 'EF-C1', name: 'Se desenvuelve de manera autónoma a través de su motricidad', description: 'Comprende su cuerpo. Se expresa corporalmente.', area: 'EDUCACIÓN FÍSICA' },
  { id: 'EF-C2', name: 'Asume una vida saludable', description: 'Comprende las relaciones entre la actividad física, alimentación, postura e higiene personal...', area: 'EDUCACIÓN FÍSICA' },
  { id: 'EF-C3', name: 'Interactúa a través de sus habilidades sociomotrices', description: 'Se relaciona utilizando sus habilidades sociomotrices.', area: 'EDUCACIÓN FÍSICA' },

  // EPT (Educación para el Trabajo)
  { id: 'EPT-C1', name: 'Gestiona proyectos de emprendimiento económico o social', description: 'Crea propuestas de valor. Aplica habilidades técnicas.', area: 'EPT' },

  // Inglés
  { id: 'ING-C1', name: 'Se comunica oralmente en inglés como lengua extranjera', description: 'Obtiene información del texto oral. Infiere e interpreta información...', area: 'INGLÉS' },
  { id: 'ING-C2', name: 'Lee diversos tipos de textos en inglés como lengua extranjera', description: 'Obtiene información del texto escrito...', area: 'INGLÉS' },
  { id: 'ING-C3', name: 'Escribe diversos tipos de textos en inglés como lengua extranjera', description: 'Adecúa el texto a la situación comunicativa...', area: 'INGLÉS' },
];

export const courseCompetencyMap: Record<string, string[]> = {
    'MATEMÁTICA': ['MAT-C1', 'MAT-C2', 'MAT-C3', 'MAT-C4'],
    'COMUNICACIÓN': ['COM-C1', 'COM-C2', 'COM-C3'],
    'CIENCIA Y TECNOLOGÍA': ['CYT-C1', 'CYT-C2', 'CYT-C3'],
    'CIENCIAS SOCIALES': ['SOC-C1', 'SOC-C2', 'SOC-C3', 'SOC-C4', 'SOC-C5'],
    'ARTE Y CULTURA': ['ART-C1', 'ART-C2'],
    'EDUCACIÓN FÍSICA': ['EF-C1', 'EF-C2', 'EF-C3'],
    'EPT': ['EPT-C1'],
    'INGLÉS': ['ING-C1', 'ING-C2', 'ING-C3'],
};

export const academicPeriods: string[] = ['Bimestre I', 'Bimestre II', 'Bimestre III', 'Bimestre IV'];

export const gradingScale = [
    { level: 'AD', name: 'Logro destacado', description: 'El estudiante demuestra un manejo sobresaliente de los aprendizajes esperados. Va más allá de lo requerido, mostrando un nivel de autonomía, creatividad y profundidad superior.' },
    { level: 'A', name: 'Logro esperado', description: 'El estudiante alcanza de manera satisfactoria lo que se espera en el grado y área. Cumple con los criterios de aprendizaje y demuestra dominio adecuado.' },
    { level: 'B', name: 'En proceso', description: 'El estudiante aún no consolida completamente los aprendizajes esperados, pero muestra avances. Necesita acompañamiento y refuerzo para llegar al logro esperado.' },
    { level: 'C', name: 'En inicio', description: 'El estudiante presenta dificultades notorias en el desarrollo de los aprendizajes. Requiere apoyo constante y estrategias adicionales para avanzar.' },
];
