
// Importar el array de ciudades desde data.js
import ciudades from './data';
// Importar el componente CityCard para mostrar cada ciudad
import CityCard from './CityCard';

// CityList: Componente que renderiza una lista de todas las ciudades usando .map()
export default function CityList() {
  return (
    <div>
      <h2 className="text-xl font-bold text-slate-800 mb-4">🌍 Ciudades</h2>
      <div className="grid grid-cols-3 gap-4">
        {/* Mapear el array de ciudades y crear una CityCard por cada una */}
        {/* key={c.id} es importante: React lo usa para identificar elementos únicos en listas */}
        {ciudades.map((c) => (
          <CityCard
            key={c.id}
            nombre={c.nombre}
            temp={c.temp}
            condicion={c.condicion}
            icono={c.icono}
          />
        ))}
      </div>
    </div>
  );
}