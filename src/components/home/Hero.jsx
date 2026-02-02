import { Link } from 'react-router-dom';
import logo from '../../assets/logo-ecukey.svg';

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
          
          <div className="inline-flex items-center gap-2 bg-primary/100 border border-primary/30 px-4 py-1.5 rounded-full text-[11px] font-black uppercase tracking-[0.2em] mb-6 text-white">
            Especialista en Rendimiento en Murcia
          </div>
          <h1 className="text-4xl md:text-7xl font-black italic uppercase tracking-tighter leading-[0.9] text-white break-words">
            Seguridad &amp; <span className="text-primary">Potencia</span>
          </h1>
          <p className="text-base md:text-xl text-slate-300 font-light max-w-xl leading-relaxed mx-auto md:mx-0 break-words">
            Especialistas en reprogramación de centralitas y cerrajería automotriz. Repros a medida y duplicado de llaves con tecnología de concesionario.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 pt-6 justify-center md:justify-start">
            <Link to="/citas">
              <button className="bg-primary hover:bg-red-700 text-white px-10 py-4 rounded-lg font-black text-base uppercase tracking-widest transition-all shadow-xl shadow-primary/30">
                Reserva tu Cita
              </button>
            </Link>
            <Link to="/servicios">
              <button className="border border-white/20 hover:bg-white/10 text-white px-10 py-4 rounded-lg font-black text-base uppercase tracking-widest transition-all backdrop-blur-sm">
                Ver Servicios
              </button>
            </Link>
          </div>
        </div>
        
        <div className="hidden md:flex items-center justify-center relative">
          <div className="relative z-10 transform hover:scale-105 transition-transform duration-500">
            
          </div>
        </div>
      </div>
      
      <div className="absolute bottom-0 right-0 w-1/3 h-1 bg-primary transform -skew-x-12 translate-y-1/2 opacity-50"></div>
    </section>
  );
};

export default Hero;

