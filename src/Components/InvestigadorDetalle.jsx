import { useParams } from "react-router-dom";
import "./InvestigadorDetalle.css";

const investigadores = [
  {
    id: "1",
    nombre: "Dr. Karina Cancino Villatoro",
    especialidad: "Software",
    ubicacion: "Chiapas",
    email: "karina.cancino@uptapachula.edu.mx",
    descripcion:
      "Profesora Investigadora de Tiempo Completo de la Ingeniería de Software. Integrante de la Red Temática Mexicana de Ingenieria de Software (REDMIS). Investigador Nivel I Candidato a doctor del Sistema Estatal de Investigadores del Estado de Chiapas. Reconocimiento a profesor con perfil deseable de PRODEP de la Subsecretaria de Educación Superior. Integrante del Cuerpo Académico Ingeniería Aplicada a las Organizaciones (CAIAO).",
    grupoInvestigacion: "Ingeniería Aplicada a las Organizaciones",
    sede: "CHIAPAS",
    distincion: [
      "Evaluadora de Premio Nacional de Ciencias 2018 Campo II. Tecnología, Innovación y Diseño.",
      "Evaluadora de proyectos del Programa de Fortalecimiento a la Calidad Educativa(PFCE) 2018-2019 ",
      "Reconocimiento al Mérito Estatal de Investigacion 2013, Alta productividad cientifica y tecnologica. Consejo Estatal de Ciencia y Tecnologia del Estado de Chiapas (COCYTECH) ",
      "Premio Nacional al Mérito Profesional 2012 Rama Afín Administrativa. Sindicato Nacional de los Trabajadores de la Secretaria de Salud. Secretaria de Salud ",
    ],
  },
  {
    id: "2",
    nombre: "Dr. Alfredo Castillo Solís",
    especialidad: "Software",
    ubicacion: "Chiapas",
    email: "alfredo.castillo@uptapachula.edu.mx",
    descripcion:
      "Miembro del Sistema Estatal de Investigadores – ICTIECH 2021-2023. Investigador Nivel I con Candidatura a Doctor. Perfil Deseable PRODEP 2021-2024. Miembro del Cuerpo Académico PRODEP Ingeniería Aplicada a las Organizaciones desde 2013. Integrante de la Red Temática Mexicana de Ingeniería de Software (REDMIS)",
    grupoInvestigacion: "Ingeniería Aplicada a las Organizaciones",
    sede: "CHIAPAS",
    distincion: [
      "Primer Lugar con el equipo de Robótica de la UPTapachula, en la Categoría Sportmanship Award en el Campeonato Mundial de Robótica VEX 2019, en Louisville, Kentucky, Estados Unidos. COACH del equipo.",
      "Tercer Lugar con el equipo de Robótica de la UPTapachula, en el Campeonato Mundial de Robótica VEX 2014, en Anaheim, California, Estados Unidos. COACH del equipo.",
      "Tercer Lugar con el equipo de Robótica de la UPTapachula, en los Juegos Internacionales de Verano VEX Robotics 2014, en Honolulu, Hawaii, Estados Unidos. COACH del equipo.",
    ],
  },
  {
    id: "3",
    nombre: "Arturo Paniagua Balcázar",
    especialidad: "Software",
    ubicacion: "Chiapas",
    email: "arturo.paniagua@uptapachula.edu.mx",
    descripcion:
      "Profesor de Tiempo Completo de la Ingeniería en Sistemas Automotrices. Miembro de la Confederación Nacional de Talleres de servicio Automotriz y Similares A.C. Tutor de estudiantes de la ingeniería en Sistemas Automotrices. ",
    grupoInvestigacion: "Ingeniería Aplicada a las Organizaciones",
    sede: "CHIAPAS",
    distincion: [],
  },
  {
    id: "4",
    nombre: "Marycarmen Utrilla Vázquez",
    especialidad: "Software",
    ubicacion: "Chiapas",
    email: "marycarmen.utrilla@uptapachula.edu.mx",
    descripcion: [
      "Profesora-investigadora de tiempo completo en Ingeniería Agroindustrial",
      "Miembro del Sistema Nacional de Investigadores Nivel Candidato.",
      "Miembro del Sistema Estatal de Investigadores Nivel Honorífico.",
      "Profesor con Reconocimiento de Perfil Deseable para profesores de tiempo completo. Subsecretaria de Educación Superior.",
      "Integrante de la Red de Cacao y Zapotaceas en el Subcomité de Recursos Genéticos Agrícola de las Redes de Recursos Genéticos para la Alimentación y la Agricultura.",
      "Cuarta vocal del H. Comité Técnico del Distintivo de Calidad Tapachula.",
      "Integrante del Cuerpo Académico en formación Tecnología Agroalimentaria y Calidad Ambiental en la Universidad Politécnica de Tapachula (2019 a la fecha). Línea de generación o aplicación innovadora del conocimiento (LGAC): Tecnología y sustentabilidad agroalimentaria.",
      "Tutor de estudiantes de Ingeniería",
    ],
    grupoInvestigacion: "Ingeniería Aplicada a las Organizaciones",
    sede: "CHIAPAS",
    distincion: [
      "Acreditación del Programa Educativo Ingeniería en Sistemas Automotrices por parte del Consejo de Acreditación de la Enseñanza de la Ingeniería, A.C  ",
    ],
  },
  {
    id: "5",
    nombre: "Arturo Paniagua Balcázar",
    especialidad: "Software",
    ubicacion: "Chiapas",
    email: "arturo.paniagua@uptapachula.edu.mx",
    descripcion:
      "Profesor de Tiempo Completo de la Ingeniería en Sistemas Automotrices. Miembro de la Confederación Nacional de Talleres de servicio Automotriz y Similares A.C. Tutor de estudiantes de la ingeniería en Sistemas Automotrices. ",
    grupoInvestigacion: "Ingeniería Aplicada a las Organizaciones",
    sede: "CHIAPAS",
    distincion: [
      "Acreditación del Programa Educativo Ingeniería en Sistemas Automotrices por parte del Consejo de Acreditación de la Enseñanza de la Ingeniería, A.C  ",
    ],
  },
];

