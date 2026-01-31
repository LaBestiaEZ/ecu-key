import Hero from '../components/home/Hero';
import ServiciosLlaves from '../components/home/ServiciosLlaves';
import Reprogramacion from '../components/home/Reprogramacion';
import PorQueElegir from '../components/home/PorQueElegir';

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
