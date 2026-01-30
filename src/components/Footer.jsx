import logo from '../assets/logo.svg';

const Footer = () => {
  return (
    <footer className="bg-black py-16 px-6" id="contacto">
            <div className="max-w-[1200px] mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
                <div className="col-span-1 md:col-span-2 space-y-6">
                    <div className="flex items-center gap-3">
                        <div className="size-6 text-primary">
                            <img src={logo} alt="Ecu Key Murcia Logo" className="w-full h-full" />
                        </div>
                        <h2 className="text-xl font-black uppercase italic">Ecu Key <span className="text-primary">Murcia</span>
                        </h2>
                    </div>
                    <p className="text-slate-500 max-w-sm">Centro líder en cerrajería automotriz y reprogramación ECU en
                        Murcia. Especialistas en rendimiento y seguridad para vehículos europeos y nacionales.</p>
                    <div className="flex flex-col gap-4">
                        <div className="flex gap-4 items-center">
                            <span className="material-symbols-outlined text-primary">phone</span>
                            <span className="font-bold">+34 611 437 552</span>
                        </div>
                        <div className="flex gap-4 items-center">
                            <span className="material-symbols-outlined text-primary">mail</span>
                            <span className="font-bold">info@ecu-key.es</span>
                        </div>
                    </div>
                </div>
                <div className="space-y-4">
                    <h4 className="font-black uppercase tracking-widest text-sm text-primary">Ubicación</h4>
                    <p className="text-slate-500">Servicio a domicilio<br />Murcia, España</p>
                    <div className="w-full h-32 rounded-lg overflow-hidden border border-white/10">
                       <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d50315.52789631474!2d-1.1578863833751993!3d37.98365174924122!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd6381f8d5928c7f%3A0xd627129b38c4ab9a!2sMurcia!5e0!3m2!1ses!2ses!4v1769773386165!5m2!1ses!2ses"  style={{ border: 0 }}  loading="lazy" referrerPolicy="no-referrer-when-downgrade"></iframe>
                       
                    </div>
                </div>
                <div className="space-y-4">
                    <h4 className="font-black uppercase tracking-widest text-sm text-primary">Horario</h4>
                    <ul className="text-slate-500 space-y-2">
                        <li className="flex justify-between"><span>Lun - Vie:</span> <span>09:00 - 19:00</span></li>
                        <li className="flex justify-between"><span>Sáb:</span> <span>10:00 - 14:00</span></li>
                        <li className="flex justify-between"><span>Dom:</span> <span className="text-primary/50">Cerrado</span>
                        </li>
                    </ul>
                </div>
            </div>
            <div
                className="max-w-[1200px] mx-auto mt-16 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-bold text-slate-600 uppercase tracking-widest">
                <p>© 2026 ECU KEY MURCIA. TODOS LOS DERECHOS RESERVADOS.</p>
                <div className="flex gap-6">
                    <a className="hover:text-primary transition-colors" href="#">Política de Privacidad</a>
                    <a className="hover:text-primary transition-colors" href="#">Términos de Servicio</a>
                </div>
            </div>
        </footer>
  );
};

export default Footer;
