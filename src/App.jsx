// Importar los componentes necesarios
import CityList from './CityList';
import CelsiusConverter from './CelsiusConverter';
import FahrenheitConverter from './FahrenheitConverter';
import './App.css';

// App: Componente principal de la aplicación
// Contiene el layout general, lista de ciudades y conversores de temperatura
export default function App() {
  return (
    <div className="min-h-screen bg-slate-50 p-6">
      {/* Título principal de la aplicación */}
      <h1 className="text-3xl font-bold text-center text-slate-800 mb-8">
        ⛅ App del Clima
      </h1>

      <div className="max-w-4xl mx-auto">
        {/* Componente que renderiza la lista de ciudades con sus temperaturas */}
        <CityList />

        {/* Sección del conversor de temperaturas */}
        <h2 className="text-xl font-bold text-slate-800 mb-4 mt-8">🔄 Conversor de Temperatura</h2>
        
        {/* Grid de 2 columnas con los dos conversores lado a lado */}
        <div className="grid grid-cols-2 gap-4">
          {/* Conversor de Celsius a Fahrenheit */}
          <CelsiusConverter />
          
          {/* Conversor de Fahrenheit a Celsius */}
          <FahrenheitConverter />
        </div>
      </div>
    </div>
  );
}