import { Link } from 'react-router-dom';
import { LogIn } from 'lucide-react';
import { fotosTaller } from '../assets/fotosTaller';
import logoTaller from '../assets/logo.png';
import ChalkboardLayout from '../components/ChalkboardLayout';

export default function Home() {
  const carouselId = 'carouselTaller';
  const estaLogueado = Boolean(
    localStorage.getItem('access_token')
  );

  const enlaceMapa =
    'https://www.google.com/maps/search/?api=1&query=' +
    encodeURIComponent(
      'Proyecto Bike, J. Larrea 1652, Rafaela, Santa Fe, Argentina'
    );

  const estiloEnlace = {
    color: 'var(--chalk-accent, #e8e2d4)',
    textUnderlineOffset: '4px',
  };

  return (
    <ChalkboardLayout scrollable>
      <div
        className="chalk-content"
        style={{
          position: 'relative',
          minHeight: '75vh',
          paddingTop: '3.5rem',
        }}
      >
        {/* Presentación pública del taller */}

        <div className="chalk-columns">
          <section className="chalk-col chalk-col-side chalk-col-left">
            <h2 className="chalk-col-title">
              TU PASIÓN, EN BUENAS MANOS
            </h2>

            <p className="chalk-col-body">
              Somos un taller especializado en reparación y mantenimiento
              de bicicletas en Rafaela. Cada ingreso recibe diagnóstico claro,
              presupuesto honesto y manos que conocen el oficio. Tu bici vuelve
              a la calle con el mismo amor con el que la elegiste.
            </p>
          </section>

          <section
            className="chalk-col chalk-col-center"
            aria-label="Fotos de Proyecto Bike"
          >
            <div className="carousel-frame">
              <div className="carousel-frame-inner">
                <div
                  id={carouselId}
                  className="carousel slide chalk-carousel"
                  data-bs-ride="carousel"
                  data-bs-interval="4500"
                >
                  <div className="carousel-indicators">
                    {fotosTaller.map((_, index) => (
                      <button
                        key={index}
                        type="button"
                        data-bs-target={`#${carouselId}`}
                        data-bs-slide-to={index}
                        className={index === 0 ? 'active' : ''}
                        aria-current={
                          index === 0 ? 'true' : undefined
                        }
                        aria-label={`Foto ${index + 1}`}
                      />
                    ))}
                  </div>

                  <div className="carousel-inner">
                    {fotosTaller.map((src, index) => (
                      <div
                        key={index}
                        className={`carousel-item${
                          index === 0 ? ' active' : ''
                        }`}
                      >
                        <img
                          src={src}
                          alt={`Proyecto Bike, taller de bicicletas en Rafaela. Foto ${
                            index + 1
                          }`}
                        />
                      </div>
                    ))}
                  </div>

                  <button
                    className="carousel-control-prev"
                    type="button"
                    data-bs-target={`#${carouselId}`}
                    data-bs-slide="prev"
                  >
                    <span
                      className="carousel-control-prev-icon"
                      aria-hidden="true"
                    />
                    <span className="visually-hidden">
                      Anterior
                    </span>
                  </button>

                  <button
                    className="carousel-control-next"
                    type="button"
                    data-bs-target={`#${carouselId}`}
                    data-bs-slide="next"
                  >
                    <span
                      className="carousel-control-next-icon"
                      aria-hidden="true"
                    />
                    <span className="visually-hidden">
                      Siguiente
                    </span>
                  </button>
                </div>
              </div>
            </div>
          </section>

          <section className="chalk-col chalk-col-side chalk-col-right">
            <h2 className="chalk-col-title">
              TRANSPARENCIA EN CADA SERVICE
            </h2>

            <p className="chalk-col-body">
              Ingresá tu DNI y seguí cada etapa del servicio:
              desde el ingreso hasta la entrega. Sin llamadas
              innecesarias, sin incertidumbre. Sabés qué pasa
              con tu bici en todo momento.
            </p>
          </section>
        </div>

        {/* Información visible para visitantes y buscadores */}
        <section
          aria-labelledby="contacto-taller"
          style={{
            maxWidth: '1000px',
            margin: '3rem auto 0',
            padding: '1.5rem',
            background: 'rgba(20, 20, 20, 0.55)',
            border: '1px solid rgba(255, 255, 255, 0.25)',
            borderRadius: '10px',
          }}
        >
          <h2
            id="contacto-taller"
            className="chalk-col-title text-center"
          >
            VISITANOS EN RAFAELA
          </h2>

          <div className="row g-4 mt-1">
            <div className="col-12 col-md-6">
              <h3
                className="chalk-col-title"
                style={{ fontSize: '1.3rem' }}
              >
                DIRECCIÓN Y CONTACTO
              </h3>

              <address
                className="chalk-col-body"
                style={{ fontStyle: 'normal' }}
              >
                Proyecto Bike
                <br />
                J. Larrea 1652
                <br />
                Rafaela, Santa Fe, Argentina
                <br />
                <a
                  href="https://wa.me/5493492217348"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={estiloEnlace}
                >
                  Hablanos por WhatsApp
                </a>
              </address>

              <a
                href={enlaceMapa}
                target="_blank"
                rel="noopener noreferrer"
                style={estiloEnlace}
              >
                Ver ubicación en Google Maps
              </a>
            </div>

            <div className="col-12 col-md-6">
              <h3
                className="chalk-col-title"
                style={{ fontSize: '1.3rem' }}
              >
                HORARIOS DE ATENCIÓN
              </h3>

              <dl className="chalk-col-body mb-0">
                <dt>Lunes a viernes</dt>
                <dd>8:30 a 12:30 y 16:00 a 20:00</dd>

                <dt>Sábados</dt>
                <dd>8:30 a 12:30</dd>

                <dt>Domingos</dt>
                <dd className="mb-0">Cerrado</dd>
              </dl>
            </div>
          </div>
        </section>

        {/* Logo, fecha y acceso al sistema */}
        <div
          className="chalk-logo-center-wrapper"
          style={{
            width: '100%',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '0.4rem',
            marginTop: '2rem',
            paddingBottom: '2.5rem',
            position: 'relative',
            zIndex: 10,
          }}
        >
          <img
            src={logoTaller}
            alt="Proyecto Bike"
            style={{
              maxHeight: '75px',
              width: 'auto',
              display: 'block',
              filter: 'drop-shadow(0 2px 6px rgba(0,0,0,0.16))',
            }}
          />

          <div
            style={{
              width: '100%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              position: 'relative',
              minHeight: '1.8rem',
            }}
          >
            <span className="chalk-since" style={{ margin: 0 }}>
              desde 11/12/2020
            </span>

            <Link
              to={estaLogueado ? '/dueno' : '/login'}
              aria-label={
                estaLogueado
                  ? 'Acceder al sistema'
                  : 'Iniciar sesión'
              }
              className="chalk-login-private chalk-login-fab-btn"
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                position: 'absolute',
                left: 'calc(50% + 95px)',
                color: 'var(--chalk-muted)',
                padding: 0,
                background: 'none',
                border: 'none',
                opacity: 0.68,
                textDecoration: 'none',
                transition: 'opacity 0.2s',
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.opacity = '1')
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.opacity = '0.68')
              }
            >
              <LogIn size={17} strokeWidth={1.2} />
            </Link>
          </div>
        </div>
      </div>
    </ChalkboardLayout>
  );
}