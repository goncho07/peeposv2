import { Course } from '../types';

export const courses: Course[] = [
  {
    id: 'MAT-5A',
    name: 'Matemática',
    area: 'MATEMÁTICA',
    grade: 'Quinto',
    section: 'A',
    teacherId: '08850851', // RETAMOZO CANDIA ENGRACIA GLORIA
  },
  {
    id: 'COM-5A',
    name: 'Comunicación',
    area: 'COMUNICACIÓN',
    grade: 'Quinto',
    section: 'A',
    teacherId: '08166682', // AQUINO POMA FREDDY
  },
  {
    id: 'SOC-4B',
    name: 'Ciencias Sociales',
    area: 'CIENCIAS SOCIALES',
    grade: 'Cuarto',
    section: 'B',
    teacherId: '07341352', // POLANCO LÓPEZ WILMAN WILFREDO
  },
  {
    id: 'ART-4B',
    name: 'Arte y Cultura',
    area: 'ARTE Y CULTURA',
    grade: 'Cuarto',
    section: 'B',
    teacherId: '41230665', // AGUADO SANTOS ARTURO MORAN
  },
   {
    id: 'CYT-5A',
    name: 'Ciencia y Tecnología',
    area: 'CIENCIA Y TECNOLOGÍA',
    grade: 'Quinto',
    section: 'A',
    teacherId: '08850851', // Assigning to the mock teacher for testing
  },
];

// Mock teacher ID for the logged-in user for simplicity.
// This teacher is assigned to the 'Matemática' and 'Ciencia y Tecnología' courses in the list above.
export const MOCK_TEACHER_ID = '08850851';