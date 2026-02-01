import SEO from '../components/common/SEO';
import PageHero from '../components/common/PageHero';
import Card from '../components/common/Card';

const Reprogramacion = () => {
  return (
    <>
      <SEO 
        title="Programación de Llaves de Coche en Murcia | Ecu Key"
        description="Especialistas en programación y duplicado de llaves de coche en Murcia. Codificación de mandos a distancia, llaves con chip transponder. Servicio rápido y profesional. Todas las marcas."
        keywords="programación llaves coche Murcia, codificación mandos, duplicado llaves con chip, transponder, llaves inteligentes, llave proximidad, programación llaves Murcia, cerrajero llaves coche"
        canonical="https://ecu-key.es/servicios/reprogramacion-llaves"
      />
      <div className="relative flex min-h-screen flex-col overflow-x-hidden carbon-pattern">
        <main className="flex-1">
          <PageHero 
            badge="Servicios de Cerrajería Técnica"
            title="REPROGRAMACIÓN DE"
            titleHighlight="LLAVES"
            description="Programación y duplicado profesional de llaves de coche con tecnología de última generación"
          />
          
          <section className="py-12 px-6 mb-20">
            <div className="max-w-[1200px] mx-auto">
              
              {/* Grid principal */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
                
                {/* Columna izquierda - Información principal */}
                <div className="lg:col-span-8 space-y-8">
                  
                  <Card className="p-8">
                    <div className="flex items-center gap-3 mb-6">
                      <span className="material-symbols-outlined text-4xl text-primary">key</span>
                      <h2 className="text-3xl font-bold">
                        Servicios de Reprogramación
                      </h2>
                    </div>
                    <p className="text-lg mb-6 text-slate-600 dark:text-zinc-400">
                      En Ecu Key somos especialistas en la reprogramación y programación de llaves de coche. 
                      Utilizamos equipamiento de última generación para garantizar un servicio rápido y confiable.
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="flex items-start gap-3">
                        <span className="material-symbols-outlined text-primary mt-1">check_circle</span>
                        <div>
                          <h4 className="font-bold mb-1">Llaves con Transponder</h4>
                          <p className="text-sm text-slate-600 dark:text-zinc-400">Programación de chip de seguridad</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <span className="material-symbols-outlined text-primary mt-1">check_circle</span>
                        <div>
                          <h4 className="font-bold mb-1">Mandos a Distancia</h4>
                          <p className="text-sm text-slate-600 dark:text-zinc-400">Configuración completa de controles remotos</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <span className="material-symbols-outlined text-primary mt-1">check_circle</span>
                        <div>
                          <h4 className="font-bold mb-1">Llaves Inteligentes</h4>
                          <p className="text-sm text-slate-600 dark:text-zinc-400">Sistemas keyless y proximidad</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <span className="material-symbols-outlined text-primary mt-1">check_circle</span>
                        <div>
                          <h4 className="font-bold mb-1">Duplicados</h4>
                          <p className="text-sm text-slate-600 dark:text-zinc-400">Copias exactas con programación incluida</p>
                        </div>
                      </div>
                    </div>
                  </Card>

                  <Card className="p-8">
                    <h3 className="text-2xl font-bold mb-6 flex items-center gap-2">
                      <span className="material-symbols-outlined text-primary">settings</span>
                      Proceso de Reprogramación
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                      <div className="text-center">
                        <div className="w-16 h-16 bg-primary/10 text-primary rounded-full flex items-center justify-center mx-auto mb-4 font-bold text-2xl border-2 border-primary">1</div>
                        <h4 className="font-semibold mb-2">Diagnóstico</h4>
                        <p className="text-sm text-slate-600 dark:text-zinc-400">Verificamos el sistema de inmovilización</p>
                      </div>
                      <div className="text-center">
                        <div className="w-16 h-16 bg-primary/10 text-primary rounded-full flex items-center justify-center mx-auto mb-4 font-bold text-2xl border-2 border-primary">2</div>
                        <h4 className="font-semibold mb-2">Codificación</h4>
                        <p className="text-sm text-slate-600 dark:text-zinc-400">Programamos la nueva llave</p>
                      </div>
                      <div className="text-center">
                        <div className="w-16 h-16 bg-primary/10 text-primary rounded-full flex items-center justify-center mx-auto mb-4 font-bold text-2xl border-2 border-primary">3</div>
                        <h4 className="font-semibold mb-2">Sincronización</h4>
                        <p className="text-sm text-slate-600 dark:text-zinc-400">Emparejamos con el vehículo</p>
                      </div>
                      <div className="text-center">
                        <div className="w-16 h-16 bg-primary/10 text-primary rounded-full flex items-center justify-center mx-auto mb-4 font-bold text-2xl border-2 border-primary">4</div>
                        <h4 className="font-semibold mb-2">Verificación</h4>
                        <p className="text-sm text-slate-600 dark:text-zinc-400">Comprobamos el correcto funcionamiento</p>
                      </div>
                    </div>
                  </Card>
                </div>

                {/* Columna derecha - Info adicional */}
                <div className="lg:col-span-4 space-y-8">
                  
                  <Card className="p-8">
                    <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                      <span className="material-symbols-outlined text-primary">directions_car</span>
                      Marcas que Trabajamos
                    </h3>
                    <div className="grid grid-cols-2 gap-3 text-sm text-slate-600 dark:text-zinc-400">
                      <div className="flex items-center gap-2">
                        <span className="material-symbols-outlined text-primary text-sm">check</span>
                        Volkswagen
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="material-symbols-outlined text-primary text-sm">check</span>
                        Audi
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="material-symbols-outlined text-primary text-sm">check</span>
                        BMW
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="material-symbols-outlined text-primary text-sm">check</span>
                        Mercedes-Benz
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="material-symbols-outlined text-primary text-sm">check</span>
                        Seat
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="material-symbols-outlined text-primary text-sm">check</span>
                        Renault
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="material-symbols-outlined text-primary text-sm">check</span>
                        Peugeot
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="material-symbols-outlined text-primary text-sm">check</span>
                        Citroën
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="material-symbols-outlined text-primary text-sm">check</span>
                        Ford
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="material-symbols-outlined text-primary text-sm">check</span>
                        Opel
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="material-symbols-outlined text-primary text-sm">check</span>
                        Nissan
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="material-symbols-outlined text-primary text-sm">check</span>
                        Toyota
                      </div>
                    </div>
                    <p className="text-sm text-slate-600 dark:text-zinc-400 mt-4 pt-4 border-t border-zinc-200 dark:border-border-dark">
                      Y muchas más marcas. Consulta disponibilidad para tu modelo específico.
                    </p>
                  </Card>

                  <Card className="p-8 bg-gradient-to-br from-primary/5 to-transparent border-primary/20">
                    <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                      <span className="material-symbols-outlined text-primary">schedule</span>
                      Tiempo de Servicio
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-zinc-400 mb-4">
                      Servicio rápido en la mayoría de modelos:
                    </p>
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-sm">Programación básica</span>
                        <span className="font-bold text-primary">15-30 min</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm">Duplicado con chip</span>
                        <span className="font-bold text-primary">30-45 min</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm">Smart key completa</span>
                        <span className="font-bold text-primary">45-60 min</span>
                      </div>
                    </div>
                  </Card>

                  <Card className="p-8">
                    <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                      <span className="material-symbols-outlined text-primary">verified_user</span>
                      Nuestra Garantía
                    </h3>
                    <ul className="space-y-3 text-sm text-slate-600 dark:text-zinc-400">
                      <li className="flex items-start gap-3">
                        <span className="material-symbols-outlined text-green-500 text-sm mt-0.5">check_circle</span>
                        <span>Equipamiento oficial de última generación</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <span className="material-symbols-outlined text-green-500 text-sm mt-0.5">check_circle</span>
                        <span>Técnicos certificados y especializados</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <span className="material-symbols-outlined text-green-500 text-sm mt-0.5">check_circle</span>
                        <span>Garantía en todos nuestros servicios</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <span className="material-symbols-outlined text-green-500 text-sm mt-0.5">check_circle</span>
                        <span>Atención personalizada 24/7</span>
                      </li>
                    </ul>
                  </Card>

                </div>
              </div>

              {/* CTA Final */}
              <Card className="p-8 text-center">
                <h3 className="text-2xl font-bold mb-4">¿Necesitas Reprogramar tu Llave?</h3>
                <p className="text-slate-600 dark:text-zinc-400 mb-6 max-w-2xl mx-auto">
                  Contacta con nosotros para un servicio rápido y profesional. Te asesoramos sin compromiso.
                </p>
                <div className="flex gap-4 justify-center flex-wrap">
                  <a href="/citas" className="inline-flex items-center gap-2 bg-primary hover:bg-red-700 text-white px-8 py-4 rounded-xl font-bold uppercase tracking-wider transition-all shadow-lg shadow-primary/30">
                    <span className="material-symbols-outlined">calendar_today</span>
                    Reservar Cita
                  </a>
                  <a href="/contacto" className="inline-flex items-center gap-2 border-2 border-primary text-primary hover:bg-primary hover:text-white px-8 py-4 rounded-xl font-bold uppercase tracking-wider transition-all">
                    <span className="material-symbols-outlined">call</span>
                    Contactar
                  </a>
                </div>
              </Card>

            </div>
          </section>
        </main>
      </div>
    </>
  );
};

export default Reprogramacion;
