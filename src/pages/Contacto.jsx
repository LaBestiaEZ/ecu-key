import ContactoHero from '../components/contacto/ContactoHero';
import ContactoForm from '../components/contacto/ContactoForm';
import ContactoInfo from '../components/contacto/ContactoInfo';
import SEO from '../components/common/SEO';

const Contacto = () => {
  return (
    <>
      <SEO 
        title="Contacto - Reprogramaciones ECU y Llaves 24/7 | Ecu Key Murcia"
        description="Contáctanos para servicios de reprogramación ECU y llaves en Murcia. Atención telefónica 24/7, WhatsApp, email. Respuesta rápida y profesional. Estamos aquí para ayudarte."
        keywords="contacto repro ECU Murcia, teléfono chip tuning, WhatsApp programación llaves, atención 24 horas Murcia"
        canonical="https://ecu-key.es/contacto"
      />
      <div className="relative flex min-h-screen flex-col overflow-x-hidden carbon-pattern">
      <main className="flex-1">
        <ContactoHero />
        
        <section className="py-12 px-6 mb-20">
          <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12">
            <ContactoForm />
            <ContactoInfo />
          </div>
        </section>
      </main>
    </div>
    </>
  );
};

export default Contacto;

