
// Importar useState para manejar el estado del componente
import { useState } from 'react';

// FahrenheitConverter: Componente que convierte temperaturas de Fahrenheit a Celsius
export default function FahrenheitConverter() {
  // Estado para almacenar el valor ingresado en el input (Fahrenheit)
  const [fahrenheit, setFahrenheit] = useState('');
  
  // Estado para almacenar el resultado de la conversión (Celsius)
  // IMPORTANTE: Necesitamos un estado propio, no una variable común (let/const)
  // porque React solo vigila cambios en el estado, no en variables regulares
  const [resultado, setResultado] = useState(null);
  
  // Función que realiza la conversión de Fahrenheit a Celsius
  // Fórmula: °C = (°F − 32) × 5/9
  const convertir = () => {
    // Validar que el input no esté vacío
    if (fahrenheit === '') return;
    
    // Calcular la conversión usando la fórmula
    const celsius = (fahrenheit - 32) * 5/9;
    
    // Guardar el resultado en el estado
    setResultado(celsius.toFixed(2));
  };
  
  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-4">
      <h3 className="font-semibold text-slate-800 mb-3">°F → °C</h3>
      
      {/* Input controlado: value vinculado al estado y onChange actualiza el estado */}
      <input
        type="number"
        className="w-full rounded-lg border border-slate-300 px-3 py-2 mb-2"
        placeholder="Ej: 77"
        value={fahrenheit}
        onChange={(e) => setFahrenheit(Number(e.target.value))}
      />
      
      {/* Botón que llama a la función convertir al hacer click (sin paréntesis) */}
      <button
        className="w-full bg-indigo-600 text-white rounded-lg px-4 py-2 font-medium hover:bg-indigo-700"
        onClick={convertir}
      >
        Convertir a °C
      </button>
      
      {/* Mostrar el resultado solo si existe (renderizado condicional) */}
      {resultado !== null && (
        <p className="mt-3 text-lg font-semibold text-indigo-600">{resultado} °C</p>
      )}
    </div>
  );
}