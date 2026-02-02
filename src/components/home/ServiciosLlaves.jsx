const ServiciosLlaves = () => {
  const servicios = [
    {
      icon: 'settings_remote',
      titulo: 'Llaves con Mando',
      descripcion: 'Duplicado y programación de mandos a distancia originales y compatibles para todas las marcas.'
    },
    {
      icon: 'contactless',
      titulo: 'Smart Key',
      descripcion: 'Especialistas en llaves inteligentes de proximidad y sistemas Keyless Go de última generación.'
    },
    {
      icon: 'memory',
      titulo: 'Llaves Transponder',
      descripcion: 'Copiado de chips inmovilizadores y codificación electrónica de alta precisión.'
    }
  ];

  return (
    <section className="py-24 px-6 bg-[#0a0a0a] section-fade-bottom" id="servicios">
      <div className="max-w-[1200px] mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tighter italic mb-4 break-words">
            Copiado de <span className="text-primary">Llaves</span>
          </h2>
          <p className="text-slate-400 text-base md:text-lg max-w-2xl mx-auto break-words px-4">
            Duplicados profesionales al instante. Recuperamos y programamos llaves para todas las marcas del mercado.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {servicios.map((servicio, index) => (
            <div key={index} className="bg-[#1c1c1c] p-8 rounded-2xl border border-white/5 hover:border-primary/40 transition-all text-center group">
              <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-primary transition-colors">
                <span className="material-symbols-outlined text-4xl text-primary group-hover:text-white">
                  {servicio.icon}
                </span>
              </div>
              <h3 className="text-xl font-bold uppercase mb-3 break-words">{servicio.titulo}</h3>
              <p className="text-slate-500 text-sm break-words">{servicio.descripcion}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServiciosLlaves;
