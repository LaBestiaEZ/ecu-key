import ContactoHero from '../components/contacto/ContactoHero';
import ContactoForm from '../components/contacto/ContactoForm';
import ContactoInfo from '../components/contacto/ContactoInfo';
import SEO from '../components/common/SEO';

const Contacto = () => {
  return (
    <>
      <SEO 
        title="Contacto - Reprogramaciones ECU y Llaves 24/7 | Ecu Key Murcia"
        description="Contacta con Ecu Key Murcia para reprogramacion ECU y llaves. Atencion por telefono, WhatsApp y email con respuesta rapida."
        keywords="contacto repro ECU Murcia, teléfono chip tuning, WhatsApp programación llaves, atención 24 horas Murcia"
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

