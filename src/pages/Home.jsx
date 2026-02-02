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
        title="Ecu Key Murcia - Reprogramaciones de Ecu y Llaves"
        description="Especialistas en reprogramaciones de ECU y llaves en Murcia. Chip tuning, aumento de potencia, soluciones anticontaminación para competición, programación de llaves con chip. Atención 24/7."
        keywords="repro ECU Murcia, repro coche, chip tuning Murcia, programación llaves coche, aumento de potencia, repro competición, stage 1 stage 2, duplicado llaves, codificación mandos coche"
        canonical="https://ecu-key.es/"
      />
      <div className="relative flex min-h-screen flex-col overflow-x-hidden">
        <main className="flex-1">
          <Hero />
          <ServiciosLlaves />
          <Reprogramacion />
          <ServiciosDestacados />
          <PorQueElegir />
        </main>
      </div>
    </>
  );
};

export default Home;
