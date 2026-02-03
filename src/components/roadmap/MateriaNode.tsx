import React from 'react';
import { Materia } from '../../types';
import { useProgressStore } from '../../store/useProgressStore';

interface Props {
  materia: Materia;
  onClick: () => void;
  isBlocked: boolean;
  isAvailable: boolean;
}

export const MateriaNode: React.FC<Props> = ({ 
  materia, 
  onClick, 
  isBlocked,
  isAvailable 
}) => {
  const { materiasAprobadas, materiasCursando } = useProgressStore();
  
  const isAprobada = materiasAprobadas.includes(materia.id);
  const isCursando = materiasCursando.includes(materia.id);
  
  const getStatusColor = () => {
    if (isAprobada) return 'bg-green-500 border-green-600 text-white';
    if (isCursando) return 'bg-yellow-400 border-yellow-500';
    if (isBlocked) return 'bg-gray-300 border-gray-400';
    if (isAvailable) return 'bg-blue-100 border-blue-400';
    return 'bg-gray-100 border-gray-300';
  };
  
  const getStatusIcon = () => {
    if (isAprobada) return '✓';
    if (isCursando) return '◐';
    if (isBlocked) return '🔒';
    return '○';
  };
  
  const getDifficultyColor = () => {
    const colors = {
      'baja': 'text-green-600',
      'media': 'text-yellow-600',
      'alta': 'text-orange-600',
      'muy-alta': 'text-red-600'
    };
    return colors[materia.dificultad];
  };
  
  return (
    <div
      onClick={onClick}
      className={`
        relative p-4 rounded-lg border-2 cursor-pointer
        transition-all hover:shadow-lg hover:scale-105
        min-w-[180px] max-w-[200px]
        ${getStatusColor()}
        ${isBlocked ? 'cursor-not-allowed opacity-60' : ''}
      `}
    >
      <div className="flex items-start justify-between mb-2">
        <span className="text-2xl">{getStatusIcon()}</span>
        <span className={`text-xs font-bold ${getDifficultyColor()}`}>
          {materia.dificultad.toUpperCase()}
        </span>
      </div>
      
      <h3 className="font-bold text-sm mb-1 line-clamp-2">
        {materia.nombre}
      </h3>
      
      <div className="text-xs text-gray-600 space-y-1">
        <div>Año {materia.año} - {materia.cuatrimestre}C</div>
        <div>{materia.creditos} créditos</div>
      </div>
      
      {materia.software.length > 0 && (
        <div className="mt-2 flex flex-wrap gap-1">
          {materia.software.slice(0, 2).map(sw => (
            <span key={sw} className="text-xs bg-white/50 px-1 rounded">
              {sw}
            </span>
          ))}
        </div>
      )}
    </div>
  );
};
