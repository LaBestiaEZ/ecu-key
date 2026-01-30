const ServicioCard = ({ icon, titulo, descripcion, logos, variant = 'default' }) => {
  return (
    <div className="group relative bg-white dark:bg-card-dark border-2 border-zinc-200 dark:border-border-dark p-6 rounded-2xl hover:border-primary transition-all cursor-pointer overflow-hidden shadow-sm">
      <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 -mr-10 -mt-10 rounded-full group-hover:bg-primary/10 transition-colors"></div>
      <div className="relative">
        <div className="flex justify-between items-start mb-4">
          <span className="material-symbols-outlined text-primary text-4xl">{icon}</span>
          {logos && (
            <div className="flex gap-1 opacity-60">
              {logos.map((logo, index) => (
                <img 
                  key={index}
                  alt="Brand logo" 
                  className="w-5 h-5 grayscale group-hover:grayscale-0 transition-all" 
                  src={logo}
                />
              ))}
            </div>
          )}
        </div>
        <h4 className="text-xl font-black mb-2">{titulo}</h4>
        <p className="text-sm text-slate-500 dark:text-zinc-400 mb-6">{descripcion}</p>
        {variant === 'primary' ? (
          <button className="w-full bg-primary text-white py-3 rounded-xl text-sm font-bold transition-all shadow-md">
            Seleccionar Servicio
          </button>
        ) : (
          <button className="w-full bg-slate-100 dark:bg-zinc-800 hover:bg-primary hover:text-white dark:hover:bg-primary py-3 rounded-xl text-sm font-bold transition-all">
            Seleccionar Servicio
          </button>
        )}
      </div>
    </div>
  );
};

const ServicioMiniCard = ({ icon, titulo, descripcion }) => {
  return (
    <div className="bg-white dark:bg-card-dark border border-zinc-200 dark:border-border-dark p-5 rounded-xl hover:border-primary/50 transition-all cursor-pointer">
      <span className="material-symbols-outlined text-primary text-3xl mb-3">{icon}</span>
      <h4 className="text-lg font-bold mb-1">{titulo}</h4>
      <p className="text-sm text-slate-500 dark:text-zinc-400 mb-4">{descripcion}</p>
      <button className="w-full border border-zinc-200 dark:border-border-dark hover:bg-zinc-100 dark:hover:bg-zinc-800 py-2 rounded-lg text-xs font-semibold">
        Configurar Cita
      </button>
    </div>
  );
};

const Opinion = ({ texto, nombre, vehiculo, avatar }) => {
  return (
    <div className="bg-white dark:bg-card-dark p-4 rounded-xl border border-zinc-200 dark:border-border-dark italic text-sm">
      <p className="mb-3">"{texto}"</p>
      <div className="flex items-center gap-3 not-italic">
        <div 
          className="w-8 h-8 rounded-full bg-slate-300" 
          style={{ backgroundImage: `url('${avatar}')`, backgroundSize: 'cover' }}
        />
        <div>
          <p className="font-bold text-xs">{nombre}</p>
          <p className="text-[10px] text-zinc-500">{vehiculo}</p>
        </div>
      </div>
    </div>
  );
};

