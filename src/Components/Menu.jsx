import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Carousel } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import "./Menu.css";

const Menu = () => {
  const [activeDropdown, setActiveDropdown] = useState(null);
  const location = useLocation();

  return (
    <>
      <nav className="navbar navbar-expand-lg navbar-dark bg-primary fixed-top mb-4">
        <div className="container">
          <Link className="navbar-brand fw-bold" to="/">
            <img
              src="./imagenes/LogoUPTap.png"
              style={{ height: "60px", width: "60px" }}
            />
          </Link>

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
            aria-controls="navbarNav"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto">
              <li className="nav-item">
                <Link className="nav-link" to="/">
                  Inicio
                </Link>
              </li>

              <li
                className="nav-item dropdown"
                onMouseEnter={() => setActiveDropdown("investigacion")}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <Link className="nav-link dropdown-toggle" to="#">
                  Investigación
                </Link>
                <ul
                  className={`dropdown-menu ${
                    activeDropdown === "investigacion" ? "show" : ""
                  }`}
                >
                  <li>
                    <Link className="dropdown-item" to="/grupos-investigacion">
                      Grupos de Investigación
                    </Link>
                  </li>
                  <li>
                    <Link className="dropdown-item" to="/investigadores">
                      Directorio de Investigación
                    </Link>
                  </li>
                  <li>
                    <Link className="dropdown-item" to="/publicaciones">
                      Publicaciones
                    </Link>
                  </li>
                </ul>
              </li>

              <li
                className="nav-item dropdown"
                onMouseEnter={() => setActiveDropdown("postgrado")}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <Link className="nav-link dropdown-toggle" to="#">
                  Programas de Posgrado
                </Link>
                <ul
                  className={`dropdown-menu ${
                    activeDropdown === "postgrado" ? "show" : ""
                  }`}
                >
                  <li>
                    <Link className="dropdown-item" to="/programas-academicos">
                      Programas Académicos
                    </Link>
                  </li>
                  <li>
                    <Link className="dropdown-item" to="/calendario-escolar">
                      Calendario Escolar
                    </Link>
                  </li>
                  <li>
                    <Link className="dropdown-item" to="/reglamento">
                      Reglamento
                    </Link>
                  </li>
                </ul>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      {location.pathname === "/" && (
        <div className="container mt-5">
          {/* Título centrado */}
          <div className="text-center mb-5">
            <h2 className="display-5 fw-bold text-success">
              Investigación y Posgrado
            </h2>
          </div>

          {/* Carrusel centrado */}
          <div className="d-flex justify-content-center">
            <div
              style={{ width: "900px", height: "300px", overflow: "hidden" }}
            >
              <Carousel controls={true} indicators={true}>
                <Carousel.Item>
                  <img
                    className="d-block w-100"
                    src="./imagenes/imagen1.jpeg"
                    alt="First slide"
                    style={{
                      maxHeight: "300px",
                      objectFit: "cover",
                    }}
                  />
                  <Carousel.Caption
                    style={{
                      position: "absolute",
                      bottom: "10px",
                      left: "50%",
                      transform: "translateX(-50%)",
                      background: "rgba(0, 0, 0, 0.5)",
                      padding: "10px",
                      borderRadius: "5px",
                    }}
                  >
                    <h5>Primer Slide</h5>
                    <p>Contenido representativo del primer slide.</p>
                  </Carousel.Caption>
                </Carousel.Item>

                <Carousel.Item>
                  <img
                    className="d-block w-100"
                    src="./imagenes/imagen2.jpeg"
                    alt="Second slide"
                    style={{
                      maxHeight: "300px",
                      objectFit: "cover",
                    }}
                  />
                  <Carousel.Caption
                    style={{
                      position: "absolute",
                      bottom: "10px",
                      left: "50%",
                      transform: "translateX(-50%)",
                      background: "rgba(0, 0, 0, 0.5)",
                      padding: "10px",
                      borderRadius: "5px",
                    }}
                  >
                    <h5>Segundo Slide</h5>
                    <p>Contenido representativo del segundo slide.</p>
                  </Carousel.Caption>
                </Carousel.Item>

                <Carousel.Item>
                  <img
                    className="d-block w-100"
                    src="./imagenes/imagen3.jpeg"
                    alt="Third slide"
                    style={{
                      maxHeight: "300px",
                      objectFit: "cover",
                    }}
                  />
                  <Carousel.Caption
                    style={{
                      position: "absolute",
                      bottom: "10px",
                      left: "50%",
                      transform: "translateX(-50%)",
                      background: "rgba(0, 0, 0, 0.5)",
                      padding: "10px",
                      borderRadius: "5px",
                    }}
                  >
                    <h5>Tercer Slide</h5>
                    <p>Contenido representativo del tercer slide.</p>
                  </Carousel.Caption>
                </Carousel.Item>
              </Carousel>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Menu;
/*import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Carousel } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import "./Menu.css";

const Menu = () => {
  const [slides, setSlides] = useState([]);
  const [loading, setLoading] = useState(true);
  const location = useLocation();

  useEffect(() => {
    fetch("http://localhost:8000/api/carrusel/") // URL del backend Django
      .then((res) => res.json())
      .then((data) => {
        setSlides(data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error al cargar el carrusel:", error);
        setLoading(false);
      });
  }, []);

  return (
    <>
      
      /*<nav className="navbar navbar-expand-lg navbar-dark bg-primary fixed-top mb-4">
        <div className="container">
          <Link className="navbar-brand fw-bold" to="/">
            <img
              src="./imagenes/LogoUPTap.png"
              style={{ height: "60px", width: "60px" }}
            />
          </Link>

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
            aria-controls="navbarNav"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto">
              <li className="nav-item">
                <Link className="nav-link" to="/">
                  Inicio
                </Link>
              </li>

              <li className="nav-item dropdown">
                <Link className="nav-link dropdown-toggle" to="#">
                  Investigación
                </Link>
                <ul className="dropdown-menu">
                  <li>
                    <Link className="dropdown-item" to="/grupos-investigacion">
                      Grupos de Investigación
                    </Link>
                  </li>
                  <li>
                    <Link className="dropdown-item" to="/investigadores">
                      Directorio de Investigación
                    </Link>
                  </li>
                  <li>
                    <Link className="dropdown-item" to="/publicaciones">
                      Publicaciones
                    </Link>
                  </li>
                </ul>
              </li>

              <li className="nav-item dropdown">
                <Link className="nav-link dropdown-toggle" to="#">
                  Programas de Posgrado
                </Link>
                <ul className="dropdown-menu">
                  <li>
                    <Link className="dropdown-item" to="/programas-academicos">
                      Programas Académicos
                    </Link>
                  </li>
                  <li>
                    <Link className="dropdown-item" to="/calendario-escolar">
                      Calendario Escolar
                    </Link>
                  </li>
                  <li>
                    <Link className="dropdown-item" to="/reglamento">
                      Reglamento
                    </Link>
                  </li>
                </ul>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      
      {location.pathname === "/" && (
        <div className="container mt-5">
          <div className="text-center mb-5">
            <h2 className="display-5 fw-bold text-success">
              Investigación y Posgrado
            </h2>
          </div>

          <div className="d-flex justify-content-center">
            <div
              style={{ width: "900px", height: "300px", overflow: "hidden" }}
            >
              {loading ? (
                <h5 className="text-center text-secondary">
                  Cargando carrusel...
                </h5>
              ) : (
                <Carousel controls={true} indicators={true}>
                  {slides.map((slide) => (
                    <Carousel.Item key={slide.id}>
                      <img
                        className="d-block w-100"
                        src={slide.imagen}
                        alt={slide.titulo}
                        style={{
                          maxHeight: "300px",
                          objectFit: "cover",
                        }}
                      />
                      <Carousel.Caption
                        style={{
                          position: "absolute",
                          bottom: "10px",
                          left: "50%",
                          transform: "translateX(-50%)",
                          background: "rgba(0, 0, 0, 0.5)",
                          padding: "10px",
                          borderRadius: "5px",
                        }}
                      >
                        <h5>{slide.titulo}</h5>
                        <p>{slide.descripcion}</p>
                      </Carousel.Caption>
                    </Carousel.Item>
                  ))}
                </Carousel>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Menu;*/
