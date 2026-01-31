import Card from '../common/Card';

const ContactoInfo = () => {
  return (
    <div className="space-y-8">
      {/* Contact Methods */}
      <Card className="p-8 space-y-6">
        <h3 className="text-2xl font-bold uppercase italic border-l-4 border-primary pl-4">
          Información de Contacto
        </h3>
        
        <a href="tel:+34611437552" className="flex items-start gap-4 p-4 rounded-xl hover:bg-white/5 transition-all group">
          <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary transition-colors">
            <span className="material-symbols-outlined text-primary group-hover:text-white transition-colors">
              phone
            </span>
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-1">Teléfono</p>
            <p className="text-lg font-bold group-hover:text-primary transition-colors">+34 611 437 552</p>
            <p className="text-xs text-slate-500">Disponible 24/7</p>
          </div>
        </a>

        <a href="mailto:info@ecu-key.es" className="flex items-start gap-4 p-4 rounded-xl hover:bg-white/5 transition-all group">
          <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary transition-colors">
            <span className="material-symbols-outlined text-primary group-hover:text-white transition-colors">
              mail
            </span>
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-1">Email</p>
            <p className="text-lg font-bold group-hover:text-primary transition-colors break-all">info@ecu-key.es</p>
            <p className="text-xs text-slate-500">Respuesta en 24h</p>
          </div>
        </a>

        <a href="https://wa.me/34611437552" target="_blank" rel="noopener noreferrer" className="flex items-start gap-4 p-4 rounded-xl hover:bg-white/5 transition-all group">
          <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary transition-colors">
            <svg className="w-6 h-6 fill-current text-primary group-hover:text-white transition-colors" viewBox="0 0 24 24">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
            </svg>
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-1">WhatsApp</p>
            <p className="text-lg font-bold group-hover:text-primary transition-colors">Contacto Directo</p>
            <p className="text-xs text-slate-500">Respuesta inmediata</p>
          </div>
        </a>
      </Card>

      {/* Location */}
      <Card className="p-8">
        <h3 className="text-2xl font-bold uppercase italic mb-6 border-l-4 border-primary pl-4">
          Ubicación
        </h3>
        <div className="space-y-4">
          <div className="flex items-start gap-3">
            <span className="material-symbols-outlined text-primary mt-1">location_on</span>
            <div>
              <p className="font-bold">Servicio a domicilio</p>
              <p className="text-sm text-slate-400">Murcia, España</p>
            </div>
          </div>
          <div className="w-full h-48 rounded-xl overflow-hidden border border-white/10 mt-4">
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
      </Card>

    </div>
  );
};

export default ContactoInfo;