const CalendarioCitas = () => {
  return (
    <div className="sticky top-24 space-y-6">
      <div className="bg-white dark:bg-card-dark border border-zinc-200 dark:border-border-dark rounded-2xl overflow-hidden shadow-2xl shadow-primary/5">
        <div className="bg-primary p-4 text-white">
          <h3 className="text-lg font-bold flex items-center gap-2">
            <span className="material-symbols-outlined">calendar_today</span>
            Reservar Cita
          </h3>
          <p className="text-xs opacity-80">Elige tu horario en menos de 2 minutos</p>
        </div>
        
        <div className="p-6 space-y-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="font-bold">Octubre 2023</span>
              <div className="flex gap-2">
                <button className="p-1 hover:bg-slate-100 dark:hover:bg-zinc-800 rounded">
                  <span className="material-symbols-outlined">chevron_left</span>
                </button>
                <button className="p-1 hover:bg-slate-100 dark:hover:bg-zinc-800 rounded">
                  <span className="material-symbols-outlined">chevron_right</span>
                </button>
              </div>
            </div>
            
            <div className="grid grid-cols-7 gap-1 text-center text-[10px] font-bold text-zinc-500 mb-2">
              <span>LUN</span><span>MAR</span><span>MIÉ</span><span>JUE</span><span>VIE</span><span>SÁB</span><span>DOM</span>
            </div>
            
            <div className="grid grid-cols-7 gap-1">
              <button className="aspect-square text-sm flex items-center justify-center rounded-lg text-zinc-500 opacity-20">28</button>
              <button className="aspect-square text-sm flex items-center justify-center rounded-lg text-zinc-500 opacity-20">29</button>
              <button className="aspect-square text-sm flex items-center justify-center rounded-lg text-zinc-500 opacity-20">30</button>
              <button className="aspect-square text-sm flex items-center justify-center rounded-lg hover:bg-slate-100 dark:hover:bg-zinc-800">1</button>
              <button className="aspect-square text-sm flex items-center justify-center rounded-lg hover:bg-slate-100 dark:hover:bg-zinc-800">2</button>
              <button className="aspect-square text-sm flex items-center justify-center rounded-lg hover:bg-slate-100 dark:hover:bg-zinc-800">3</button>
              <button className="aspect-square text-sm flex items-center justify-center rounded-lg hover:bg-slate-100 dark:hover:bg-zinc-800">4</button>
              <button className="aspect-square text-sm flex items-center justify-center rounded-lg bg-primary text-white font-bold ring-4 ring-primary/20">5</button>
              <button className="aspect-square text-sm flex items-center justify-center rounded-lg hover:bg-slate-100 dark:hover:bg-zinc-800">6</button>
              <button className="aspect-square text-sm flex items-center justify-center rounded-lg hover:bg-slate-100 dark:hover:bg-zinc-800">7</button>
              <button className="aspect-square text-sm flex items-center justify-center rounded-lg hover:bg-slate-100 dark:hover:bg-zinc-800">8</button>
              <button className="aspect-square text-sm flex items-center justify-center rounded-lg hover:bg-slate-100 dark:hover:bg-zinc-800">9</button>
              <button className="aspect-square text-sm flex items-center justify-center rounded-lg hover:bg-slate-100 dark:hover:bg-zinc-800">10</button>
              <button className="aspect-square text-sm flex items-center justify-center rounded-lg hover:bg-slate-100 dark:hover:bg-zinc-800">11</button>
            </div>
          </div>
          
          <div className="space-y-3">
            <p className="text-sm font-bold">Seleccionar Hora</p>
            <div className="grid grid-cols-2 gap-2">
              <button className="py-2 text-xs border border-primary text-primary bg-primary/5 rounded-lg font-bold">09:00 AM</button>
              <button className="py-2 text-xs border border-zinc-200 dark:border-border-dark hover:border-primary rounded-lg">11:30 AM</button>
              <button className="py-2 text-xs border border-zinc-200 dark:border-border-dark hover:border-primary rounded-lg">14:00 PM</button>
              <button className="py-2 text-xs border border-zinc-200 dark:border-border-dark hover:border-primary rounded-lg">16:30 PM</button>
            </div>
          </div>
          
          <div className="space-y-4">
            <div className="space-y-2">
              <label className="text-xs font-medium text-zinc-500">Tu Vehículo (Marca/Modelo)</label>
              <input 
                className="w-full bg-slate-50 dark:bg-background-dark border-zinc-200 dark:border-border-dark rounded-lg text-sm px-4 py-2 focus:ring-primary focus:border-primary" 
                placeholder="Ej. Volkswagen Golf MK7" 
                type="text"
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-medium text-zinc-500">Número de Teléfono</label>
              <input 
                className="w-full bg-slate-50 dark:bg-background-dark border-zinc-200 dark:border-border-dark rounded-lg text-sm px-4 py-2 focus:ring-primary focus:border-primary" 
                placeholder="+34 000 000 000" 
                type="tel"
              />
            </div>
          </div>
          
          <button className="w-full bg-primary text-white py-4 rounded-xl font-black text-lg shadow-xl shadow-primary/30 hover:scale-[1.02] active:scale-95 transition-all">
            CONFIRMAR CITA
          </button>
          
          <p className="text-[10px] text-center text-zinc-500">
            Al reservar, aceptas nuestros Términos de Servicio.
          </p>
        </div>
      </div>
      
      <div className="bg-white dark:bg-card-dark border border-zinc-200 dark:border-border-dark rounded-xl p-4">
        <p className="text-xs font-bold mb-3 text-center uppercase tracking-widest text-zinc-500">
          Conecta con Nosotros
        </p>
        <div className="flex justify-center gap-6">
          <a className="text-zinc-400 hover:text-primary transition-colors" href="#">
            <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c.796 0 1.441.645 1.441 1.44s-.645 1.44-1.441 1.44c-.795 0-1.439-.645-1.439-1.44s.644-1.44 1.439-1.44z"></path>
            </svg>
          </a>
          <a className="text-zinc-400 hover:text-primary transition-colors" href="#">
            <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
              <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.469h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.469h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"></path>
            </svg>
          </a>
          <a className="text-zinc-400 hover:text-primary transition-colors" href="#">
            <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
              <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1.04-.1z"></path>
            </svg>
          </a>
        </div>
      </div>
    </div>
  );
};

export { ServicioCard, ServicioMiniCard, Opinion, CalendarioCitas };
