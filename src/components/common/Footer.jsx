import logo from '../../assets/logo.svg';

const Footer = () => {
  return (
    <footer className="bg-black pt-16 pb-5 md:pt-16 md:pb-10 px-6" id="contacto">
            <div className="max-w-[1200px] mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
                <div className="col-span-1 md:col-span-2 space-y-6">
                    <div className="flex items-center gap-3">
                        <div className="size-8 text-primary">
                            <img src={logo} alt="Ecu Key Murcia Logo" className="w-full h-full" />
                        </div>
                        <h2 className="text-xl font-black uppercase italic">Ecu Key <span className="text-primary">Murcia</span>
                        </h2>
                    </div>
                    <p className="text-slate-300 max-w-sm">Centro líder en cerrajería automotriz y reprogramación ECU en
                        Murcia. Especialistas en rendimiento y seguridad para vehículos europeos y nacionales.</p>
                    <div className="flex flex-col gap-4">
                        <a href="tel:+34611437552" className="flex gap-4 items-center hover:text-primary transition-colors group">
                            <span className="material-symbols-outlined text-primary">phone</span>
                            <span className="font-bold group-hover:underline">+34 611 437 552</span>
                        </a>
                        <a href="mailto:franciscojosehidalgo.corbalan@gmail.es" className="flex gap-4 items-center hover:text-primary transition-colors group">
                            <span className="material-symbols-outlined text-primary">mail</span>
                            <span className="font-bold group-hover:underline">info@ecu-key.es</span>
                        </a>
                    </div>
                    <div className="flex gap-6 pt-2">
                        <a 
                            href="https://wa.me/34611437552" 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="w-12 h-12 md:w-10 md:h-10 rounded-full bg-white/5 flex items-center justify-center transition-all group"
                            aria-label="WhatsApp"
                        >
                            <svg className="w-5 h-5 fill-current text-slate-400 group-hover:text-primary transition-colors" viewBox="0 0 24 24">
                                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                            </svg>
                        </a>
                        <a 
                            href="https://instagram.com/ecukey.murcia" 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="w-12 h-12 md:w-10 md:h-10 rounded-full bg-white/5 flex items-center justify-center transition-all group"
                            aria-label="Instagram"
                        >
                            <svg className="w-5 h-5 fill-current text-slate-400 group-hover:text-primary transition-colors" viewBox="0 0 24 24">
                                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                            </svg>
                        </a>
                        <a 
                            href="https://tiktok.com/@ecukey.murcia" 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="w-12 h-12 md:w-10 md:h-10 rounded-full bg-white/5 flex items-center justify-center transition-all group"
                            aria-label="TikTok"
                        >
                            <svg className="w-5 h-5 fill-current text-slate-400 group-hover:text-primary transition-colors" viewBox="0 0 24 24">
                                <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-5.2 1.74 2.89 2.89 0 012.31-4.64 2.93 2.93 0 01.88.13V9.4a6.84 6.84 0 00-1-.05A6.33 6.33 0 005 20.1a6.34 6.34 0 0010.86-4.43v-7a8.16 8.16 0 004.77 1.52v-3.4a4.85 4.85 0 01-1.04-.1z"/>
                            </svg>
                        </a>
                    </div>
                </div>
                <div className="space-y-4">
                    <h4 className="font-black uppercase tracking-widest text-sm text-primary">Ubicación</h4>
                    <p className="text-slate-300">Servicio a domicilio<br />Murcia, España</p>
                   
                    <div className="w-full h-48 rounded-lg overflow-hidden border border-white/10">
                       <iframe 
                         src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d127674.18625098077!2d0!3d0!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x86fd897706e355a1%3A0x384abc16ac9c124!2sHCC%20Cerrajer%C3%ADa%20Automotriz!5e0!3m2!1ses!2ses!4v1769889582491!5m2!1ses!2ses"
                         className="w-full h-full"
                         style={{ border: 0 }}  
                         allowFullScreen="" 
                         loading="lazy" 
                         referrerPolicy="no-referrer-when-downgrade"
                         title="HCC Cerrajería Automotriz - Ecu Key Murcia"
                       ></iframe>
                    </div>
                </div>
                <div className="space-y-4 gap-4 flex flex-col">
                    <div>
                        <h4 className="font-black uppercase tracking-widest text-sm text-primary mb-4">Horario</h4>
                        <ul className="text-slate-300 space-y-1">
                            <li className="flex justify-between"><span>Lun - Jue:</span> <span>08:00 - 20:00</span></li>
                            <li className="flex justify-between"><span>Vie - Sáb:</span> <span>08:00 - 17:00</span></li>
                            <li className="flex justify-between"><span>Dom:</span> <span className="text-primary/90">Cerrado</span>
                            </li>
                        </ul>
                    </div>
                    
                    <div>
                         <h4 className="font-black uppercase tracking-widest text-sm text-primary mb-4">Información</h4>
                        <ul className="text-slate-300 space-y-1">
                            <li><a className="hover:text-primary transition-colors" href="#">Aviso legal</a></li>
                            <li><a className="hover:text-primary transition-colors" href="#">Política de privacidad</a></li>
                            <li><a className="hover:text-primary transition-colors" href="#">Política de cookies</a></li>
                            <li><a className="hover:text-primary transition-colors" href="#">Gestionar consentimiento</a></li>
                        </ul>
                    </div>
                </div>
            </div>
            
            <div className="max-w-[1200px] mx-auto mt-10 pt-8 border-t border-white/5 flex items-center text-slate-400 uppercase ">
                <p className="text-center w-full text-[11px] md:text-xs leading-tight whitespace-nowrap">© 2026 | ECU-KEY | TODOS LOS DERECHOS RESERVADOS</p>
            </div>
        </footer>
  );
};

export default Footer;
