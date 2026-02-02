const PorQueElegir = () => {
  const razones = [
    {
      icon: 'verified',
      titulo: 'Expertos Certificados',
      descripcion: 'Técnicos cualificados con dominio en electrónica de vehículos de alta gama.'
    },
    {
      icon: 'bolt',
      titulo: 'Respuesta Rápida',
      descripcion: 'Servicio ágil en Murcia para que recuperes la movilidad de tu vehículo cuanto antes.'
    },
    {
      icon: 'display_settings',
      titulo: 'Tecnología de Punta',
      descripcion: 'Utilizamos las mismas herramientas de programación que los concesionarios oficiales.'
    }
  ];

  return (
    <section className="py-24 px-6 bg-[#0a0a0a] relative overflow-hidden section-fade">
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 blur-[120px] rounded-full"></div>
      
      <div className="max-w-[1200px] mx-auto relative z-10">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <h2 className="text-3xl md:text-5xl font-black italic uppercase tracking-tighter leading-none break-words">
              ¿Por qué confiar en <span className="text-primary">Ecu Key</span> Murcia?
            </h2>
            <p className="text-slate-400 text-base md:text-lg break-words">
              Combinamos años de experiencia especializada en automoción con el hardware de programación más reciente para ofrecer resultados excepcionales.
            </p>
            
            <ul className="space-y-6">
              {razones.map((razon, index) => (
                <li key={index} className="flex items-start gap-4">
                  <span className="material-symbols-outlined text-primary bg-primary/10 p-2 rounded">
                    {razon.icon}
                  </span>
                  <div>
                    <h4 className="font-bold text-lg uppercase tracking-tight break-words">{razon.titulo}</h4>
                    <p className="text-slate-500 break-words">{razon.descripcion}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-4">
              <div 
                className="h-64 rounded-xl bg-cover bg-center border border-white/10"
                style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBe7rx4dFG8H7Vtv_9PK3UHNFDmK_xyC4qKhEwKvmI2x0XDrF8Uu6TRL7TZKwNHmT4wUhh2V22W-MkYUk6piUil_eKfBgnCIsmZbaKqoktJahqKJVnzFfkg3hkRVrP7tlmwjxKnoRxKRukGzcPXniNlOHaYXNx_maDygMeK4PHPPdp4VT-sbHqV7yR3fKt1K38AuLj5-w97XslKnnEJ--y4yX9Cr2bKwes7Pi0XzkSOolEhZlDTfppwzAZV42RrHJbNG--L7vfpI4UT')" }}
              />
              <div className="h-40 rounded-xl bg-primary flex flex-col items-center justify-center text-center p-6">
                <span className="text-4xl font-black italic">+500</span>
                <span className="text-xs font-bold uppercase tracking-widest">Llaves Programadas</span>
              </div>
            </div>
            <div className="space-y-4 pt-8">
              <div className="h-40 rounded-xl bg-[#1c1c1c] flex flex-col items-center justify-center text-center p-6 border border-white/5">
                <span className="text-4xl font-black italic text-primary">100%</span>
                <span className="text-xs font-bold uppercase tracking-widest text-slate-500">Satisfacción</span>
              </div>
              <div 
                className="h-64 rounded-xl bg-cover bg-center border border-white/10"
                style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBiuxJYFS6pk5-MJ70ojlLCkGJlclEKGVccD_tnXQ14StMg4LT3Wa0bnCEOBheoFvK2t6sR8iqvkKP_y5JoEzmlRrIOBI1Cxg1qT2_IihzO0JHIJ_kGXAqhU6O7QJw_tqfKuC7l7x6f5A4xFJkAppabf_BiJ0heSgepZjhJ7fN76qvy_ta2QbdejLnWWdIHdWKxxtnGhJrqSeRfqYnNYrwV9ZBmOHXjIvkGT9O5QcOorsY92OTnnWkPtFS_7pOMsjqNxRhTadj8w5N3')" }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PorQueElegir;



