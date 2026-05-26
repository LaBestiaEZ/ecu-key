import { Link } from 'react-router-dom';

const ServiciosCTA = () => {
  const handleGaleria = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section className="py-20 px-6 bg-primary">
      <div className="max-w-[1200px] mx-auto text-center">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-black italic uppercase tracking-tight md:tracking-tighter leading-tight mb-8 text-white break-words whitespace-normal">
          ¿Listo para elevar el rendimiento de tu vehículo?
        </h2>
        <div className="flex flex-col sm:flex-row gap-6 justify-center">
          <Link to="/citas">
            <button className="bg-black hover:bg-zinc-900 text-white px-12 py-5 rounded font-black text-lg uppercase tracking-widest transition-all shadow-2xl">
              Reserva Diagnóstico
            </button>
          </Link>
          <button onClick={handleGaleria} className="border-2 border-white hover:bg-white hover:text-primary text-white px-12 py-5 rounded font-black text-lg uppercase tracking-widest transition-all">
            Ver Galería
          </button>
        </div>
      </div>
    </section>
  );
};

export default ServiciosCTA;
