import logo from '../assets/logo-ecukey.svg';

const Hero = () => {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat" 
        style={{
          backgroundImage: `linear-gradient(rgba(18, 18, 18, 0.4) 0%, rgba(18, 18, 18, 0.95) 100%), url('https://cdn.bmwblog.com/wp-content/uploads/2019/04/f7ec8cdd-bmw-x6-m-vilner-tuning-17.jpg')`
        }}
      />
      
      <div className="relative z-10 max-w-[1200px] px-6 w-full grid md:grid-cols-2 gap-12 items-center">
        <div className="space-y-6 text-center md:text-left">
          <div className="inline-block bg-primary px-3 py-1 rounded text-[10px] font-black uppercase tracking-[0.3em] mb-4">
            Especialista en Rendimiento en Murcia
          </div>
          <h1 className="text-5xl md:text-7xl font-black italic uppercase tracking-tighter leading-[0.9] text-white">
            Seguridad &amp; <span className="text-primary">Potencia</span> de Élite
          </h1>
          <p className="text-lg md:text-xl text-slate-300 font-light max-w-xl leading-relaxed mx-auto md:mx-0">
            Cerrajería automotriz profesional y especialistas en reprogramación de centralitas. Duplicado de llaves inteligentes con tecnología de concesionario.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 pt-6 justify-center md:justify-start">
            <button className="bg-primary hover:bg-red-700 text-white px-10 py-4 rounded-lg font-black text-base uppercase tracking-widest transition-all shadow-xl shadow-primary/30">
              Reserva tu Cita
            </button>
            <button className="border border-white/20 hover:bg-white/10 text-white px-10 py-4 rounded-lg font-black text-base uppercase tracking-widest transition-all backdrop-blur-sm">
              Ver Servicios
            </button>
          </div>
        </div>
        
        <div className="hidden md:flex items-center justify-center relative">
          <div className="relative z-10 transform hover:scale-105 transition-transform duration-500">
            <img 
              alt="Ecu Key Murcia Logo" 
              className="w-full h-auto max-w-md drop-shadow-[0_35px_35px_rgba(242,13,13,0.3)]" 
              src={logo}
            />
          </div>
        </div>
      </div>
      
      <div className="absolute bottom-0 right-0 w-1/3 h-1 bg-primary transform -skew-x-12 translate-y-1/2 opacity-50"></div>
    </section>
  );
};

export default Hero;

