import { useParams, Link } from "react-router-dom";
import { useState } from "react";
import "./Investigadores.css"; // Usamos el mismo CSS

const investigadores = [
  {
    id: "1",
    nombre: "Karina Cancino Villatoro",
    descripcion: "Profesora Investigadora de Ingeniería de Software...",
    foto: "/imagenes/karina.jpg",
    grupo: "software",
  },
  {
    id: "2",
    nombre: "Alfredo Castillo Solís",
    descripcion: "Miembro del Sistema Estatal de Investigadores...",
    foto: "/imagenes/alfredo.jpeg",
    grupo: "software",
  },
  {
    id: "3",
    nombre: "Arturo Paniagua Balcázar",
    descripcion:
      "Profesor de Tiempo Completo de Ingeniería en Sistemas Automotrices...",
    foto: "/imagenes/paniagua.jpg",
    grupo: "software",
  },
  {
    id: "4",
    nombre: "Marycarmen Utrilla Vázquez",
    descripcion:
      "Profesora-investigadora de tiempo completo en Ingeniería Agroindustrial",
    foto: "/imagenes/maricarmen.png",
    grupo: "ia",
  },
  {
    id: "5",
    nombre: "Edwin Hoil Canul",
    descripcion:
      "Profesor-investigador de tiempo completo en Ingeniería Agroindustrial",
    foto: "/imagenes/edwin.png",
    grupo: "ia",
  },
  {
    id: "6",
    nombre: "José Luis Cabellos Quiroz",
    descripcion: "Profesor tiempo completo y coordinador de posgrado en UPTap",
    foto: "/imagenes/jose.png",
    grupo: "ia",
  },
  {
    id: "7",
    nombre: "Jesús Ramón Cob Cantú",
    descripcion: "Director de Vinculación, difusión y extensión universitaria",
    foto: "/imagenes/jesus.png",
    grupo: "ia",
  },
];

const InvestigadoresPorGrupo = () => {
  const { id } = useParams();
  const [hovered, setHovered] = useState(null);

  // Filtrar investigadores por el grupo
  const investigadoresFiltrados = investigadores
    .filter((p) => p.grupo === id)
    .sort((a, b) => a.nombre.localeCompare(b.nombre));

  return (
    <div className="container mt-4">
      <h2 className="text-center mb-4">Investigadores del Grupo</h2>
      <div className="row">
        {investigadoresFiltrados.length === 0 ? (
          <p className="text-center">No hay investigadores en este grupo.</p>
        ) : (
          investigadoresFiltrados.map((investigador) => (
            <div
              key={investigador.id}
              className="col-md-3 mb-3"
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
          ))
        )}
      </div>
    </div>
  );
};

export default InvestigadoresPorGrupo;
