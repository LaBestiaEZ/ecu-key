const PerformanceTuning = () => {
  return (
    <section className="py-24 px-6 bg-[#0d0d0d] relative overflow-hidden">
      <div className="absolute top-0 right-0 w-1/2 h-full opacity-20 pointer-events-none">
        <img
          alt="Engine bay detail"
          className="w-full h-full object-cover"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuBe7rx4dFG8H7Vtv_9PK3UHNFDmK_xyC4qKhEwKvmI2x0XDrF8Uu6TRL7TZKwNHmT4wUhh2V22W-MkYUk6piUil_eKfBgnCIsmZbaKqoktJahqKJVnzFfkg3hkRVrP7tlmwjxKnoRxKRukGzcPXniNlOHaYXNx_maDygMeK4PHPPdp4VT-sbHqV7yR3fKt1K38AuLj5-w97XslKnnEJ--y4yX9Cr2bKwes7Pi0XzkSOolEhZlDTfppwzAZV42RrHJbNG--L7vfpI4UT"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0d0d0d] via-transparent to-transparent"></div>
      </div>

      <div className="max-w-[1200px] mx-auto relative z-10">
        <div className="mb-16">
          <h2 className="text-4xl md:text-6xl font-black italic uppercase tracking-tighter mb-4">
            Performance <span className="text-primary">Tuning</span>
          </h2>
          <div className="flex items-center gap-4 text-primary font-bold uppercase tracking-widest text-sm italic">
            <span>Stage 1</span>
            <span className="h-[2px] w-8 bg-primary"></span>
            <span>Stage 2</span>
            <span className="h-[2px] w-8 bg-primary"></span>
            <span>Eco Tuning</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <p className="text-slate-400 text-xl leading-relaxed font-light">
              Maximizamos el rendimiento de tu motor mediante la reprogramación personalizada de la ECU.
              Potencia, par motor y eficiencia optimizados bajo estándares técnicos rigurosos.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="technical-card p-6 rounded-xl border-l-4 border-primary">
                <h4 className="text-lg font-bold uppercase mb-2 italic">Aumento de Par</h4>
                <p className="text-slate-500 text-sm">
                  Incremento de hasta un 30% en la entrega de fuerza inmediata.
                </p>
              </div>
              <div className="technical-card p-6 rounded-xl border-l-4 border-primary">
                <h4 className="text-lg font-bold uppercase mb-2 italic">Optimización ECO</h4>
                <p className="text-slate-500 text-sm">
                  Reducción de consumo de combustible manteniendo el rendimiento.
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <a 
                href="/servicios/aumento-potencia" 
                className="bg-primary hover:bg-red-700 text-white px-10 py-5 rounded font-black text-base uppercase tracking-widest transition-all shadow-2xl shadow-primary/40 flex items-center justify-center gap-3"
              >
                Ver Más Info
                <span className="material-symbols-outlined">bolt</span>
              </a>
              <a 
                href="/citas" 
                className="border border-primary text-primary hover:bg-primary hover:text-white px-10 py-5 rounded font-black text-base uppercase tracking-widest transition-all flex items-center justify-center gap-3"
              >
                Reserva tu Cita
              </a>
            </div>
          </div>

          <div className="bg-black/50 backdrop-blur-md border border-white/10 p-8 rounded-3xl relative overflow-hidden group">
            <div className="absolute top-4 left-6 flex gap-2">
              <div className="size-2 rounded-full bg-red-500"></div>
              <div className="size-2 rounded-full bg-yellow-500"></div>
              <div className="size-2 rounded-full bg-green-500"></div>
            </div>
            <div className="mt-8">
              <div className="flex justify-between items-end h-64 gap-2">
                {[40, 55, 70, 85, 95].map((height, index) => (
                  <div key={index} className="w-full bg-white/5 rounded-t-lg relative group">
                    <div
                      className="absolute bottom-0 w-full bg-primary/20 transition-all group-hover:h-full"
                      style={{ height: `${height}%` }}
                    ></div>
                    <div
                      className="absolute bottom-0 w-full bg-primary shadow-[0_0_15px_rgba(242,13,13,0.5)] transition-all"
                      style={{ height: `${height - 20}%` }}
                    ></div>
                  </div>
                ))}
              </div>
              <div className="flex justify-between mt-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest">
                <span>2k RPM</span>
                <span>3k RPM</span>
                <span>4k RPM</span>
                <span>5k RPM</span>
                <span>6k RPM</span>
              </div>
            </div>
            <div className="mt-8 pt-6 border-t border-white/5 flex items-center justify-between">
              <div>
                <p className="text-[10px] text-slate-500 uppercase font-black">Potencia Final</p>
                <p className="text-2xl font-black italic">
                  +45 HP <span className="text-primary tracking-tighter text-sm uppercase">Stage 2</span>
                </p>
              </div>
              <span className="material-symbols-outlined text-primary text-4xl animate-pulse">query_stats</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PerformanceTuning;
