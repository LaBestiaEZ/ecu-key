const ServiciosHero = () => {
  return (
    <section className="relative min-h-[20vh] md:min-h-[40vh] flex items-center justify-center overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center" 
        style={{
          backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuAURejaKaoreF48VWb-e1I86GLEa2mQxERmOfVXN3rDcbsscV412E5tU4j5XBOCpNc_DDjVyT4kbF_0hPP0eI_9ut3RvtQYrv-EpvcbooovHV8NQOnbFGxR6gnAxNbKodDV2r5Xs4nGPUluyT5yXQi7hRtN_wKaA7__EKTlQHXwp7hlbTs3rh4y50Cp3i0KBCKwVChwt7TWZKr78bpWow2ysQtkkvFnuCSefr_NJG7mDbvdVKVeoeMwx-oQzgfKwhn7TplrQKTniYFU')"
        }}
      ></div>
      <div className="absolute inset-0" style={{ background: 'linear-gradient(rgba(18, 18, 18, 0.4) 0%, rgba(18, 18, 18, 0.95) 100%)' }} aria-hidden="true" />
      
      <div className="relative z-10 max-w-[1200px] px-6 w-full grid md:grid-cols-2 gap-12">
        <div className="space-y-6 text-center md:text-left">
          
          <h1 className="text-4xl md:text-7xl font-black italic uppercase tracking-tighter leading-[0.9] text-white break-words">
            Nuestros <span className="text-primary">Servicios</span>
          </h1>
          
          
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

export default ServiciosHero;
