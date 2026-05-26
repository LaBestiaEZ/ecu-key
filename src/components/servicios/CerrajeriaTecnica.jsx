const CerrajeriaTecnica = () => {
  const servicios = [
    {
      imagen: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBe7rx4dFG8H7Vtv_9PK3UHNFDmK_xyC4qKhEwKvmI2x0XDrF8Uu6TRL7TZKwNHmT4wUhh2V22W-MkYUk6piUil_eKfBgnCIsmZbaKqoktJahqKJVnzFfkg3hkRVrP7tlmwjxKnoRxKRukGzcPXniNlOHaYXNx_maDygMeK4PHPPdp4VT-sbHqV7yR3fKt1K38AuLj5-w97XslKnnEJ--y4yX9Cr2bKwes7Pi0XzkSOolEhZlDTfppwzAZV42RrHJbNG--L7vfpI4UT',
      icono: 'content_copy',
      titulo: 'Duplicado de Llaves',
      descripcion: 'Copiado exacto con tallado láser de alta precisión para todas las marcas premium.',
      alt: 'Duplicado de llaves de alta gama'
    },
    {
      imagen: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDkGFWlPxm77-QDVpATxS1EQIZnG2x3MpHCtx0BVYTNDBIlDgsggm7IXQq4OuHUAwUHHsOMuV8jac4Q8-qNAQ68vuj-xVRnB4pXk5kRxz07Bd1cksvdyG7waa_BmxGbnLc2Q8F5TyQNpYWAj2ZUyqF-TRNOJR4Wn9AEASSJOGyPLXoDNLP2FZ-9yRlTCzb2un66RQAlr8c5BXFd2YNuy3j9mjmJsxD9gPeuB3PwaFhpzCvQeJk_RX5De3Tbaho1cQfoPgIIOoC_F8r0',
      icono: 'contactless',
      titulo: 'Smart Keys',
      descripcion: 'Programación de sistemas keyless y llaves inteligentes de última generación.',
      alt: 'Modern Smart Key'
    },
    {
      imagen: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCNhHdlVL2PVyBY3KgHDoROS8v9knIlkgnMiEQBK7mTaOyixeUclp_hEhnJoi9PH3zaVx14Kia-yhOPA0r7rKdvjOX-rnTaGYxHKFgD16hTy7WQ1LmCgQdtwqNoETAD1qD0qcboDvmgsKkUklwon03lreP30lVbazHe7cmqIt0ZPCARRjTLOZ6NNIfSbkCkQpOg3hjBvj8QKfvbfVQxNfKxa_XD_pMQOuKs4PFXy4nYNV_cxXJ1z1NbCMH-tBKcj2M08MyA2i-Nuh1j',
      icono: 'build',
      titulo: 'Reparación de Mandos',
      descripcion: 'Restauración completa de circuitos, carcasas y botoneras con garantía oficial.',
      alt: 'Reparación de mandos'
    }
  ];

  return (
    <section className="py-24 px-6 bg-background-dark section-fade-bottom">
      <div className="max-w-[1200px] mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-20">
          <div className="max-w-2xl">
            <h2 className="text-3xl sm:text-4xl md:text-6xl font-black italic uppercase tracking-tight md:tracking-tighter leading-tight mb-4 break-words whitespace-normal">
              Cerrajería <span className="text-primary inline-block whitespace-normal">Técnica</span>
            </h2>
            <p className="text-slate-400 text-lg">
              Soluciones de seguridad avanzada con precisión de concesionario y acabados de lujo.
            </p>
          </div>
          <div className="h-1 flex-1 bg-gradient-to-r from-primary to-transparent mb-4 hidden md:block"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {servicios.map((servicio, index) => (
            <div key={index} className="white-key-card rounded-2xl overflow-hidden group">
              <div className="h-64 overflow-hidden">
                <img
                  alt={servicio.alt}
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 scale-110 group-hover:scale-100"
                  loading="lazy"
                  decoding="async"
                  src={servicio.imagen}
                />
              </div>
              <div className="p-8">
                <div className="text-primary mb-4">
                  <span className="material-symbols-outlined text-4xl">{servicio.icono}</span>
                </div>
                <h3 className="text-black text-2xl font-black italic uppercase tracking-tight mb-3">
                  {servicio.titulo}
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed mb-6">
                  {servicio.descripcion}
                </p>
                <a 
                  href={index === 0 ? '/servicios/reprogramacion-llaves' : '/servicios'} 
                  className="text-primary font-black text-xs uppercase tracking-widest flex items-center gap-2 group/btn"
                >
                  Saber más{' '}
                  <span className="material-symbols-outlined text-sm group-hover/btn:translate-x-1 transition-transform">
                    arrow_forward
                  </span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CerrajeriaTecnica;
