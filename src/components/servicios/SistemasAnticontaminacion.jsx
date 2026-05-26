const SistemasAnticontaminacion = () => {
  return (
    <section className="py-24 px-6 bg-[#0d0d0d] relative overflow-hidden section-fade">
      <div className="absolute top-0 left-0 w-1/2 h-full opacity-20 pointer-events-none">
        <img
          alt="Sistema de escape deportivo"
          className="w-full h-full object-cover"
          loading="lazy"
          decoding="async"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuDkGFWlPxm77-QDVpATxS1EQIZnG2x3MpHCtx0BVYTNDBIlDgsggm7IXQq4OuHUAwUHHsOMuV8jac4Q8-qNAQ68vuj-xVRnB4pXk5kRxz07Bd1cksvdyG7waa_BmxGbnLc2Q8F5TyQNpYWAj2ZUyqF-TRNOJR4Wn9AEASSJOGyPLXoDNLP2FZ-9yRlTCzb2un66RQAlr8c5BXFd2YNuy3j9mjmJsxD9gPeuB3PwaFhpzCvQeJk_RX5De3Tbaho1cQfoPgIIOoC_F8r0"
        />
        <div className="absolute inset-0 bg-gradient-to-l from-[#0d0d0d] via-transparent to-transparent"></div>
      </div>

      <div className="max-w-[1200px] mx-auto relative z-10">
        <div className="mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-6xl font-black italic uppercase tracking-tight md:tracking-tighter leading-tight mb-4 break-words whitespace-normal">
            Sistemas <span className="text-primary inline-block whitespace-normal">Anticontaminación</span>
          </h2>
          <div className="flex items-center gap-4 text-primary font-bold uppercase tracking-widest text-sm italic">
            <span>DPF/FAP</span>
            <span className="h-[2px] w-8 bg-primary"></span>
            <span>EGR</span>
            <span className="h-[2px] w-8 bg-primary"></span>
            <span>AdBlue/SCR</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8 order-2 lg:order-1">
            <p className="text-slate-400 text-xl leading-relaxed font-light">
              Soluciones profesionales para sistemas anticontaminación en vehículos de competición.
              Optimización técnica cumpliendo con la normativa específica para uso deportivo.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="technical-card p-6 rounded-xl border-l-4 border-primary">
                <h4 className="text-lg font-bold uppercase mb-2 italic">Diagnóstico Completo</h4>
                <p className="text-slate-500 text-sm">
                  Análisis técnico detallado de todos los sistemas de emisiones.
                </p>
              </div>
              <div className="technical-card p-6 rounded-xl border-l-4 border-primary">
                <h4 className="text-lg font-bold uppercase mb-2 italic">Soluciones Técnicas</h4>
                <p className="text-slate-500 text-sm">
                  Implementación profesional para uso en competición homologada.
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <a 
                href="/servicios/sistemas-contaminacion" 
                className="bg-primary hover:bg-red-700 text-white px-10 py-5 rounded font-black text-base uppercase tracking-widest transition-all shadow-2xl shadow-primary/40 flex items-center justify-center gap-3"
              >
                Ver Más Info
                <span className="material-symbols-outlined">filter_alt</span>
              </a>
            </div>
          </div>

          <div className="bg-black/50 backdrop-blur-md border border-white/10 p-8 rounded-3xl relative overflow-hidden order-1 lg:order-2">
            <div className="absolute top-4 left-6 flex gap-2">
              <div className="size-2 rounded-full bg-red-500"></div>
              <div className="size-2 rounded-full bg-yellow-500"></div>
              <div className="size-2 rounded-full bg-green-500"></div>
            </div>
            
            <div className="mt-8">
              <div className="mb-6">
                <h4 className="text-xs font-bold uppercase text-slate-400 mb-4">Sistemas Tratados</h4>
              </div>

              <div className="space-y-4">
                <div className="flex items-start gap-4 p-4 rounded-xl bg-white/5 hover:bg-white/10 transition-colors">
                  <span className="material-symbols-outlined text-3xl text-primary">filter_alt</span>
                  <div>
                    <h5 className="font-bold uppercase text-sm mb-1">Filtro de Partículas (DPF/FAP)</h5>
                    <p className="text-slate-500 text-xs">Eliminación y reprogramación del sistema DPF para competición</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 rounded-xl bg-white/5 hover:bg-white/10 transition-colors">
                  <span className="material-symbols-outlined text-3xl text-primary">sync</span>
                  <div>
                    <h5 className="font-bold uppercase text-sm mb-1">Válvula EGR</h5>
                    <p className="text-slate-500 text-xs">Optimización del sistema de recirculación de gases</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 rounded-xl bg-white/5 hover:bg-white/10 transition-colors">
                  <span className="material-symbols-outlined text-3xl text-primary">water_drop</span>
                  <div>
                    <h5 className="font-bold uppercase text-sm mb-1">Sistema AdBlue/SCR</h5>
                    <p className="text-slate-500 text-xs">Gestión técnica del sistema de reducción catalítica selectiva</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 rounded-xl bg-white/5 hover:bg-white/10 transition-colors">
                  <span className="material-symbols-outlined text-3xl text-primary">science</span>
                  <div>
                    <h5 className="font-bold uppercase text-sm mb-1">Sondas Lambda</h5>
                    <p className="text-slate-500 text-xs">Calibración y optimización de sensores de oxígeno</p>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-white/5">
                <div className="flex items-center gap-2 text-xs text-slate-500">
                  <span className="material-symbols-outlined text-yellow-500">warning</span>
                  <p>Exclusivo para vehículos destinados a competición homologada</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SistemasAnticontaminacion;
