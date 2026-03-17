import { useState } from "react";
import { Link } from "react-router-dom";
import "./Ingenieria.css";

export default function MaestriaIngenieria() {
  const [activeTab, setActiveTab] = useState("perfil");

  return (
    <div className="container mt-4">
      <div className="row">
        {/* Columna izquierda - Contenido principal */}
        <div className="col-lg-8 mb-4">
          <div className="shadow-lg p-3 mb-5 bg-body-tertiary rounded">
            <div className="card-body">
              <h1 className="card-title fs-4 text-dark text-uppercase mb-4">
                Maestría en ingeniería
              </h1>

              {/* Pestañas PERFIL y MAPA CURRICULAR */}
              <div className="tab-buttons">
                <button
                  className={`tab-button ${
                    activeTab === "perfil" ? "active" : ""
                  }`}
                  onClick={() => setActiveTab("perfil")}
                >
                  PERFIL
                </button>
                <button
                  className={`tab-button ${
                    activeTab === "mapa" ? "active" : ""
                  }`}
                  onClick={() => setActiveTab("mapa")}
                >
                  MAPA CURRICULAR
                </button>
              </div>

              {/* Contenido con transición */}
              <div className="tab-content">
                {/* Contenido de PERFIL */}
                <div
                  className={`tab-panel ${
                    activeTab === "perfil" ? "active" : ""
                  }`}
                >
                  <div className="profile-section">
                    <h2 className="h5 text-success fw-light mb-3">
                      Objetivo General
                    </h2>
                    <p className="card-text fw-light mb-4">
                      Formar Maestros especialistas competentes con capacidades
                      para diseñar, implantar, evaluar y mantener sistemas que
                      realicen actividades donde el hombre corre un riesgo al
                      ejecutar su trabajo, así como para evaluar proyectos en el
                      ámbito de su competencia.
                    </p>
                  </div>

                  <div className="profile-section mb-5">
                    <h2 className="h5 text-success fw-light mb-3">
                      Perfil de Ingreso
                    </h2>
                    <p className="card-text fw-light mb-3">
                      Para el ingreso a la Maestría en Ingeniería con
                      especialidad en: Automatización y Control, Optimización o
                      Ingeniería de Software, los alumnos deberán cumplir los
                      siguientes requisitos:
                    </p>
                    <ul className="list-unstyled fw-light ps-4">
                      <li className="mb-4">
                        <strong>PI1.-</strong> Tener acta de examen profesional
                        de Licenciatura o Ingeniería en Electrónica,
                        Electricidad, Sistemas computacionales, Manufactura o
                        áreas afines.
                      </li>
                      <li className="mb-4">
                        <strong>PI2.-</strong> Tener momento mínimo de ocho (en
                        caso contrario la Comisión analizará el caso).
                      </li>
                      <li className="mb-4">
                        <strong>PI3.-</strong> Lectura y comprensión del idioma
                        Inglés, para demostrarlo, debe acreditar un examen de
                        comprensión de inglés técnico.
                      </li>
                      <li className="mb-4">
                        <strong>PI4.-</strong> Acreditar un examen general de
                        matemáticas, electrónica y computación.
                      </li>
                      <li className="mb-4">
                        <strong>PI5.-</strong> Conocimientos en aspectos básicos
                        de resolución de problemas y programación.
                      </li>
                      <li className="mb-4">
                        <strong>PI6.-</strong> Tener capacidades como, trabajo
                        en equipos multidisciplinarios, liderazgo, asertividad,
                        capacidad de análisis y síntesis, congruencia entre el
                        ser y deber ser.
                      </li>
                      <li className="mb-4">
                        <strong>PI7.-</strong> Ser una persona confiable, ética,
                        tolerante y discreta.
                      </li>
                      <li className="mb-4">
                        <strong>PI8.-</strong> Demostrar los atributos de
                        iniciativa, creatividad y disciplina.
                      </li>
                      <li className="mb-4">
                        <strong>PI9.-</strong> Además entrevistarse con la
                        Comisión de Maestría en Ingeniería de la UPT.
                      </li>
                    </ul>
                  </div>

                  <div className="profile-section">
                    <h2 className="h5 text-success mb-3">Perfil de Egreso</h2>
                    <p className="card-text fw-light mb-3">
                      El Maestro en Ingeniería es un profesional que desempeña
                      sus funciones con apego a las normas de calidad requeridas
                      y los valores sociales:
                    </p>
                    <ul className="list-unstyled fw-light ps-4">
                      <li className="mb-4">
                        <strong>PE1.-</strong> Con capacidad para desarrollar
                        proyectos de investigación científica.
                      </li>
                      <li className="mb-4">
                        <strong>PE2.-</strong> Integrar tecnologías para la
                        generación de productos y servicios innovadores.
                      </li>
                      <li className="mb-4">
                        <strong>PE3.-</strong> Articular estrategias que
                        optimicen el uso de los recursos disponibles.
                      </li>
                      <li className="mb-4">
                        <strong>PE4.-</strong> Comunicar sus resultados de
                        investigación en artículos científicos.
                      </li>
                      <li className="mb-4">
                        <strong>PE5.-</strong> Generar conocimiento a través de
                        la investigación científica.
                      </li>
                    </ul>
                  </div>
                </div>

                {/* Contenido de MAPA CURRICULAR */}
                <div
                  className={`tab-panel ${
                    activeTab === "mapa" ? "active" : ""
                  }`}
                >
                  <h2 className="h5 text-success mb-4">Plan de Estudios</h2>
                  <div className="accordion" id="mapaAcordion">
                    {/* Cuatrimestre 1 */}
                    <div className="accordion-item mb-3">
                      <h3 className="accordion-header">
                        <button
                          className="accordion-button bg-light text-success"
                          type="button"
                          data-bs-toggle="collapse"
                          data-bs-target="#cuatrimestre1"
                        >
                          Primer Cuatrimestre
                        </button>
                      </h3>
                      <div
                        id="cuatrimestre1"
                        className="accordion-collapse collapse show"
                        data-bs-parent="#mapaAcordion"
                      >
                        <div className="accordion-body">
                          <ul className="list-group list-group-flush">
                            <li className="list-group-item">
                              Lógica Matemática
                            </li>
                            <li className="list-group-item">
                              Temas Selectos de Física
                            </li>
                            <li className="list-group-item">
                              Planeación de Proyectos
                            </li>
                            <li className="list-group-item">
                              Automatización de Proyectos de Manufactura
                            </li>
                          </ul>
                        </div>
                      </div>
                    </div>

                    {/* Cuatrimestre 2 */}
                    <div className="accordion-item mb-3">
                      <h3 className="accordion-header">
                        <button
                          className="accordion-button collapsed bg-light text-success"
                          type="button"
                          data-bs-toggle="collapse"
                          data-bs-target="#cuatrimestre2"
                        >
                          Segundo Cuatrimestre
                        </button>
                      </h3>
                      <div
                        id="cuatrimestre2"
                        className="accordion-collapse collapse"
                        data-bs-parent="#mapaAcordion"
                      >
                        <div className="accordion-body">
                          <ul className="list-group list-group-flush">
                            <li className="list-group-item">
                              Programación Orientada a Objetos
                            </li>
                            <li className="list-group-item">
                              Métodos Matemáticos
                            </li>
                            <li className="list-group-item">
                              Estructura de Sistemas Automatizados
                            </li>
                            <li className="list-group-item">
                              Control Avanzado e Introducción de Procesos
                            </li>
                          </ul>
                        </div>
                      </div>
                    </div>

                    {/* Cuatrimestre 3 */}
                    <div className="accordion-item mb-3">
                      <h3 className="accordion-header">
                        <button
                          className="accordion-button collapsed bg-light text-success"
                          type="button"
                          data-bs-toggle="collapse"
                          data-bs-target="#cuatrimestre3"
                        >
                          Tercer Cuatrimestre
                        </button>
                      </h3>
                      <div
                        id="cuatrimestre3"
                        className="accordion-collapse collapse"
                        data-bs-parent="#mapaAcordion"
                      >
                        <div className="accordion-body">
                          <ul className="list-group list-group-flush">
                            <li className="list-group-item">
                              Análisis Numérico
                            </li>
                            <li className="list-group-item">
                              Control de Sistemas en Tiempo Real
                            </li>
                            <li className="list-group-item">
                              Control No Lineal
                            </li>
                            <li className="list-group-item">
                              Transductores y Actuadores
                            </li>
                          </ul>
                        </div>
                      </div>
                    </div>

                    {/* Cuatrimestre 4 */}
                    <div className="accordion-item mb-3">
                      <h3 className="accordion-header">
                        <button
                          className="accordion-button collapsed bg-light text-success"
                          type="button"
                          data-bs-toggle="collapse"
                          data-bs-target="#cuatrimestre4"
                        >
                          Cuarto Cuatrimestre
                        </button>
                      </h3>
                      <div
                        id="cuatrimestre4"
                        className="accordion-collapse collapse"
                        data-bs-parent="#mapaAcordion"
                      >
                        <div className="accordion-body">
                          <ul className="list-group list-group-flush">
                            <li className="list-group-item">
                              Seminario de Tesis I
                            </li>
                          </ul>
                        </div>
                      </div>
                    </div>

                    {/* Cuatrimestre 5 */}
                    <div className="accordion-item mb-3">
                      <h3 className="accordion-header">
                        <button
                          className="accordion-button collapsed bg-light text-success"
                          type="button"
                          data-bs-toggle="collapse"
                          data-bs-target="#cuatrimestre5"
                        >
                          Quinto Cuatrimestre
                        </button>
                      </h3>
                      <div
                        id="cuatrimestre5"
                        className="accordion-collapse collapse"
                        data-bs-parent="#mapaAcordion"
                      >
                        <div className="accordion-body">
                          <ul className="list-group list-group-flush">
                            <li className="list-group-item">
                              Seminario de Tesis II
                            </li>
                          </ul>
                        </div>
                      </div>
                    </div>

                    {/* Cuatrimestre 6 */}
                    <div className="accordion-item mb-3">
                      <h3 className="accordion-header">
                        <button
                          className="accordion-button collapsed bg-light text-success"
                          type="button"
                          data-bs-toggle="collapse"
                          data-bs-target="#cuatrimestre6"
                        >
                          Sexto Cuatrimestre
                        </button>
                      </h3>
                      <div
                        id="cuatrimestre6"
                        className="accordion-collapse collapse"
                        data-bs-parent="#mapaAcordion"
                      >
                        <div className="accordion-body">
                          <ul className="list-group list-group-flush">
                            <li className="list-group-item">
                              Seminario de Tesis III
                            </li>
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Columna derecha - Planta docente (se mantiene igual) */}
        <div className="col-lg-4">
          <div className="shadow-lg p-3 mb-5 bg-body-tertiary rounded">
            <div className="card-body">
              <h2 className="card-title fs-4 text-dark text-uppercase mb-4">
                Planta Docente
              </h2>

              <div className="docente-list">
                <div className="docente-item d-flex align-items-start mb-4">
                  <img
                    src="/imagenes/karina.jpg"
                    alt="Karina Cancino Villatoro"
                    className="docente-img rounded-circle border border-success me-3"
                  />
                  <div>
                    <h3 className="h6 mb-1">Karina Cancino Villatoro</h3>
                    <p className="text-muted fw-light small mb-1">
                      Profesora de Tiempo Completo/Coordinadora de Ingeniería de
                      Softawre Ingeniería de Tecnologías de las Información e
                      Innovación Digital
                    </p>
                    <Link to="/cv-karina" className="text-primary small">
                      Ver currículum
                    </Link>
                  </div>
                </div>

                <div className="docente-item d-flex align-items-start mb-4">
                  <img
                    src="/imagenes/edwin.png"
                    alt="Edwin Hoil Canul"
                    className="docente-img rounded-circle border border-success me-3"
                  />
                  <div>
                    <h3 className="h6 mb-1">Edwin Hoil Canul</h3>
                    <p className="text-muted small fw-light mb-1">
                      Profesor de Tiempo Completo/Director de Ingeniería en
                      Nanotecnología
                    </p>
                    <Link to="/cv-edwin" className="text-primary small">
                      Ver currículum
                    </Link>
                  </div>
                </div>

                <div className="docente-item d-flex align-items-start mb-4">
                  <img
                    src="/imagenes/jesus.png"
                    alt="Jesús Ramón Cob Cantú"
                    className="docente-img rounded-circle border border-success me-3"
                  />
                  <div>
                    <h3 className="h6 mb-1">Jesús Ramón Cob Cantú</h3>
                    <p className="text-muted small fw-light mb-1">
                      Profesor de Tiempo Completo
                    </p>
                    <Link to="/cv-jesus" className="text-primary small">
                      Ver currículum
                    </Link>
                  </div>
                </div>

                <div className="docente-item d-flex align-items-start mb-4">
                  <img
                    src="/imagenes/jose.png"
                    alt="José Luis Cabellos Quiroz"
                    className="docente-img rounded-circle border border-success me-3"
                  />
                  <div>
                    <h3 className="h6 mb-1">José Luis Cabellos Quiroz</h3>
                    <p className="text-muted small fw-light mb-1">
                      Profesor de Tiempo Completo
                    </p>
                    <Link to="/cv-jose" className="text-primary small">
                      Ver currículum
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
