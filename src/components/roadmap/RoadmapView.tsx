import React, { useState } from 'react';
import { Materia } from '../../types';
import { MateriaNode } from './MateriaNode';
import { MateriaDetail } from '../materia/MateriaDetail';
import { useProgressStore } from '../../store/useProgressStore';
import materiasData from '../../data/materias.json';

export const RoadmapView: React.FC = () => {
  const [selectedMateria, setSelectedMateria] = useState<Materia | null>(null);
  const { materiasAprobadas } = useProgressStore();
  
  const materias: Materia[] = materiasData.materias;
  
  const isBlocked = (materia: Materia): boolean => {
    return materia.correlativas.some(
      corrId => !materiasAprobadas.includes(corrId)
    );
  };
  
  const isAvailable = (materia: Materia): boolean => {
    return !isBlocked(materia) && !materiasAprobadas.includes(materia.id);
  };
  
  const agruparPorAñoYCuatrimestre = () => {
    const grupos: { [key: string]: Materia[] } = {};
    
    materias.forEach(materia => {
      const key = `${materia.año}-${materia.cuatrimestre}`;
      if (!grupos[key]) grupos[key] = [];
      grupos[key].push(materia);
    });
    
    return Object.entries(grupos).sort();
  };
  
  const grupos = agruparPorAñoYCuatrimestre();
  
  return (
    <div className="max-w-7xl mx-auto p-6">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">
          Ingeniería Civil - UTN
        </h1>
        <p className="text-gray-600">
          Mapa interactivo de la carrera con seguimiento de progreso
        </p>
      </div>
      
      <div className="space-y-8">
        {grupos.map(([key, materiasGrupo]) => {
          const [año, cuatrimestre] = key.split('-');
          return (
            <div key={key} className="bg-white rounded-xl shadow-md p-6">
              <h2 className="text-2xl font-bold mb-4 text-blue-900">
                Año {año} - {cuatrimestre === '1' ? 'Primer' : 'Segundo'} Cuatrimestre
              </h2>
              
              <div className="flex flex-wrap gap-4">
                {materiasGrupo.map(materia => (
                  <MateriaNode
                    key={materia.id}
                    materia={materia}
                    onClick={() => setSelectedMateria(materia)}
                    isBlocked={isBlocked(materia)}
                    isAvailable={isAvailable(materia)}
                  />
                ))}
              </div>
            </div>
          );
        })}
      </div>
      
      {selectedMateria && (
        <MateriaDetail
          materia={selectedMateria}
          onClose={() => setSelectedMateria(null)}
          isBlocked={isBlocked(selectedMateria)}
        />
      )}
    </div>
  );
};
