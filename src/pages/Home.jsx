import Hero from '../components/home/Hero';
import ServiciosLlaves from '../components/home/ServiciosLlaves';
import Reprogramacion from '../components/home/Reprogramacion';
import PorQueElegir from '../components/home/PorQueElegir';
import ServiciosDestacados from '../components/home/ServiciosDestacados';
import SEO from '../components/common/SEO';

const Home = () => {
  return (
    <>
      <SEO 
        title="Ecu Key Murcia | Reprogramación ECU y Llaves de Coche"
        description="Reprogramación ECU y llaves de coche en Murcia. Servicio rápido, diagnóstico experto y atención profesional."
        keywords="repro ECU Murcia, repro coche, chip tuning Murcia, programación llaves coche, aumento de potencia, repro competición, stage 1 stage 2, duplicado llaves, codificación mandos coche"
      />
      <div className="relative flex min-h-screen flex-col overflow-x-hidden">
        <main className="flex-1">
          <Hero />
          <ServiciosDestacados />
          {/* <ServiciosLlaves />
          <Reprogramacion /> */}
          
          <PorQueElegir />
          {/* <section className="py-24 px-6 bg-[#0a0a0a] relative overflow-hidden section-fade" aria-labelledby="seo-home-faq-title">
            <div className="max-w-[1200px] mx-auto bg-white dark:bg-card-dark border border-zinc-200 dark:border-border-dark rounded-3xl p-8 md:p-12">
              <h2 id="seo-home-faq-title" className="text-2xl md:text-3xl font-black mb-6">
                Reprogramación ECU y Llaves de Coche en Murcia: Preguntas Frecuentes
              </h2>
              <p className="text-slate-600 dark:text-zinc-300 mb-5 leading-relaxed">
                En Ecu Key Murcia trabajamos con turismos, furgonetas y vehículos comerciales de marcas europeas y nacionales. Nuestro servicio de llaves de coche y
                reprogramación ECU combina diagnóstico electrónico, software especializado y procedimientos seguros para evitar errores en centralitas, inmovilizadores y mandos.
                Antes de intervenir, revisamos el estado del vehículo y te explicamos el alcance del trabajo para que sepas exactamente qué se va a hacer,
                cuánto tiempo tardará y qué resultado puedes esperar.
              </p>
              <h3 className="text-xl font-bold mb-3">Qué incluye una cita de reprogramación o duplicado</h3>
              <p className="text-slate-600 dark:text-zinc-300 mb-5 leading-relaxed">
                La cita incluye verificación inicial, comprobación de compatibilidad y pruebas finales para confirmar que todo funciona correctamente.
                Si necesitas duplicado de llave, codificación de mando, programación de transponder o recuperación por pérdida total, planificamos el
                proceso para minimizar tiempos de espera. En trabajos de optimización ECU, aplicamos configuraciones adaptadas al uso real del vehículo,
                priorizando fiabilidad mecánica y respuesta progresiva del motor.
              </p>
              <h3 className="text-xl font-bold mb-3">Cobertura local y atención profesional</h3>
              <p className="text-slate-600 dark:text-zinc-300 leading-relaxed">
                Damos servicio en Murcia y alrededores con enfoque local, comunicación clara y seguimiento post-servicio. Puedes reservar online para
                elegir fecha y hora, y recibir confirmación inmediata. Si tienes dudas técnicas antes de reservar, nuestro equipo te orienta para elegir
                el servicio correcto desde la primera visita. Así evitamos desplazamientos innecesarios y aceleramos la solución de averías relacionadas
                con llaves, arranque y rendimiento del motor.
              </p>
            </div>
          </section> */}
          <script type="application/ld+json">
            {`{
              "@context": "https://schema.org",
              "@type": "FAQPage",
              "mainEntity": [
                {
                  "@type": "Question",
                  "name": "¿Qué incluye una cita de reprogramación o duplicado?",
                  "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Incluye verificación inicial, comprobación de compatibilidad y pruebas finales para confirmar que todo funciona correctamente."
                  }
                },
                {
                  "@type": "Question",
                  "name": "¿Trabajáis solo en Murcia?",
                  "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Damos servicio en Murcia y alrededores con enfoque local, comunicación clara y seguimiento post-servicio."
                  }
                },
                {
                  "@type": "Question",
                  "name": "¿Puedo reservar online?",
                  "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Sí, puedes reservar online para elegir fecha y hora, y recibir confirmación inmediata."
                  }
                }
              ]
            }`}
          </script>
        </main>
      </div>
    </>
  );
};

export default Home;