const publicaciones = [
  {
    idInvestigador: "1",
    items: [
      "Modelo de evaluación de objetivos educacionales para la mejora continua de programas educativos de ingeniería 2021",
      "Autenticación de usuarios en aplicaciones empresariales mediante Spring Security 2020",
      "Aplicación de la robótica como herramienta didáctica en las disciplinas de programación para el desarrollo de competencias de los alumnos de la Universidad Politécnica de Tapachula 2017",
      "Sistema de Gestión de Conocimiento Corporativo mediante Técnicas de Datawarehousing 2017",
      "Robótica y electrónica libre como herramientas didácticas en la Universidad Politécnica de Tapachula 2016",
    ],
  },
  {
    idInvestigador: "2",
    items: [
      "Modelo de Evaluación de Objetivos Educacionales para la Mejora Continua de Programas Educativos de Ingeniería - 2021",
      "Informe técnico - Aplicación móvil de mapa turístico para la Secretaría de Economía y Turismo del Municipio de Tapachula - 2021",
      "Informe técnico - Página Web Escalable Con Múltiples Funcionalidades para Nitza Levy Projects & Trade - 2021",
      "Prototipo - Prototipo de urna electrónica, Instituto de Elecciones y Participación Ciudadana Chiapas - 2021",
      "Informe técnico - Detección automática de uso de mascarilla facial para el monitoreo de acceso a la UPTapachula - 2020",
    ],
  },
  {
    idInvestigador: "3",
    items: [
      "Adquisición de datos para el diagnóstico de fallas en equipos de aire acondicionado tipo mini Split, mediante una tarjeta electrónica arduino. ISSN 1946 – 5351, Vol. 11, No 6. Libro Online con ISBN 978-1-939982-45-2 ",
      "Automatización del Proceso de inoculación del hongo Beauvería bassiana en la mosca Ceratitis capitata, en el centro de empaque de la mosca del mediterráneo.  ISSN 1946-5351, Vol. 11, No 5. Libro Online con ISBN 978-1-939982-51-3 ",
    ],
  },
  {
    idInvestigador: "4",
    items: [
      "Thermal properties and volatile compounds profile of commercial dark chocolates from the different genotype of cocoa beans (Theobroma cacao L.) of Central and South America.",
      "Analysis of volatile compounds of five varieties of Maya cocoa during fermentation and drying processes by Venn diagram and PCA. Identificación de microorganismos presentes en la fermentación de cacao criollo y trinitario de Chiapas, México” en la modalidad cartel dentro del XI Simposio Internacional de Recursos Genéticos para las Américas y el Caribe (XI SIRGEAC) con sede en Guadalajara, Jalisco, México. Memoria en extenso.",
    ],
  },
];

