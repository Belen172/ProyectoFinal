import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const SITIO = 'https://www.proyectobike.com.ar';

const paginasPublicas = {
  '/': {
    titulo: 'Proyecto Bike | Taller de bicicletas en Rafaela',
    descripcion:
      'Reparación y mantenimiento de bicicletas en Rafaela, Santa Fe. Visitá Proyecto Bike en J. Larrea 1652 y conocé nuestras bicicletas usadas.',
  },
  '/usadas': {
    titulo: 'Bicicletas usadas en Rafaela | Proyecto Bike',
    descripcion:
      'Conocé las bicicletas usadas en venta de Proyecto Bike en Rafaela. Consultá fotos, precios, modelos y disponibilidad.',
  },
};

function actualizarMeta(atributo, nombre, contenido) {
  let etiqueta = document.head.querySelector(
    `meta[${atributo}="${nombre}"]`
  );

  if (!etiqueta) {
    etiqueta = document.createElement('meta');
    etiqueta.setAttribute(atributo, nombre);
    document.head.appendChild(etiqueta);
  }

  etiqueta.setAttribute('content', contenido);
}

export default function Seo() {
  const { pathname } = useLocation();

  useEffect(() => {
    const ruta = pathname.replace(/\/+$/, '') || '/';
    const pagina = paginasPublicas[ruta];

    const titulo =
      pagina?.titulo || 'Acceso al sistema | Proyecto Bike';

    const descripcion =
      pagina?.descripcion ||
      'Acceso al sistema de gestión de Proyecto Bike.';

    document.title = titulo;

    actualizarMeta('name', 'description', descripcion);

    actualizarMeta(
      'name',
      'robots',
      pagina ? 'index, follow' : 'noindex, follow'
    );

    actualizarMeta('property', 'og:title', titulo);
    actualizarMeta('property', 'og:description', descripcion);
    actualizarMeta('property', 'og:url', `${SITIO}${ruta}`);

    let canonical = document.head.querySelector(
      'link[rel="canonical"]'
    );

    if (pagina) {
      if (!canonical) {
        canonical = document.createElement('link');
        canonical.setAttribute('rel', 'canonical');
        document.head.appendChild(canonical);
      }

      canonical.setAttribute('href', `${SITIO}${ruta}`);
    } else {
      canonical?.remove();
    }
  }, [pathname]);

  return null;
}