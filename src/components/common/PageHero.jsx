const PageHero = ({ badge, title, titleHighlight, description }) => {
  return (
    <section className="relative pt-20 pb-12 px-6 mb-8">
      <div className="max-w-[1200px] mx-auto">
        <div className="inline-flex items-center gap-2 bg-primary/20 border border-primary/30 px-4 py-1.5 rounded-full text-[11px] font-black uppercase tracking-[0.2em] mb-6 text-primary">
          {badge}
        </div>
        <h1 className="text-4xl sm:text-5xl md:text-7xl font-black italic uppercase tracking-tight md:tracking-tighter leading-tight md:leading-none mb-4 break-words whitespace-normal">
          {title} <span className="text-primary drop-shadow-[0_5px_15px_rgba(242,13,13,0.3)] inline-block whitespace-normal">{titleHighlight}</span>
        </h1>
        <p className="text-slate-400 text-lg md:text-xl font-light max-w-2xl">
          {description}
        </p>
      </div>
    </section>
  );
};

export default PageHero;
