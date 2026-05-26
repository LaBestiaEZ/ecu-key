const PerformanceTuning = () => {
  return (
    <section className="py-24 px-6 bg-[#0d0d0d] relative overflow-hidden section-fade">
      <div className="absolute top-0 right-0 w-1/2 h-full opacity-20 pointer-events-none">
        <img
          alt="Engine bay detail"
          className="w-full h-full object-cover"
          loading="lazy"
          decoding="async"
          src="https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=1200&h=800&fit=crop"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0d0d0d] via-transparent to-transparent"></div>
      </div>

      <div className="max-w-[1200px] mx-auto relative z-10">
        <div className="mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-6xl font-black italic uppercase tracking-tight md:tracking-tighter leading-tight mb-4 break-words whitespace-normal">
            Performance <span className="text-primary inline-block whitespace-normal">Tuning</span>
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
              
            </div>
          </div>

          <div className="bg-black/50 backdrop-blur-md border border-white/10 p-8 rounded-3xl relative overflow-hidden">
            <div className="absolute top-4 left-6 flex gap-2">
              <div className="size-2 rounded-full bg-red-500"></div>
              <div className="size-2 rounded-full bg-yellow-500"></div>
              <div className="size-2 rounded-full bg-green-500"></div>
            </div>
            
            <div className="mt-8">
              <div className="flex items-center justify-between mb-6">
                <h4 className="text-xs font-bold uppercase text-slate-400">Curva de Potencia y Par Comparativa</h4>
                <div className="flex gap-4 text-[9px] font-bold uppercase">
                  <div className="flex items-center gap-1.5">
                    <div className="w-3 h-1 bg-slate-500 rounded"></div>
                    <span className="text-slate-500">Stock (CV)</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <div className="w-3 h-[2px] bg-slate-500 border-dashed"></div>
                    <span className="text-slate-500">Stock (Nm)</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <div className="w-3 h-1 bg-primary rounded"></div>
                    <span className="text-primary">Stage 2 (CV)</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <div className="w-3 h-[2px] bg-primary border-dashed"></div>
                    <span className="text-primary">Stage 2 (Nm)</span>
                  </div>
                </div>
              </div>

              <div className="relative h-80">
                {/* Grid de fondo */}
                <div className="absolute inset-0">
                  {[...Array(5)].map((_, i) => (
                    <div 
                      key={i} 
                      className="absolute w-full border-t border-white/5" 
                      style={{ bottom: `${(i + 1) * 20}%` }}
                    />
                  ))}
                </div>

                {/* SVG con las curvas */}
                <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                  <defs>
                    <linearGradient id="stockGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" style={{ stopColor: '#64748b', stopOpacity: 0.3 }} />
                      <stop offset="100%" style={{ stopColor: '#64748b', stopOpacity: 0 }} />
                    </linearGradient>
                    <linearGradient id="tunedGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" style={{ stopColor: '#ed0d0d', stopOpacity: 0.4 }} />
                      <stop offset="100%" style={{ stopColor: '#ed0d0d', stopOpacity: 0 }} />
                    </linearGradient>
                  </defs>
                  
                  {(() => {
                    const data = [
                      { stockCv: 56,  stockPar: 240, tunedCv: 75,  tunedPar: 320 },    // 1.5k
                      { stockCv: 84,  stockPar: 310, tunedCv: 117, tunedPar: 430 },    // 1.75k
                      { stockCv: 115, stockPar: 370, tunedCv: 158, tunedPar: 510 },    // 2k
                      { stockCv: 137, stockPar: 390, tunedCv: 189, tunedPar: 540 },    // 2.25k
                      { stockCv: 152, stockPar: 390, tunedCv: 213, tunedPar: 550 },    // 2.5k
                      { stockCv: 165, stockPar: 385, tunedCv: 228, tunedPar: 545 },    // 2.75k
                      { stockCv: 175, stockPar: 375, tunedCv: 238, tunedPar: 535 },    // 3k
                      { stockCv: 183, stockPar: 360, tunedCv: 245, tunedPar: 520 },    // 3.25k
                      { stockCv: 187, stockPar: 340, tunedCv: 248, tunedPar: 500 },    // 3.5k
                      { stockCv: 186, stockPar: 320, tunedCv: 247, tunedPar: 475 },    // 3.75k
                      { stockCv: 184, stockPar: 295, tunedCv: 243, tunedPar: 445 },    // 4k
                      { stockCv: 178, stockPar: 270, tunedCv: 235, tunedPar: 410 },    // 4.25k
                      { stockCv: 168, stockPar: 240, tunedCv: 223, tunedPar: 370 },    // 4.5k
                      { stockCv: 155, stockPar: 210, tunedCv: 205, tunedPar: 325 },    // 4.75k
                      { stockCv: 140, stockPar: 180, tunedCv: 185, tunedPar: 280 }     // 5k
                    ];
                    
                    const maxValueCv = 250;
                    const maxValuePar = 600;
                    const width = 100;
                    const height = 100;
                    const segmentWidth = width / (data.length - 1);
                    
                    // Crear paths para curvas de potencia (CV)
                    const stockCvPath = data.map((point, i) => {
                      const x = i * segmentWidth;
                      const y = height - (point.stockCv / maxValueCv * height);
                      return `${i === 0 ? 'M' : 'L'} ${x} ${y}`;
                    }).join(' ');
                    
                    const tunedCvPath = data.map((point, i) => {
                      const x = i * segmentWidth;
                      const y = height - (point.tunedCv / maxValueCv * height);
                      return `${i === 0 ? 'M' : 'L'} ${x} ${y}`;
                    }).join(' ');
                    
                    // Crear paths para curvas de par
                    const stockParPath = data.map((point, i) => {
                      const x = i * segmentWidth;
                      const y = height - (point.stockPar / maxValuePar * height);
                      return `${i === 0 ? 'M' : 'L'} ${x} ${y}`;
                    }).join(' ');
                    
                    const tunedParPath = data.map((point, i) => {
                      const x = i * segmentWidth;
                      const y = height - (point.tunedPar / maxValuePar * height);
                      return `${i === 0 ? 'M' : 'L'} ${x} ${y}`;
                    }).join(' ');
                    
                    // Áreas bajo las curvas CV
                    const stockCvAreaPath = stockCvPath + ` L ${width} ${height} L 0 ${height} Z`;
                    const tunedCvAreaPath = tunedCvPath + ` L ${width} ${height} L 0 ${height} Z`;
                    
                    return (
                      <>
                        {/* Área stock CV */}
                        <path
                          d={stockCvAreaPath}
                          fill="url(#stockGradient)"
                          vectorEffect="non-scaling-stroke"
                        />
                        
                        {/* Línea stock CV */}
                        <path
                          d={stockCvPath}
                          fill="none"
                          stroke="#64748b"
                          strokeWidth="0.3"
                          vectorEffect="non-scaling-stroke"
                        />
                        
                        {/* Área tuned CV */}
                        <path
                          d={tunedCvAreaPath}
                          fill="url(#tunedGradient)"
                          vectorEffect="non-scaling-stroke"
                        />
                        
                        {/* Línea tuned CV */}
                        <path
                          d={tunedCvPath}
                          fill="none"
                          stroke="#ed0d0d"
                          strokeWidth="0.4"
                          vectorEffect="non-scaling-stroke"
                          className="drop-shadow-[0_0_8px_rgba(237,13,13,0.6)]"
                        />
                        
                        {/* Línea stock Par (punteada) */}
                        <path
                          d={stockParPath}
                          fill="none"
                          stroke="#94a3b8"
                          strokeWidth="0.4"
                          strokeDasharray="4,3"
                          vectorEffect="non-scaling-stroke"
                          opacity="0.9"
                        />
                        
                        {/* Línea tuned Par (punteada) */}
                        <path
                          d={tunedParPath}
                          fill="none"
                          stroke="#ff4444"
                          strokeWidth="0.5"
                          strokeDasharray="4,3"
                          vectorEffect="non-scaling-stroke"
                          opacity="0.9"
                        />
                        
                        {/* Puntos en la curva tuned CV */}
                        {data.map((point, i) => {
                          const x = i * segmentWidth;
                          const y = height - (point.tunedCv / maxValueCv * height);
                          return (
                            <circle
                              key={i}
                              cx={x}
                              cy={y}
                              r="0.4"
                              fill="#ed0d0d"
                              className="drop-shadow-[0_0_4px_rgba(237,13,13,0.8)]"
                            />
                          );
                        })}
                      </>
                    );
                  })()}
                </svg>

                {/* Etiquetas RPM */}
                <div className="absolute -bottom-6 left-0 right-0 flex justify-between">
                  {['1.5k', '2k', '2.5k', '3k', '3.5k', '4k', '4.5k', '5k'].map((rpm, i) => (
                    <span key={i} className="text-[9px] font-bold text-slate-600 uppercase tracking-wider">
                      {rpm}
                    </span>
                  ))}
                </div>
              </div>
              
              <div className="mt-8 text-center text-[10px] font-bold text-slate-600 uppercase tracking-wider">
                RPM
              </div>
            </div>
            
            <div className="mt-6 pt-6 border-t border-white/5 grid grid-cols-2 gap-6">
              <div className="space-y-3">
                <p className="text-[9px] text-slate-400 uppercase font-black mb-2">Potencia (CV)</p>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-[9px] text-slate-500 uppercase font-black mb-1">Stock</p>
                    <p className="text-lg font-black italic text-slate-400">186 HP</p>
                  </div>
                  <div>
                    <p className="text-[9px] text-slate-500 uppercase font-black mb-1">Stage 2</p>
                    <p className="text-lg font-black italic text-primary">248 HP</p>
                  </div>
                  <div>
                    <p className="text-[9px] text-slate-500 uppercase font-black mb-1">Ganancia</p>
                    <p className="text-lg font-black italic text-green-400">+33%</p>
                  </div>
                </div>
              </div>
              <div className="space-y-3">
                <p className="text-[9px] text-slate-400 uppercase font-black mb-2">Par Motor (Nm)</p>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-[9px] text-slate-500 uppercase font-black mb-1">Stock</p>
                    <p className="text-lg font-black italic text-slate-400">390 Nm</p>
                  </div>
                  <div>
                    <p className="text-[9px] text-slate-500 uppercase font-black mb-1">Stage 2</p>
                    <p className="text-lg font-black italic text-primary">550 Nm</p>
                  </div>
                  <div>
                    <p className="text-[9px] text-slate-500 uppercase font-black mb-1">Ganancia</p>
                    <p className="text-lg font-black italic text-green-400">+41%</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PerformanceTuning;
