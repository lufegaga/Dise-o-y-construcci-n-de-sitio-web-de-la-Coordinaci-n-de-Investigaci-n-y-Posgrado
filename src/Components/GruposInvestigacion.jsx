import { Link } from "react-router-dom";
import "./GruposInvestigacion.css";

const grupos = [
  {
    id: "software",
    nombre: "Ingeniería Aplicada a las Organizaciones",
    imagen: "/imagenes/grupo1.jpg",
  },
  {
    id: "ia",
    nombre: "Inteligencia Artificial",
    imagen: "/imagenes/grupo1.jpg",
  },
  {
    id: "moviles",
    nombre: "Aplicaciones Móviles",
    imagen: "/imagenes/grupo1.jpg",
  },
];

const GruposInvestigacion = () => {
  return (
    <div className="container mt-4 grupos-investigacion-container">
      <div className="grupos-header">
        <h2 className="text-center display-5 fw-bold text-success mb-5">
          Grupos de Investigación
        </h2>
      </div>

      <div className="row">
        {grupos.map((grupo) => (
          <div key={grupo.id} className="col-lg-4 col-md-6 mb-4">
            <div className="grupo-card">
              {/* Imagen de fondo */}
              <div
                className="grupo-imagen"
                style={{ backgroundImage: `url(${grupo.imagen})` }}
              ></div>

              {/* Capa de degradado*/}
              <div className="grupo-degradado"></div>

              {/* Contenido */}
              <div className="grupo-contenido">
                <h3 className="grupo-titulo">{grupo.nombre}</h3>

                {/* Botón (solo visible en hover) */}
                <Link
                  to={`/grupos-investigacion/${grupo.id}`}
                  className="grupo-boton btn btn-outline-light"
                >
                  Ver Detalles
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default GruposInvestigacion;

/*import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./GruposInvestigacion.css";

const GruposInvestigacion = () => {
  const [grupos, setGrupos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Aquí deberás apuntar a tu API de Django REST
    fetch("http://localhost:8000/api/grupos-investigacion/")
      .then((response) => response.json())
      .then((data) => {
        setGrupos(data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error al cargar grupos:", error);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="container mt-4 text-center">
        <h2 className="text-success">Cargando grupos...</h2>
      </div>
    );
  }

  return (
    <div className="container mt-4 grupos-investigacion-container">
      <div className="grupos-header">
        <h2 className="text-center display-5 fw-bold text-success mb-5">
          Grupos de Investigación
        </h2>
      </div>

      <div className="row">
        {grupos.map((grupo) => (
          <div key={grupo.id} className="col-lg-4 col-md-6 mb-4">
            <div className="grupo-card">
              {/* Imagen de fondo }
              <div
                className="grupo-imagen"
                style={{ backgroundImage: `url(${grupo.imagen})` }}
              ></div>

              {/* Capa de degradado }
              <div className="grupo-degradado"></div>

              {/* Contenido }
              <div className="grupo-contenido">
                <h3 className="grupo-titulo">{grupo.nombre}</h3>

                {/* Botón (solo visible en hover) }
                <Link
                  to={`/grupos-investigacion/${grupo.id}`}
                  className="grupo-boton btn btn-outline-light"
                >
                  Ver Detalles
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default GruposInvestigacion;*/
