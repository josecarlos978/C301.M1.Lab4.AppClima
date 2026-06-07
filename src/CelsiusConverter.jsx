
// Importar useState para manejar el estado del componente
import { useState } from 'react';

// CelsiusConverter: Componente que convierte temperaturas de Celsius a Fahrenheit
export default function CelsiusConverter() {
  // Estado para almacenar el valor ingresado en el input (Celsius)
  // Iniciamos en 0 en lugar de '', así el input siempre tiene un número
  const [celsius, setCelsius] = useState(0);
  
  // Estado para almacenar el resultado de la conversión (Fahrenheit)
  const [resultado, setResultado] = useState(null);
  
  // Función que realiza la conversión de Celsius a Fahrenheit
  // Fórmula: °F = °C × 9/5 + 32
  const convertir = () => {
    // Validar que el valor sea mayor a 0 (número válido)
    if (celsius === 0 && !celsius) return;
    
    // Calcular la conversión usando la fórmula
    const fahrenheit = (celsius * 9/5) + 32;
    
    // Guardar el resultado en el estado
    setResultado(fahrenheit.toFixed(2));
  };
  
  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-4">
      <h3 className="font-semibold text-slate-800 mb-3">°C → °F</h3>
      
      {/* Input controlado: value vinculado al estado y onChange actualiza el estado */}
      <input
        type="number"
        className="w-full rounded-lg border border-slate-300 px-3 py-2 mb-2"
        placeholder="Ej: 25"
        value={celsius || ''}
        onChange={(e) => setCelsius(e.target.value ? Number(e.target.value) : 0)}
      />
      
      {/* Botón que llama a la función convertir al hacer click (sin paréntesis) */}
      <button
        className="w-full bg-indigo-600 text-white rounded-lg px-4 py-2 font-medium hover:bg-indigo-700"
        onClick={convertir}
      >
        Convertir a °F
      </button>
      
      {/* Mostrar el resultado solo si existe (renderizado condicional) */}
      {resultado !== null && (
        <p className="mt-3 text-lg font-semibold text-indigo-600">{resultado} °F</p>
      )}
    </div>
  );
}