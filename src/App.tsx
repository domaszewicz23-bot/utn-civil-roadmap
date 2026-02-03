import React from 'react';
import { RoadmapView } from './components/roadmap/RoadmapView';
import { useProgressStore } from './store/useProgressStore';

function App() {
  const { porcentajeCompletado } = useProgressStore();

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-blue-600 text-white shadow-lg">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-bold">UTN Civil Roadmap</h1>
              <p className="text-sm text-blue-100">Universidad Tecnológica Nacional</p>
            </div>
            <div className="text-right">
              <div className="text-sm text-blue-100">Progreso</div>
              <div className="text-3xl font-bold">{porcentajeCompletado()}%</div>
            </div>
          </div>
        </div>
      </header>

      <main>
        <RoadmapView />
      </main>

      <footer className="bg-gray-800 text-white py-8 mt-12">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <p className="text-gray-400">
            Roadmap interactivo para estudiantes de Ingeniería Civil - UTN
          </p>
          <p className="text-sm text-gray-500 mt-2">
            Leyenda: ✓ Aprobada | ◐ Cursando | 🔒 Bloqueada | ○ Disponible
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
