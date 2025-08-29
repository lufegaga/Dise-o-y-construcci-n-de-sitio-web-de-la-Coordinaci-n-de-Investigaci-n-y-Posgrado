import "./Publicaciones.css";

const publicaciones = [
    {
    id: 1,
    titulo:
      "Modelo de evaluación de objetivos educacionales para la mejora continua de programas educativos de ingeniería",
    anio: 2021,
    autor: "Karina Cancino Villatoro",
  },
  {
    id: 2,
    titulo:
      "Autenticación de usuarios en aplicaciones empresariales mediante Spring Security",
    anio: 2020,
    autor: "Karina Cancino Villatoro",
  },
  {
    id: 3,
    titulo:
      "Modelo de Evaluación de Objetivos Educacionales para la Mejora Continua de Programas Educativos de Ingeniería",
    anio: 2021,
    autor: "Alfredo Castillo Solís",
  },
  {
    id: 4,
    titulo:
      "Informe técnico - Aplicación móvil de mapa turístico para la Secretaría de Economía y Turismo del Municipio de Tapachula",
    anio: 2021,
    autor: "Alfredo Castillo Solís",
  },
  {
    id: 5,
    titulo:
      "Aplicación de la robótica como herramienta didáctica en las disciplinas de programación para el desarrollo de competencias de los alumnos de la Universidad Politécnica de Tapachula",
    anio: 2017,
    autor: "Karina Cancino Villatoro",
  },
  {
    id: 6,
    titulo:
      "Sistema de Gestión de Conocimiento Corporativo mediante Técnicas de Datawarehousing",
    anio: 2017,
    autor: "Karina Cancino Villatoro",
  },
  {
    id: 7,
    titulo:
      "Robótica y electrónica libre como herramientas didácticas en la Universidad Politécnica de Tapachula",
    anio: 2016,
    autor: "Karina Cancino Villatoro",
  },
  {
    id: 8,
    titulo:
      "Desarrollo de un Sistema Web para la aplicació de Censos Empresariales con Geolocalizacion ",
    anio: 2015,
    autor: "Karina Cancino Villatoro",
  },
  {
    id: 9,
    titulo:
      "Informe técnico - Página Web Escalable Con Múltiples Funcionalidades para Nitza Levy Projects & Trade, Nitza Levy Projects & Trade",
    anio: 2021,
    autor: "Alfredo Castillo Solís",
  },
  {
    id: 10,
    titulo:
      "Prototipo - Prototipo de urna electrónica, Instituto de Elecciones y Participación Ciudadana Chiapas",
    anio: 2021,
    autor: "Alfredo Castillo Solís",
  },
  {
    id: 11,
    titulo:
      "Informe técnico - Detección automática de uso de mascarilla facial para el monitoreo de acceso a la UPTapachula, Universidad Politécnica de Tapachula",
    anio: 2020,
    autor: "Alfredo Castillo Solís",
  },
];

const Publicaciones = () => {
  return (
    <div className="container publicaciones-container">
      <div className="row fw-light justify-content-center">
        <div className="col-lg-10">
          {/* Encabezado */}
          <div className="publicaciones-header text-center mb-5">
            <h2 className="display-5 fw-bold text-success">Publicaciones</h2>
            <p className="lead text-muted">Investigaciones y contribuciones académicas de nuestros profesores</p>
          </div>

          {/* Lista de publicaciones */}
          <div className="publicaciones-list">
            {publicaciones.map((pub) => (
              <div key={pub.id} className="publicacion-card">
                <div className="publicacion-content">
                  <h3 className="publicacion-titulo fw-light">{pub.titulo}</h3>
                  <div className="publicacion-meta">
                    <span className="publicacion-autor">
                      <i className="bi bi-person-fill me-2"></i>
                      {pub.autor}
                    </span>
                    <span className="publicacion-anio">
                      <i className="bi bi-calendar me-2"></i>
                      {pub.anio}
                    </span>
                  </div>
                </div>
                {/*<div className="publicacion-acciones">
                  <button className="btn btn-outline-success btn-sm">
                    <i className="bi bi-eye-fill me-1"></i> Ver Detalles
                  </button>
                </div>*/}
              </div>
            ))}
          </div>

          {/* Pie de página */}
          <div className="publicaciones-footer text-center mt-5">
            <p className="text-muted">
              Mostrando {publicaciones.length} publicaciones académicas
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Publicaciones;
