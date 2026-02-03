import React from 'react';
import { Materia } from '../../types';
import { useProgressStore } from '../../store/useProgressStore';
import materiasData from '../../data/materias.json';

interface Props {
  materia: Materia;
  onClose: () => void;
  isBlocked: boolean;
}

export const MateriaDetail: React.FC<Props> = ({ materia, onClose, isBlocked }) => {
  const { 
    materiasAprobadas, 
    materiasCursando,
    marcarAprobada,
    marcarCursando,
    desmarcar
  } = useProgressStore();
  
  const isAprobada = materiasAprobadas.includes(materia.id);
  const isCursando = materiasCursando.includes(materia.id);
  
  const getCorrelativaNombre = (id: string) => {
    const mat = materiasData.materias.find(m => m.id === id);
    return mat?.nombre || id;
  };
  
  const materiasQueHabilita = materiasData.materias.filter(m =>
    m.correlativas.includes(materia.id)
  );
  
  const difficultyBars: Record<string, number> = {
    'baja': 2,
    'media': 5,
    'alta': 8,
    'muy-alta': 10
  };
  
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-blue-600 text-white p-6 rounded-t-2xl">
          <div className="flex justify-between items-start">
            <div>
              <h2 className="text-3xl font-bold mb-2">{materia.nombre}</h2>
              <p className="text-blue-100">
                Año {materia.año} • {materia.cuatrimestre === 1 ? 'Primer' : 'Segundo'} Cuatrimestre • {materia.creditos} créditos
              </p>
            </div>
            <button
              onClick={onClose}
              className="text-white hover:bg-blue-700 rounded-lg p-2 text-2xl"
            >
              ✕
            </button>
          </div>
        </div>
        
        <div className="p-6 space-y-6">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Nivel de Dificultad
            </label>
            <div className="flex items-center gap-2">
              <div className="flex gap-1">
                {[...Array(10)].map((_, i) => (
                  <div
                    key={i}
                    className={`h-4 w-8 rounded ${
                      i < difficultyBars[materia.dificultad]
                        ? 'bg-gradient-to-r from-yellow-400 to-red-600'
                        : 'bg-gray-200'
                    }`}
                  />
                ))}
              </div>
              <span className="text-sm font-bold capitalize">
                {materia.dificultad.replace('-', ' ')}
              </span>
            </div>
          </div>
          
          <div>
            <h3 className="font-bold text-gray-900 mb-2">Descripción</h3>
            <p className="text-gray-700">{materia.descripcion}</p>
          </div>
          
          {materia.habilidades.length > 0 && (
            <div>
              <h3 className="font-bold text-gray-900 mb-2">Habilidades</h3>
              <div className="flex flex-wrap gap-2">
                {materia.habilidades.map(hab => (
                  <span
                    key={hab}
                    className="bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-sm"
                  >
                    {hab.replace('_', ' ')}
                  </span>
                ))}
              </div>
            </div>
          )}
          
          {materia.software.length > 0 && (
            <div>
              <h3 className="font-bold text-gray-900 mb-2">Software</h3>
              <div className="flex flex-wrap gap-2">
                {materia.software.map(sw => (
                  <span key={sw} className="bg-blue-100 text-blue-800 px-3 py-1 rounded-lg text-sm">
                    {sw}
                  </span>
                ))}
              </div>
            </div>
          )}
          
          {materia.correlativas.length > 0 && (
            <div>
              <h3 className="font-bold text-gray-900 mb-2">Correlativas</h3>
              <div className="space-y-2">
                {materia.correlativas.map(corrId => {
                  const isApproved = materiasAprobadas.includes(corrId);
                  return (
                    <div
                      key={corrId}
                      className={`flex items-center gap-2 p-2 rounded ${
                        isApproved ? 'bg-green-50' : 'bg-red-50'
                      }`}
                    >
                      <span className="text-lg">
                        {isApproved ? '✓' : '✗'}
                      </span>
                      <span className={isApproved ? 'text-green-800' : 'text-red-800'}>
                        {getCorrelativaNombre(corrId)}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
          
          {materiasQueHabilita.length > 0 && (
            <div>
              <h3 className="font-bold text-gray-900 mb-2">Habilita</h3>
              <div className="space-y-1">
                {materiasQueHabilita.map(m => (
                  <div key={m.id} className="text-sm text-gray-600">
                    → {m.nombre}
                  </div>
                ))}
              </div>
            </div>
          )}
          
          <div className="pt-4 border-t flex gap-3">
            {!isBlocked && (
              <>
                <button
                  onClick={() => {
                    if (isAprobada) desmarcar(materia.id);
                    else marcarAprobada(materia.id);
                  }}
                  className={`flex-1 py-3 rounded-lg font-semibold transition ${
                    isAprobada
                      ? 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                      : 'bg-green-600 text-white hover:bg-green-700'
                  }`}
                >
                  {isAprobada ? 'Desmarcar' : 'Marcar Aprobada'}
                </button>
                
                <button
                  onClick={() => {
                    if (isCursando) desmarcar(materia.id);
                    else marcarCursando(materia.id);
                  }}
                  className={`flex-1 py-3 rounded-lg font-semibold transition ${
                    isCursando
                      ? 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                      : 'bg-yellow-500 text-white hover:bg-yellow-600'
                  }`}
                >
                  {isCursando ? 'Desmarcar' : 'Cursando'}
                </button>
              </>
            )}
            
            {isBlocked && (
              <div className="flex-1 py-3 bg-red-100 text-red-800 rounded-lg text-center font-semibold">
                🔒 Bloqueada - Completar correlativas
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
