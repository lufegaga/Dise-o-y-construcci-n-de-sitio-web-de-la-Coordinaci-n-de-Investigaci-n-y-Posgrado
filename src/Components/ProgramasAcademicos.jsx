import React from "react";
import { Link } from "react-router-dom";
import "./ProgramasAcademicos.css";

const ProgramasAcademicos = () => {
  
  const programas = [
    {
      id: "maestria-ingenieria",
      nombre: "Maestría en Ingeniería Aplicada",
      duracion: "2 años (6 cuatrimestres)",
      modalidad: "Presencial",
      perfil: "Formar especialistas en desarrollo de soluciones tecnológicas para organizaciones.",
      imagen: "/imagenes/programa.jpg"
    },
  ];

  return (
    <div className="container fw-light programas-container mt-4">
      {/* Encabezado */}
      <div className="text-center mb-5">
        <h1 className="display-5 fw-bold text-success">
          <i className="bi bi-book me-2"></i>
          Programas Académicos
        </h1>
      </div>

      {/* Listado de programas */}
      <div className="row">
        {programas.map((programa) => (
          <div key={programa.id} className="col-lg-4 col-md-6 mb-4">
            <div className="card programa-card h-100 border-success shadow-sm">
              {/* Imagen del programa */}
              <div className="programa-imagen-container">
                <img 
                  src={programa.imagen} 
                  alt={programa.nombre}
                  className="programa-imagen"
                  onError={(e) => {
                    e.target.src = "/imagenes/placeholder-programa.jpg";
                  }}
                />
              </div>

              {/* Contenido de la tarjeta */}
              <div className="card-body">
                <h3 className="card-title text-success">{programa.nombre}</h3>
                <ul className="list-group list-group-flush mb-3">
                  <li className="list-group-item">
                    <i className="bi bi-clock-fill text-success me-2"></i>
                    <strong>Duración:</strong> {programa.duracion}
                  </li>
                  <li className="list-group-item">
                    <i className="bi bi-laptop text-success me-2"></i>
                    <strong>Modalidad:</strong> {programa.modalidad}
                  </li>
                </ul>
                <p className="card-text">{programa.perfil}</p>
              </div>

              {/* Pie de tarjeta con botón */}
              <div className="card-footer bg-transparent border-success">
                <Link 
                  to={`/maestria-ingenieria`}
                  className="btn btn-success w-100"
                >
                  Ver Plan de Estudios
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProgramasAcademicos;