import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface ProgressState {
  materiasAprobadas: string[];
  materiasCursando: string[];
  marcarAprobada: (id: string) => void;
  marcarCursando: (id: string) => void;
  desmarcar: (id: string) => void;
  porcentajeCompletado: () => number;
}

export const useProgressStore = create<ProgressState>()(
  persist(
    (set, get) => ({
      materiasAprobadas: [],
      materiasCursando: [],
      
      marcarAprobada: (id) => set((state) => ({
        materiasAprobadas: [...state.materiasAprobadas, id],
        materiasCursando: state.materiasCursando.filter(m => m !== id)
      })),
      
      marcarCursando: (id) => set((state) => ({
        materiasCursando: [...state.materiasCursando, id]
      })),
      
      desmarcar: (id) => set((state) => ({
        materiasAprobadas: state.materiasAprobadas.filter(m => m !== id),
        materiasCursando: state.materiasCursando.filter(m => m !== id)
      })),
      
      porcentajeCompletado: () => {
        const total = 8;
        const aprobadas = get().materiasAprobadas.length;
        return Math.round((aprobadas / total) * 100);
      }
    }),
    {
      name: 'utn-civil-progress'
    }
  )
);
