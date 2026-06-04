import PageHero from '../components/common/PageHero';
import ContactoForm from '../components/contacto/ContactoForm';
import ContactoInfo from '../components/contacto/ContactoInfo';
import SEO from '../components/common/SEO';

const Contacto = () => {
  return (
    <>
      <SEO 
        title="Contacto - Reprogramaciones ECU y Llaves 24/7 | Ecu Key Murcia"
        description="Contacta con Ecu Key Murcia para reprogramación ECU y llaves. Atención por teléfono, WhatsApp y email con respuesta rápida."
        keywords="contacto repro ECU Murcia, teléfono chip tuning, WhatsApp programación llaves, atención 24 horas Murcia"
      />
      <div className="relative flex min-h-screen flex-col overflow-x-hidden carbon-pattern">
      <main className="lex-1 max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8 w-full">
        <PageHero
          badge="Canales de Atención 24/7"
          title="CONTACTA CON EL"
          titleHighlight="EQUIPO"
          description="Expertos en seguridad automotriz listos para elevar el rendimiento y protección de tu vehículo."
        />
        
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

