import { Link } from "react-router-dom";
import { useState } from "react";
import "./Investigadores.css";

const investigadores = [
  {
    id: "1",
    nombre: "Karina Cancino Villatoro",
    descripcion: "Profesora Investigadora de Ingeniería de Software...",
    foto: "/imagenes/karina.jpg",
  },
  {
    id: "2",
    nombre: "Alfredo Castillo Solís",
    descripcion: "Miembro del Sistema Estatal de Investigadores...",
    foto: "/imagenes/alfredo.jpeg",
  },
  {
    id: "3",
    nombre: "Arturo Paniagua Balcázar",
    descripcion:
      "Profesor de Tiempo Completo de Ingeniería en Sistemas Automotrices...",
    foto: "/imagenes/paniagua.jpg",
  },
  {
    id: "4",
    nombre: "Marycarmen Utrilla Vázquez",
    descripcion:
      "Profesora-investigadora de tiempo completo en Ingeniería Agroindustrial",
    foto: "/imagenes/maricarmen.png",
  },
  {
    id: "5",
    nombre: "Edwin Hoil Canul",
    descripcion:
      "Profesora-investigadora de tiempo completo en Ingeniería Agroindustrial",
    foto: "/imagenes/edwin.png",
  },
  {
    id: "6",
    nombre: "José Luis Cabellos Quiroz",
    descripcion: "Profesor tiempo completo y coordinador de posgrado en UPTap",
    foto: "/imagenes/jose.png",
  },
  {
    id: "7",
    nombre: "Jesús Ramón Cob Cantú",
    descripcion: "Director de Vinculación, difusión y extensión universitaria",
    foto: "/imagenes/jesus.png",
  },
];

const Investigadores = () => {
  const [hovered, setHovered] = useState(null);

  const investigadoresOrdenados = investigadores.sort((a, b) =>
    a.nombre.localeCompare(b.nombre)
  );

  return (
    <div className="container investigador-detalle mt-4">
      <div className="investigadores-header text-center mb-5">
            <h2 className="display-5 fw-bold text-success">Directorio de Investigación</h2>
          </div>
      <div className="row">
        {investigadoresOrdenados.map((investigador) => (
          <div
            key={investigador.id}
            className="col-lg-3 col-md-4 col-sm-6 mb-4"
            onMouseEnter={() => setHovered(investigador.id)}
            onMouseLeave={() => setHovered(null)}
          >
            <div className="card investigador-card">
              {/* Contenido principal (foto y nombre) */}
              <div
                className={`card-body ${
                  hovered === investigador.id ? "hidden" : ""
                }`}
              >
                <img
                  src={investigador.foto}
                  alt={investigador.nombre}
                  className="investigador-foto"
                />
                <h5 className="card-title">{investigador.nombre}</h5>
              </div>

              {/* Contenido hover (descripción y botón) */}
              <div
                className={`card-body investigador-hover ${
                  hovered === investigador.id ? "visible" : "hidden"
                }`}
              >
                <p className="descripcion">{investigador.descripcion}</p>
                <Link
                  to={`/investigadores/${investigador.id}`}
                  className="btn btn-success"
                >
                  Ver más
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Investigadores;