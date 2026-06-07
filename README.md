# **⛅ App del Clima**

---

## **📌 Objetivo**
Aplicación web interactiva que proporciona información del clima de diferentes ciudades argentinas. Permite visualizar temperaturas en tiempo real y convertir entre escalas de temperatura (Celsius ↔ Fahrenheit). Diseñada como herramienta educativa para aprender React y gestión de componentes.

---

## **✨ Funcionalidades**
- [x] Visualización de lista de ciudades con temperaturas actuales.
- [x] Muestra del estado del clima con iconos descriptivos.
- [x] Conversor de temperatura de Celsius a Fahrenheit.
- [x] Conversor de temperatura de Fahrenheit a Celsius.
- [x] Interfaz responsive y adaptable a diferentes pantallas.
- [x] Diseño moderno con Tailwind CSS.

---

## **🛠️ Herramientas y Tecnologías**

### **Frontend**
- **Framework:** React (versión 19.2.6).
- **Lenguaje:** JavaScript (ES6+).
- **Estilos:** Tailwind CSS (versión 4.3.0).
- **Bundler:** Vite (versión 8.0.12).
- **Gestor de paquetes:** pnpm.

### **DevOps y Despliegue**
- **Control de versiones:** Git + GitHub/GitLab.
- **Linter:** ESLint.
- **Herramientas de desarrollo:** PostCSS, Autoprefixer.

---

## **🚀 Paso a Paso para la Creación**

### **Requisitos Previos**
- Node.js (versión 18.0.0 o superior).
- pnpm (o npm/yarn como alternativa).

### **Instalación**

1. **Clonar el repositorio:**
   ```bash
   git clone [URL_del_repositorio]
   cd app-clima
   ```

2. **Instalar dependencias:**
   ```bash
   pnpm install
   ```

3. **Ejecutar servidor de desarrollo:**
   ```bash
   pnpm run dev
   ```
   La aplicación estará disponible en `http://localhost:5173`

4. **Compilar para producción:**
   ```bash
   pnpm run build
   ```

5. **Validar código con ESLint:**
   ```bash
   pnpm run lint
   ```

---

## **📁 Estructura del Proyecto**

```
app-clima/
├── src/
│   ├── App.jsx                    # Componente principal
│   ├── App.css                    # Estilos del componente principal
│   ├── CityList.jsx               # Componente de lista de ciudades
│   ├── CityCard.jsx               # Tarjeta individual de ciudad
│   ├── CelsiusConverter.jsx        # Conversor de Celsius a Fahrenheit
│   ├── FahrenheitConverter.jsx     # Conversor de Fahrenheit a Celsius
│   ├── data.js                    # Datos de ciudades
│   ├── index.css                  # Estilos globales
│   ├── main.jsx                   # Punto de entrada de la aplicación
│   └── assets/                    # Recursos estáticos
├── public/                        # Archivos públicos
├── index.html                     # Archivo HTML principal
├── vite.config.js                 # Configuración de Vite
├── tailwind.config.js             # Configuración de Tailwind CSS
├── postcss.config.js              # Configuración de PostCSS
├── eslint.config.js               # Configuración de ESLint
├── package.json                   # Dependencias y scripts del proyecto
└── README.md                      # Este archivo
```

---

## **🎯 Componentes Principales**

### **App.jsx**
Componente raíz que organiza toda la aplicación. Contiene el layout general, la lista de ciudades y los conversores de temperatura.

### **CityList.jsx**
Renderiza la lista completa de ciudades con sus respectivas condiciones climáticas.

### **CityCard.jsx**
Tarjeta individual que muestra la información de una ciudad (nombre, temperatura, condición, icono).

### **CelsiusConverter.jsx**
Conversor de temperatura que transforma Celsius a Fahrenheit.

### **FahrenheitConverter.jsx**
Conversor de temperatura que transforma Fahrenheit a Celsius.

---

## **📝 Notas y Consideraciones**

- Los datos de ciudades se importan desde `data.js` y son estáticos (simulan datos en tiempo real).
- La aplicación es totalmente responsive gracias a las clases de Tailwind CSS.
- El proyecto sigue las mejores prácticas de React con componentes funcionales y uso de hooks.

---

## **📞 Contacto e Información Adicional**

Para más información o contribuciones, contactar al equipo de desarrollo o crear un issue en el repositorio.
