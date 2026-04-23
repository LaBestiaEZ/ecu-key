import { useState } from 'react';
import Card from '../common/Card';

const ContactoForm = () => {
  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    telefono: '',
    servicio: 'Copia de Llave Smart Key',
    mensaje: ''
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.nombre || !formData.email || !formData.telefono || !formData.mensaje) {
      setMessage({ type: 'error', text: 'Por favor completa todos los campos' });
      return;
    }

    setLoading(true);
    setMessage({ type: '', text: '' });

    try {
      // Simulación - reemplaza esto con tu lógica real
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setMessage({ type: 'success', text: '¡Mensaje enviado! Te contactaremos pronto.' });
      setFormData({
        nombre: '',
        email: '',
        telefono: '',
        servicio: 'Copia de Llave Smart Key',
        mensaje: ''
      });
    } catch (error) {
      setMessage({ type: 'error', text: 'Error al enviar. Inténtalo de nuevo.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="p-8 md:p-12">
      <h3 className="text-2xl font-bold uppercase italic mb-8 border-l-4 border-primary pl-4">
        Envíanos un mensaje
      </h3>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label htmlFor="contacto-nombre" className="text-xs font-black uppercase tracking-widest text-slate-500">
              Nombre Completo
            </label>
            <input
              id="contacto-nombre"
              name="nombre"
              value={formData.nombre}
              onChange={handleChange}
              className="w-full input-dark rounded-xl py-4 px-5"
              placeholder="Tu nombre..."
              type="text"
              autoComplete="name"
              required
            />
          </div>
          <div className="space-y-2">
            <label htmlFor="contacto-email" className="text-xs font-black uppercase tracking-widest text-slate-500">
              Email
            </label>
            <input
              id="contacto-email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="w-full input-dark rounded-xl py-4 px-5"
              placeholder="email@ejemplo.com"
              type="email"
              autoComplete="email"
              required
            />
          </div>
        </div>

        <div className="space-y-2">
          <label htmlFor="contacto-telefono" className="text-xs font-black uppercase tracking-widest text-slate-500">
            Teléfono
          </label>
          <input
            id="contacto-telefono"
            name="telefono"
            value={formData.telefono}
            onChange={handleChange}
            className="w-full input-dark rounded-xl py-4 px-5"
            placeholder="+34 000 000 000"
            type="tel"
            autoComplete="tel"
            required
          />
        </div>

        <div className="space-y-2">
          <label htmlFor="contacto-servicio" className="text-xs font-black uppercase tracking-widest text-slate-500">
            Servicio de interés
          </label>
          <select
            id="contacto-servicio"
            name="servicio"
            value={formData.servicio}
            onChange={handleChange}
            className="w-full input-dark rounded-xl py-4 px-5 appearance-none"
          >
            <option>Copia de Llave Smart Key</option>
            <option>Reprogramación Stage 1/2</option>
            <option>Diagnosis Avanzada</option>
            <option>Soluciones Anticontaminación Competición</option>
            <option>Otros</option>
          </select>
        </div>

        <div className="space-y-2">
          <label htmlFor="contacto-mensaje" className="text-xs font-black uppercase tracking-widest text-slate-500">
            Mensaje
          </label>
          <textarea
            id="contacto-mensaje"
            name="mensaje"
            value={formData.mensaje}
            onChange={handleChange}
            className="w-full input-dark rounded-xl py-4 px-5 resize-none"
            placeholder="Cuéntanos cómo podemos ayudarte..."
            rows="4"
            required
          ></textarea>
        </div>

        {message.text && (
          <div className={`p-4 rounded-xl text-sm ${
            message.type === 'success'
              ? 'bg-green-900/20 text-green-400 border border-green-900/30'
              : 'bg-red-900/20 text-red-400 border border-red-900/30'
          }`}>
            {message.text}
          </div>
        )}

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-primary hover:bg-red-700 text-white py-5 rounded-xl font-black uppercase tracking-[0.2em] transition-all shadow-2xl shadow-primary/40 flex items-center justify-center gap-3 group disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? 'ENVIANDO...' : 'Enviar Solicitud'}
          <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">
            send
          </span>
        </button>
      </form>
    </Card>
  );
};

export default ContactoForm;