const InvestigadorDetalle = () => {
  const { id } = useParams();
  const investigador = investigadores.find((p) => p.id === id);

  if (!investigador) {
    return (
      <div className="container mt-5 text-center">
        <h2 className="text-danger">Investigador no encontrado</h2>
      </div>
    );
  }

  const publicacionesInvestigador = publicaciones.find(
    (p) => p.idInvestigador.toString() === id.toString(),
  );

  return (
    <div className="container mt-4 investigador-detalle">
      {/* Tarjeta principal */}
      <div className="card shadow-lg mb-5">
        <div className="row g-0">
          {/* Columna izquierda - Información básica */}
          <div className="col-lg-4 bg-light p-4">
            <div className="text-center mb-4">
              <div className="investigador-avatar">
                {investigador.nombre.charAt(0)}
              </div>
              <h2 className="mt-3 mb-1">{investigador.nombre}</h2>
              <p className="text-success fw-bold">
                {investigador.especialidad}
              </p>
              <p className="text-muted">
                <i className="bi bi-geo-alt-fill me-2"></i>
                {investigador.ubicacion}
              </p>
            </div>

            <div className="investigador-info">
              <h5 className="section-title">
                <i className="bi bi-envelope me-2"></i>Contacto
              </h5>
              <p className="mb-4">
                <a
                  href={`mailto:${investigador.email}`}
                  className="text-decoration-none"
                >
                  {investigador.email}
                </a>
              </p>

              <h5 className="section-title">
                <i className="bi bi-people-fill me-2"></i>Grupo de Investigación
              </h5>
              <p className="mb-4">{investigador.grupoInvestigacion}</p>

              <h5 className="section-title">
                <i className="bi bi-building me-2"></i>Sede
              </h5>
              <p>{investigador.sede}</p>
            </div>
          </div>

          {/* Columna derecha - Detalles */}
          <div className="col-lg-8 p-4">
            <div className="investigador-content">
              <h3 className="mb-4 text-success">Perfil Profesional</h3>
              <div className="descripcion-box fw-light">
                {Array.isArray(investigador.descripcion) ? (
                  <ul className="profile-list ">
                    {investigador.descripcion.map((item, index) => (
                      <li key={index}>{item}</li>
                    ))}
                  </ul>
                ) : (
                  <p>{investigador.descripcion}</p>
                )}
              </div>

              <h3 className="mt-5 mb-4 text-success">Distinciones y Premios</h3>
              {investigador ? (
                <ul className="distinciones-list fw-light">
                  {investigador.distincion.map((distincion, index) => (
                    <li key={index}>
                      <i className="bi bi-award-fill text-warning me-2"></i>
                      {distincion}
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="alert alert-info">
                  No hay premios y/o distinciones registradas para este
                  investigador.
                </div>
              )}

              <h3 className="mt-5 mb-4 text-success">Publicaciones</h3>
              {publicacionesInvestigador ? (
                <div className="publicaciones-box fw-light">
                  {publicacionesInvestigador.items.map((pub, index) => (
                    <div key={index} className="publicacion-item">
                      <i className="bi bi-file-earmark-text me-2"></i>
                      {pub}
                    </div>
                  ))}
                </div>
              ) : (
                <div className="alert alert-info">
                  No hay publicaciones registradas para este investigador.
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InvestigadorDetalle;
