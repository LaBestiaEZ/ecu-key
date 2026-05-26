const ServiciosDestacados = () => {
  const servicios = [
    {
      title: "Reprogramación de Llaves",
      description: "Programación y duplicado profesional para todas las marcas. Transponder, mandos y llaves inteligentes.",
      icon: "key",
      link: "/servicios/reprogramacion-llaves",
      color: "from-blue-500/20 to-cyan-500/20",
      borderColor: "border-blue-500/30"
    },
    {
      title: "Aumento de Potencia",
      description: "Chip tuning Stage 1, 2 y 3. Incrementa potencia hasta +40% y par motor hasta +45%. ECU optimizado.",
      icon: "speed",
      link: "/servicios/aumento-potencia",
      color: "from-red-500/20 to-orange-500/20",
      borderColor: "border-red-500/30"
    },
    {
      title: "Sistemas Anti-Contaminación",
      description: "Soluciones anticontaminación para vehículos de competición. Optimización y mejora del rendimiento.",
      icon: "eco",
      link: "/servicios/sistemas-contaminacion",
      color: "from-green-500/20 to-emerald-500/20",
      borderColor: "border-green-500/30"
    }
  ];

  return (
    <section className="py-20 pb-32 px-6 bg-gradient-to-b from-[#0d0d0d] to-background-dark section-fade-bottom">
      <div className="max-w-[1200px] mx-auto relative z-20">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black italic uppercase tracking-tight md:tracking-tighter leading-tight mb-4 break-words whitespace-normal">
            Servicios <span className="text-primary inline-block whitespace-normal">Especializados</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Explora nuestros servicios técnicos especializados con información detallada.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {servicios.map((servicio, index) => (
            <a
              key={index}
              href={servicio.link}
              className={`bg-gradient-to-br ${servicio.color} backdrop-blur-sm border ${servicio.borderColor} p-8 rounded-2xl hover:scale-105 transition-all duration-300 group relative overflow-hidden`}
            >
              <div className="absolute top-0 right-0 opacity-10">
                <span className="material-symbols-outlined text-[120px] text-white">
                  {servicio.icon}
                </span>
              </div>
              
              <div className="relative z-10">
                <div className="w-16 h-16 bg-white/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-white/20 transition-colors">
                  <span className="material-symbols-outlined text-4xl text-white">
                    {servicio.icon}
                  </span>
                </div>
                
                <h3 className="text-2xl font-bold mb-3 text-white">
                  {servicio.title}
                </h3>
                
                <p className="text-slate-300 text-sm mb-6 leading-relaxed">
                  {servicio.description}
                </p>
                
                <div className="flex items-center text-white font-bold text-sm uppercase tracking-wider group-hover:gap-3 gap-2 transition-all">
                  Ver más información
                  <span className="material-symbols-outlined text-xl group-hover:translate-x-1 transition-transform">
                    arrow_forward
                  </span>
                </div>
              </div>
            </a>
          ))}
        </div>

        <div className="mt-16 text-center">
          <p className="text-slate-400 mb-6">
            ¿No encuentras lo que buscas? Contamos con más servicios especializados
          </p>
          <a 
            href="/servicios" 
            className="inline-flex items-center gap-2 border border-primary text-primary px-8 py-4 rounded-lg font-bold uppercase tracking-wider hover:bg-primary hover:text-white transition-all"
          >
            Ver Todos los Servicios
            <span className="material-symbols-outlined">apps</span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default ServiciosDestacados;
