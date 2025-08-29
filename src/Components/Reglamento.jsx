import React from "react";
import "./Reglamento.css";

const Reglamento = () => {
  const secciones = [
    {
      titulo: "Normas",
      icono: "bi bi-door-open",
      items: [
        "Solicitud completa en formato digital.",
        "Examen de conocimientos con mínimo de 80/100 puntos.",
        "Entrevista con el comité académico.",
        "Documentación requerida: Título profesional, CURP, comprobante de inglés B1.",
        "Pago de cuota dentro de los primeros 5 días hábiles.",
        "Validación de documentos originales en Control Escolar.",
        "Asignación de matrícula automática al completar el proceso.",
        "Asistencia mínima obligatoria: 90% por materia.",
        "Calificación aprobatoria: 8.0 en escala del 0 al 10.",
        "Entrega puntual de trabajos y proyectos.",
        "Prohibido el plagio (sanciones según el artículo 34 del reglamento general).",
        "Aprobar todas las asignaturas del plan de estudios.",
        "Presentar examen de grado (tesis, examen general o proyecto de aplicación).",
        "Cumplir con servicio social (160 horas)."
      ]
    }
  ];

  return (
    <div className="reglamento-container">
      {/* Encabezado con efecto */}
      <div className="reglamento-header">
        <h1 className="reglamento-titulo">
          
          Reglamento Académico
        </h1>
      </div>

      {/* Listado de normas */}
      <div className="reglamento-lista">
        {secciones.map((seccion, index) => (
          <section key={index} className="seccion-normativa">
            <div className="seccion-cabecera">
              <i className={`${seccion.icono} seccion-icono`}></i>
              <h2 className="seccion-titulo">{seccion.titulo}</h2>
            </div>
            <ul className="seccion-items">
              {seccion.items.map((item, i) => (
                <li key={i} className="norma-item">
                  <i className="bi bi-check-circle-fill norma-icono"></i>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>

    </div>
  );
};

export default Reglamento;