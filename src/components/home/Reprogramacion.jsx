const Reprogramacion = () => {
  const servicios = [
    {
      icon: 'speed',
      titulo: 'Stage 1 & 2',
      descripcion: 'Aumento de potencia y par motor optimizando el consumo y manteniendo la fiabilidad mecánica.'
    },
    {
      icon: 'troubleshoot',
      titulo: 'Diagnosis Avanzada',
      descripcion: 'Detección de fallos electrónicos complejos con equipos de nivel profesional idénticos al fabricante.'
    },
    {
      icon: 'minor_crash',
      titulo: 'Sistemas de Emisión',
      descripcion: 'Soluciones electrónicas para vehículos de competición. Optimización de sistemas anticontaminación.'
    }
  ];

  return (
    <section className="py-24 px-6 bg-background-dark section-fade" id="reprogramacion">
      <div className="max-w-[1200px] mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16 border-l-4 border-primary pl-4 md:pl-8">
          <div>
            <h2 className="text-3xl md:text-4xl font-black uppercase tracking-tighter italic break-words">
              Reprogramación <span className="text-primary">&amp; Electrónica</span>
            </h2>
            <p className="text-slate-400 mt-2 text-base md:text-lg break-words">
              Optimización avanzada para el rendimiento de tu motor.
            </p>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {servicios.map((servicio, index) => (
            <div key={index} className="group relative bg-[#1c1c1c] border border-white/5 p-10 rounded-xl hover:border-primary/50 transition-all">
              <div className="text-primary mb-6">
                <span className="material-symbols-outlined text-5xl">{servicio.icon}</span>
              </div>
              <h3 className="text-2xl font-bold uppercase tracking-tight mb-4">{servicio.titulo}</h3>
              <p className="text-slate-400 leading-relaxed mb-8">{servicio.descripcion}</p>
              <div className="h-1 w-0 group-hover:w-full bg-primary transition-all duration-500 absolute bottom-0 left-0 rounded-b-xl"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Reprogramacion;
