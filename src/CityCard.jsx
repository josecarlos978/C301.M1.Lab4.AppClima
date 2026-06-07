
// CityCard: Componente que muestra información de una ciudad (temperatura, ícono, condición)
// Recibe props: nombre, temp, condicion, icono
export default function CityCard({ nombre, temp, condicion, icono }) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-4 text-center">
      {/* Mostrar el ícono de la condición climática */}
      <p className="text-4xl mb-2">{icono}</p>
      
      {/* Mostrar nombre de la ciudad */}
      <h3 className="text-lg font-bold text-slate-800">{nombre}</h3>
      
      {/* Mostrar temperatura en Celsius */}
      <p className="text-2xl font-semibold text-indigo-600">{temp}°C</p>
      
      {/* Mostrar descripción de la condición climática */}
      <p className="text-sm text-slate-500">{condicion}</p>
    </div>
  );
}

