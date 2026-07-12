import ContactCta from '@/components/sections/contact/ContactCta';
import FaqSimple from '@/components/sections/faq/FaqSimple';
import FeaturesBorderGlow from '@/components/sections/features/FeaturesBorderGlow';
import FeaturesImageBento from '@/components/sections/features/FeaturesImageBento';
import HeroTiltedCards from '@/components/sections/hero/HeroTiltedCards';
import MetricsIconCards from '@/components/sections/metrics/MetricsIconCards';
import TestimonialTrustCard from '@/components/sections/testimonial/TestimonialTrustCard';
import { Calendar, Headphones, MapPin, Scissors, Sparkles, Sun, Waves } from "lucide-react";
import SectionErrorBoundary from "@/components/ui/SectionErrorBoundary";

export default function HomePage() {
  return (
    <>
  <div id="hero" data-section="hero">
    <SectionErrorBoundary name="hero">
          <HeroTiltedCards
      tag="Estética Canina & Felina en Interlomas"
      title="Cuidado profesional para tu mejor amigo"
      description="En Charles Pet Spa tratamos a tu mascota como parte de nuestra familia. Servicio profesional, limpieza impecable y amor en cada detalle."
      primaryButton={{
        text: "Agenda por WhatsApp",
        href: "https://wa.me/525540301699?text=Hola!%20Quisiera%20agendar%20una%20cita%20para%20mi%20mascota.",
      }}
      secondaryButton={{
        text: "Conócenos",
        href: "#servicios",
      }}
      items={[
        {
          imageSrc: "http://img.b2bpic.net/free-photo/side-view-woman-putting-harness-dog_23-2148567092.jpg",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/young-female-pajamas-sleep-mask-posing-with-smile-grey-kitten-pink_140725-30167.jpg",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/elegant-woman-blue-shirt-with-black-bulldog_1157-33135.jpg",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/person-doing-yoga-accompanied-by-her-pet_23-2150062433.jpg",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/front-view-woman-carrying-puppy-bag_23-2150565419.jpg",
        },
      ]}
      textAnimation="fade-blur"
    />
    </SectionErrorBoundary>
  </div>

  <div id="servicios" data-section="servicios">
    <SectionErrorBoundary name="servicios">
          <FeaturesBorderGlow
      tag="Nuestros Servicios"
      title="Spa integral para mascotas"
      description="Contamos con una amplia gama de servicios diseñados para el bienestar de tu compañero."
      features={[
        {
          icon: Sparkles,
          title: "Baño y Corte",
          description: "Limpieza profunda y corte estético profesional.",
        },
        {
          icon: Waves,
          title: "Spa Relajante",
          description: "Sesiones relajantes para mascotas estresadas.",
        },
        {
          icon: Scissors,
          title: "Corte de Uñas",
          description: "Mantenimiento cuidadoso para patas saludables.",
        },
        {
          icon: Headphones,
          title: "Limpieza de Oídos",
          description: "Higiene profunda y prevención de infecciones.",
        },
      ]}
      textAnimation="slide-up"
    />
    </SectionErrorBoundary>
  </div>

  <div id="galeria" data-section="galeria">
    <SectionErrorBoundary name="galeria">
          <FeaturesImageBento
      tag="Nuestra Galería"
      title="Clientes felices"
      description="Echa un vistazo a nuestros pacientes consentidos después de su sesión de belleza."
      items={[
        {
          title: "Golden Retriever",
          description: "Sesión completa",
          imageSrc: "http://img.b2bpic.net/free-photo/high-angle-dog-with-clothes_23-2149544886.jpg",
        },
        {
          title: "Gatito Persa",
          description: "Limpieza de pelaje",
          imageSrc: "http://img.b2bpic.net/free-photo/cute-dog-making-mess_23-2149544943.jpg",
        },
        {
          title: "Poodle Toy",
          description: "Corte de pelo",
          imageSrc: "http://img.b2bpic.net/free-photo/dryin-process-small-dog-sits-table-dog-drying-by-professional_1157-48815.jpg",
        },
        {
          title: "Schnauzer",
          description: "Corte estético",
          imageSrc: "http://img.b2bpic.net/free-photo/front-view-woman-blow-drying-dog_23-2149652719.jpg",
        },
        {
          title: "Beagle",
          description: "Spa completo",
          imageSrc: "http://img.b2bpic.net/free-photo/adorable-smiley-dog-covered-with-towel_23-2148935360.jpg",
        },
        {
          title: "Labrador",
          description: "Baño profundo",
          imageSrc: "http://img.b2bpic.net/free-photo/veterinarian-taking-care-pet-dog_23-2149198628.jpg",
        },
        {
          title: "Yorkie",
          description: "Corte de uñas",
          imageSrc: "http://img.b2bpic.net/free-photo/washing-pet-dog-home_23-2149627217.jpg",
        },
      ]}
      textAnimation="fade"
    />
    </SectionErrorBoundary>
  </div>

  <div id="testimonios" data-section="testimonios">
    <SectionErrorBoundary name="testimonios">
          <TestimonialTrustCard
      quote="¡Excelente servicio! Mi mascota sale muy feliz y relajada, son super profesionales y el lugar es muy limpio."
      rating={5}
      author="Daniela R., Cliente Google"
      avatars={[
        {
          name: "Daniela R.",
          imageSrc: "http://img.b2bpic.net/free-photo/mature-woman-smiling_1149-601.jpg",
        },
        {
          name: "Carlos M.",
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-joyful-amazing-young-woman-smiling-with-closed-eyes-falling-golden-tinsels-chilling-couch-with-home-pets-little-white-dog-smiling-cheerful-mood-relaxation_197531-2241.jpg",
        },
        {
          name: "Sofía T.",
          imageSrc: "http://img.b2bpic.net/free-photo/side-view-smiley-bohemian-woman_23-2149726236.jpg",
        },
        {
          name: "Alejandro V.",
          imageSrc: "http://img.b2bpic.net/free-photo/brunette-woman-standing-bricks-wall-smiling-with-happy-face-looking-pointing-side-with-thumb-up_839833-15096.jpg",
        },
        {
          name: "Mariana G.",
          imageSrc: "http://img.b2bpic.net/free-photo/smiling-middle-aged-woman-showing-ok-sign_1262-17571.jpg",
        },
      ]}
      textAnimation="fade-blur"
    />
    </SectionErrorBoundary>
  </div>

  <div id="ubicacion" data-section="ubicacion">
    <SectionErrorBoundary name="ubicacion">
          <MetricsIconCards
      tag="Horarios y Ubicación"
      title="Estamos en Interlomas"
      description="Blvd. Palmas Hills Manzana 1 Lote 1, Naucalpan."
      metrics={[
        {
          icon: Calendar,
          title: "Lun - Sáb",
          value: "10AM - 7PM",
        },
        {
          icon: Sun,
          title: "Domingos",
          value: "10AM - 4PM",
        },
        {
          icon: MapPin,
          title: "Ubicación",
          value: "Interlomas",
        },
      ]}
      textAnimation="slide-up"
    />
    </SectionErrorBoundary>
  </div>

  <div id="faq" data-section="faq">
    <SectionErrorBoundary name="faq">
          <FaqSimple
      tag="Dudas frecuentes"
      title="¿Tienes preguntas?"
      description="Aquí resolvemos las dudas más comunes de nuestros clientes."
      items={[
        {
          question: "¿Requieren cita previa?",
          answer: "Sí, para garantizar atención personalizada y puntual.",
        },
        {
          question: "¿Aceptan gatos?",
          answer: "Absolutamente, tenemos experiencia en el manejo de felinos.",
        },
        {
          question: "¿Cuáles son sus métodos de pago?",
          answer: "Aceptamos efectivo, tarjetas y transferencia.",
        },
      ]}
      textAnimation="fade-blur"
    />
    </SectionErrorBoundary>
  </div>

  <div id="contacto" data-section="contacto">
    <SectionErrorBoundary name="contacto">
          <ContactCta
      tag="Agenda tu cita hoy"
      text="Dale a tu mascota el cuidado que merece en el lugar de confianza de Interlomas."
      primaryButton={{
        text: "WhatsApp: 55 4030 1699",
        href: "https://wa.me/525540301699?text=Hola!%20Quisiera%20agendar%20una%20cita%20para%20mi%20mascota.",
      }}
      secondaryButton={{
        text: "Cómo llegar",
        href: "https://maps.google.com",
      }}
      textAnimation="slide-up"
    />
    </SectionErrorBoundary>
  </div>
    </>
  );
}
