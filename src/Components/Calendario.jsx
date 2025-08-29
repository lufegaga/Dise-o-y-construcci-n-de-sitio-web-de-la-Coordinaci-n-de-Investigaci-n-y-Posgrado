import React from "react";

import "./Calendario.css";

const Calendario = () => {
  // Ruta de la imagen (ajusta según tu estructura de archivos)
  const imagenCalendario = "./imagenes/calendario-escolar.jpg"; 

  return (
    <div className="container calendario-container">
      {/* Título opcional */}
      <div className="calendario-header">
        <h1 className="text-center mb-4 text-success">Calendario Escolar</h1>
      </div>

      {/* Contenedor de la imagen */}
      <div className="calendario-imagen-container">
        <img 
          src={imagenCalendario} 
          alt="Calendario Escolar" 
          className="img-fluid calendario-imagen"
          onError={(e) => {
            e.target.src = "./imagenes/calendario.jpg"; // Imagen de respaldo
          }}
        />
      </div>
    </div>
  );
};

export default Calendario;