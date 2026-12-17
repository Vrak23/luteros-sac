import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const PAGE_TITLES: Record<string, string> = {
  '/': 'LUTEROS S.A.C. | Muebles a Medida y Construcción Integral en Perú',
  '/servicios': 'Servicios y Catálogo | LUTEROS S.A.C.',
  '/proyectos': 'Proyectos Instalados y Proceso 3D | LUTEROS S.A.C.',
  '/nosotros': 'Nosotros, Misión y Valores | LUTEROS S.A.C.',
  '/cotizar': 'Cotizar Proyecto y Preguntas Frecuentes | LUTEROS S.A.C.',
};

export function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    document.title =
      PAGE_TITLES[pathname] ?? 'LUTEROS S.A.C. | Construcción Integral y Muebles a Medida';

    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: 'auto' });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname, hash]);

  return null;
}
