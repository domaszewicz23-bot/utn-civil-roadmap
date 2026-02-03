export interface Materia {
  id: string;
  nombre: string;
  año: 1 | 2 | 3 | 4 | 5;
  cuatrimestre: 1 | 2;
  descripcion: string;
  horas_semanales: number;
  creditos: number;
  dificultad: 'baja' | 'media' | 'alta' | 'muy-alta';
  correlativas: string[];
  habilidades: string[];
  software: string[];
  areas: ('estructuras' | 'hidraulica' | 'geotecnia' | 'vial' | 'gestion' | 'construccion')[];
  salidas_laborales: string[];
}

export interface Habilidad {
  id: string;
  nombre: string;
  categoria: string;
  nivel: 'basico' | 'intermedio' | 'avanzado';
  materias_relacionadas: string[];
}

export interface SalidaLaboral {
  id: string;
  titulo: string;
  descripcion: string;
  habilidades_requeridas: string[];
  materias_clave: string[];
  demanda: 'baja' | 'media' | 'alta';
}

export interface ProgresoUsuario {
  materias_aprobadas: string[];
  materias_cursando: string[];
  ultima_actualizacion: string;
}
