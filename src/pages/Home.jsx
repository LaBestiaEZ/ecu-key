import Hero from '../components/Hero';
import ServiciosLlaves from '../components/ServiciosLlaves';
import Reprogramacion from '../components/Reprogramacion';
import PorQueElegir from '../components/PorQueElegir';

const Home = () => {
  return (
    <div className="relative flex min-h-screen flex-col overflow-x-hidden">
      <main className="flex-1">
        <Hero />
        <ServiciosLlaves />
        <Reprogramacion />
        <PorQueElegir />
      </main>
    </div>
  );
};

export default Home;
