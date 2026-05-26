const ServiciosHero = () => {
  return (
    <section className="relative min-h-[60vh] flex items-center justify-center pt-20 overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center" 
        style={{
          backgroundImage: "linear-gradient(rgba(0,0,0,0.7), rgba(10,10,10,1)), url('https://lh3.googleusercontent.com/aida-public/AB6AXuAURejaKaoreF48VWb-e1I86GLEa2mQxERmOfVXN3rDcbsscV412E5tU4j5XBOCpNc_DDjVyT4kbF_0hPP0eI_9ut3RvtQYrv-EpvcbooovHV8NQOnbFGxR6gnAxNbKodDV2r5Xs4nGPUluyT5yXQi7hRtN_wKaA7__EKTlQHXwp7hlbTs3rh4y50Cp3i0KBCKwVChwt7TWZKr78bpWow2ysQtkkvFnuCSefr_NJG7mDbvdVKVeoeMwx-oQzgfKwhn7TplrQKTniYFU')"
        }}
      ></div>
      <div className="relative z-10 text-center px-6">
        <div className="inline-block bg-primary px-4 py-1 mb-6">
          <span className="text-[10px] font-black uppercase tracking-[0.3em] text-white italic">
            Elite Automotive Solutions
          </span>
        </div>
        <h1 className="text-3xl sm:text-5xl md:text-8xl font-black italic uppercase tracking-tight md:tracking-tighter leading-tight hero-text-shadow break-words whitespace-normal text-white">
          Servicios de
          <br />
          <span className="text-primary inline-block whitespace-normal">Alto Rendimiento</span>
        </h1>
      </div>
      <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-background-dark to-transparent"></div>
    </section>
  );
};

export default ServiciosHero;
