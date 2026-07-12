import FooterSimple from '@/components/sections/footer/FooterSimple';
import NavbarFloating from '@/components/ui/NavbarFloating';
import SectionErrorBoundary from "@/components/ui/SectionErrorBoundary";
import SiteBackgroundSlot from "@/components/ui/SiteBackgroundSlot";
import { Outlet } from 'react-router-dom';
import { StyleProvider } from "@/components/ui/StyleProvider";

export default function Layout() {
  const navItems = [
  {
    "name": "Inicio",
    "href": "#hero"
  },
  {
    "name": "Servicios",
    "href": "#servicios"
  },
  {
    "name": "Testimonios",
    "href": "#testimonios"
  },
  {
    "name": "Contacto",
    "href": "#contacto"
  },
  {
    "name": "Galeria",
    "href": "#galeria"
  },
  {
    "name": "Ubicacion",
    "href": "#ubicacion"
  },
  {
    "name": "Faq",
    "href": "#faq"
  }
];

  return (
    <StyleProvider buttonVariant="expand" siteBackground="noise" heroBackground="lightRaysCenter">
      <SiteBackgroundSlot />
      <SectionErrorBoundary name="navbar">
        <NavbarFloating
      logo="Charles Pet Spa"
      ctaButton={{
        text: "Agenda Cita",
        href: "https://wa.me/525540301699",
      }}
     navItems={navItems} />
      </SectionErrorBoundary>
      <main className="flex-grow">
        <Outlet />
      </main>
      <SectionErrorBoundary name="footer">
        <FooterSimple
      brand="Charles Pet Spa"
      columns={[
        {
          title: "Servicios",
          items: [
            {
              label: "Baño y Corte",
              href: "#servicios",
            },
            {
              label: "Spa",
              href: "#servicios",
            },
          ],
        },
        {
          title: "Ubicación",
          items: [
            {
              label: "Ver en Google Maps",
              href: "https://maps.google.com",
            },
          ],
        },
      ]}
      copyright="© 2024 Charles Pet Spa. Todos los derechos reservados."
      links={[
        {
          label: "Privacidad",
          href: "#",
        },
      ]}
    />
      </SectionErrorBoundary>
    </StyleProvider>
  );
}
