import SEO from '../components/common/SEO';
import PageHero from '../components/common/PageHero';
import Card from '../components/common/Card';

const SistemasContaminacion = () => {
  return (
    <>
      <SEO 
        title="Repro ECU - Soluciones Anticontaminación Competición Murcia | Ecu Key"
        description="Soluciones tecnicas de anticontaminacion para vehiculos de competicion en Murcia con optimizacion de sistemas y diagnostico experto."
        keywords="repro competición Murcia, soluciones anticontaminación, repro ECU competición, optimización motor, stage 1 stage 2 stage 3, chip tuning Murcia, preparación vehículos competición, repro profesional Murcia"
      />
      <div className="relative flex min-h-screen flex-col overflow-x-hidden carbon-pattern">
        <main className="flex-1">
          <PageHero 
            badge="Soluciones Técnicas Especializadas"
            title="SISTEMAS ANTI"
            titleHighlight="CONTAMINACIÓN"
            description="Soluciones Profesionales DPF, EGR, AdBlue y más para eliminar averías recurrentes"
          />
          
          <section className="py-12 px-6 mb-20">
            <div className="max-w-[1200px] mx-auto">
              <p className="text-slate-600 dark:text-zinc-400 mb-8 max-w-3xl">
                En Ecu Key Murcia realizamos repro ECU y soluciones anticontaminación para vehículos de competición,
                con diagnóstico técnico y ajustes orientados a fiabilidad.
              </p>
              
              {/* Aviso Legal */}
              <Card className="p-6 mb-12 bg-gradient-to-r from-yellow-500/10 to-transparent border-yellow-500/30">
                <div className="flex items-start gap-4">
                  <span className="material-symbols-outlined text-3xl text-yellow-500">warning</span>
                  <div>
                    <h3 className="text-xl font-bold mb-2 text-yellow-600 dark:text-yellow-500">Información Legal Importante</h3>
                    <p className="text-sm text-slate-600 dark:text-zinc-400">
                      Las modificaciones en sistemas anti-contaminación pueden estar reguladas por ley. 
                      Estos servicios están destinados a vehículos de competición, exportación o uso en circuitos cerrados. 
                      Consulta la normativa vigente en tu región.
                    </p>
                  </div>
                </div>
              </Card>

              {/* Grid principal */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
                
                {/* Columna izquierda */}
                <div className="lg:col-span-8 space-y-8">
                  
                  {/* DPF/FAP */}
                  <Card className="p-8">
                    <div className="flex items-center gap-3 mb-6">
                      <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center">
                        <span className="material-symbols-outlined text-4xl text-primary">filter_alt</span>
                      </div>
                      <div>
                        <h2 className="text-2xl font-bold">DPF / FAP</h2>
                        <p className="text-sm text-slate-600 dark:text-zinc-400">Filtro de Partículas Diesel</p>
                      </div>
                    </div>
                    
                    <p className="text-slate-600 dark:text-zinc-400 mb-6">
                      Soluciones profesionales para filtros de partículas diesel obstruidos o dañados. Eliminamos las averías recurrentes y costosas.
                    </p>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                      <div className="flex items-start gap-3">
                        <span className="material-symbols-outlined text-primary mt-1">check_circle</span>
                        <div>
                          <h4 className="font-bold">Limpieza Profesional</h4>
                          <p className="text-sm text-slate-600 dark:text-zinc-400">Proceso completo del filtro</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <span className="material-symbols-outlined text-primary mt-1">check_circle</span>
                        <div>
                          <h4 className="font-bold">Anulación Software</h4>
                          <p className="text-sm text-slate-600 dark:text-zinc-400">Eliminación electrónica</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <span className="material-symbols-outlined text-primary mt-1">check_circle</span>
                        <div>
                          <h4 className="font-bold">Eliminación de Averías</h4>
                          <p className="text-sm text-slate-600 dark:text-zinc-400">Sin problemas recurrentes</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <span className="material-symbols-outlined text-primary mt-1">check_circle</span>
                        <div>
                          <h4 className="font-bold">Mejor Consumo</h4>
                          <p className="text-sm text-slate-600 dark:text-zinc-400">Reducción de combustible</p>
                        </div>
                      </div>
                    </div>
                    
                    <div className="bg-slate-50 dark:bg-zinc-900 p-4 rounded-lg">
                      <p className="text-sm"><strong className="text-primary">Síntomas:</strong> Pérdida de potencia, modo emergencia, consumo de aceite elevado, regeneraciones constantes</p>
                    </div>
                  </Card>

                  {/* EGR */}
                  <Card className="p-8">
                    <div className="flex items-center gap-3 mb-6">
                      <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center">
                        <span className="material-symbols-outlined text-4xl text-primary">sync</span>
                      </div>
                      <div>
                        <h2 className="text-2xl font-bold">Válvula EGR</h2>
                        <p className="text-sm text-slate-600 dark:text-zinc-400">Recirculación de Gases</p>
                      </div>
                    </div>
                    
                    <p className="text-slate-600 dark:text-zinc-400 mb-6">
                      Eliminación de problemas relacionados con la válvula de recirculación de gases de escape. Motor más limpio y eficiente.
                    </p>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                      <div className="flex items-start gap-3">
                        <span className="material-symbols-outlined text-primary mt-1">check_circle</span>
                        <div>
                          <h4 className="font-bold">Anulación Electrónica</h4>
                          <p className="text-sm text-slate-600 dark:text-zinc-400">Eliminación del sistema</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <span className="material-symbols-outlined text-primary mt-1">check_circle</span>
                        <div>
                          <h4 className="font-bold">Limpieza Profunda</h4>
                          <p className="text-sm text-slate-600 dark:text-zinc-400">Válvula y conductos</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <span className="material-symbols-outlined text-primary mt-1">check_circle</span>
                        <div>
                          <h4 className="font-bold">Sin Carbonilla</h4>
                          <p className="text-sm text-slate-600 dark:text-zinc-400">Eliminación acumulada</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <span className="material-symbols-outlined text-primary mt-1">check_circle</span>
                        <div>
                          <h4 className="font-bold">Menos Mantenimiento</h4>
                          <p className="text-sm text-slate-600 dark:text-zinc-400">Ahorro en reparaciones</p>
                        </div>
                      </div>
                    </div>
                    
                    <div className="bg-slate-50 dark:bg-zinc-900 p-4 rounded-lg">
                      <p className="text-sm"><strong className="text-primary">Síntomas:</strong> Humo negro, tirones al acelerar, pérdida de potencia, luz de avería encendida</p>
                    </div>
                  </Card>

                  {/* AdBlue */}
                  <Card className="p-8">
                    <div className="flex items-center gap-3 mb-6">
                      <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center">
                        <span className="material-symbols-outlined text-4xl text-primary">water_drop</span>
                      </div>
                      <div>
                        <h2 className="text-2xl font-bold">Sistema AdBlue</h2>
                        <p className="text-sm text-slate-600 dark:text-zinc-400">SCR y Urea</p>
                      </div>
                    </div>
                    
                    <p className="text-slate-600 dark:text-zinc-400 mb-6">
                      Soluciones para fallos en el sistema SCR y depósito AdBlue. Elimina avisos y restricciones de arranque.
                    </p>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                      <div className="flex items-start gap-3">
                        <span className="material-symbols-outlined text-primary mt-1">check_circle</span>
                        <div>
                          <h4 className="font-bold">Anulación Sistema</h4>
                          <p className="text-sm text-slate-600 dark:text-zinc-400">Eliminación completa AdBlue</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <span className="material-symbols-outlined text-primary mt-1">check_circle</span>
                        <div>
                          <h4 className="font-bold">Reparación Sonda NOx</h4>
                          <p className="text-sm text-slate-600 dark:text-zinc-400">Solución de sensor</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <span className="material-symbols-outlined text-primary mt-1">check_circle</span>
                        <div>
                          <h4 className="font-bold">Sin Avisos</h4>
                          <p className="text-sm text-slate-600 dark:text-zinc-400">Eliminación de limitaciones</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <span className="material-symbols-outlined text-primary mt-1">check_circle</span>
                        <div>
                          <h4 className="font-bold">Ahorro Consumibles</h4>
                          <p className="text-sm text-slate-600 dark:text-zinc-400">Sin coste en recambios</p>
                        </div>
                      </div>
                    </div>
                    
                    <div className="bg-slate-50 dark:bg-zinc-900 p-4 rounded-lg">
                      <p className="text-sm"><strong className="text-primary">Síntomas:</strong> "Motor no arrancará en X km", nivel AdBlue bajo permanente, modo emergencia</p>
                    </div>
                  </Card>

                  {/* Catalizador */}
                  <Card className="p-8">
                    <div className="flex items-center gap-3 mb-6">
                      <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center">
                        <span className="material-symbols-outlined text-4xl text-primary">science</span>
                      </div>
                      <div>
                        <h2 className="text-2xl font-bold">Catalizador</h2>
                        <p className="text-sm text-slate-600 dark:text-zinc-400">Convertidor Catalítico</p>
                      </div>
                    </div>
                    
                    <p className="text-slate-600 dark:text-zinc-400 mb-6">
                      Soluciones para catalizadores obstruidos o dañados. Alternativa económica al reemplazo.
                    </p>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                      <div className="flex items-start gap-3">
                        <span className="material-symbols-outlined text-primary mt-1">check_circle</span>
                        <div>
                          <h4 className="font-bold">Anulación Sondas Lambda</h4>
                          <p className="text-sm text-slate-600 dark:text-zinc-400">Eliminación de errores</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <span className="material-symbols-outlined text-primary mt-1">check_circle</span>
                        <div>
                          <h4 className="font-bold">Sin Códigos de Error</h4>
                          <p className="text-sm text-slate-600 dark:text-zinc-400">Check engine apagado</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <span className="material-symbols-outlined text-primary mt-1">check_circle</span>
                        <div>
                          <h4 className="font-bold">Mejor Rendimiento</h4>
                          <p className="text-sm text-slate-600 dark:text-zinc-400">Mejora del motor</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <span className="material-symbols-outlined text-primary mt-1">check_circle</span>
                        <div>
                          <h4 className="font-bold">Alternativa Económica</h4>
                          <p className="text-sm text-slate-600 dark:text-zinc-400">Sin coste de recambio</p>
                        </div>
                      </div>
                    </div>
                    
                    <div className="bg-slate-50 dark:bg-zinc-900 p-4 rounded-lg">
                      <p className="text-sm"><strong className="text-primary">Síntomas:</strong> Luz check engine, pérdida de potencia, consumo elevado, ruido metálico</p>
                    </div>
                  </Card>

                </div>

                {/* Columna derecha */}
                <div className="lg:col-span-4 space-y-8">
                  
                  <Card className="p-8">
                    <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                      <span className="material-symbols-outlined text-primary">build</span>
                      Servicios Adicionales
                    </h3>
                    <div className="space-y-3">
                      <div className="p-3 bg-slate-50 dark:bg-zinc-900 rounded-lg">
                        <h4 className="font-bold text-sm mb-1">Swirl Flaps</h4>
                        <p className="text-xs text-slate-600 dark:text-zinc-400">Anulación de aletas de admisión variable</p>
                      </div>
                      <div className="p-3 bg-slate-50 dark:bg-zinc-900 rounded-lg">
                        <h4 className="font-bold text-sm mb-1">Lambda/O2</h4>
                        <p className="text-xs text-slate-600 dark:text-zinc-400">Eliminación de errores sondas lambda</p>
                      </div>
                      <div className="p-3 bg-slate-50 dark:bg-zinc-900 rounded-lg">
                        <h4 className="font-bold text-sm mb-1">Start/Stop</h4>
                        <p className="text-xs text-slate-600 dark:text-zinc-400">Desactivación permanente del sistema</p>
                      </div>
                      <div className="p-3 bg-slate-50 dark:bg-zinc-900 rounded-lg">
                        <h4 className="font-bold text-sm mb-1">Speed Limiter</h4>
                        <p className="text-xs text-slate-600 dark:text-zinc-400">Eliminación limitador de velocidad</p>
                      </div>
                      <div className="p-3 bg-slate-50 dark:bg-zinc-900 rounded-lg">
                        <h4 className="font-bold text-sm mb-1">MAF/MAP</h4>
                        <p className="text-xs text-slate-600 dark:text-zinc-400">Corrección sensores flujo de aire</p>
                      </div>
                      <div className="p-3 bg-slate-50 dark:bg-zinc-900 rounded-lg">
                        <h4 className="font-bold text-sm mb-1">Crash Data</h4>
                        <p className="text-xs text-slate-600 dark:text-zinc-400">Reset de datos de colisión</p>
                      </div>
                    </div>
                  </Card>

                  <Card className="p-8 bg-gradient-to-br from-primary/5 to-transparent border-primary/20">
                    <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                      <span className="material-symbols-outlined text-primary">lightbulb</span>
                      Ventajas
                    </h3>
                    <div className="space-y-4">
                      <div className="flex items-start gap-3">
                        <span className="material-symbols-outlined text-2xl text-primary">savings</span>
                        <div>
                          <h4 className="font-bold text-sm mb-1">Ahorro Económico</h4>
                          <p className="text-xs text-slate-600 dark:text-zinc-400">Evita costosas reparaciones y reemplazos</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <span className="material-symbols-outlined text-2xl text-primary">bolt</span>
                        <div>
                          <h4 className="font-bold text-sm mb-1">Mejor Rendimiento</h4>
                          <p className="text-xs text-slate-600 dark:text-zinc-400">Recupera potencia y respuesta original</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <span className="material-symbols-outlined text-2xl text-primary">build</span>
                        <div>
                          <h4 className="font-bold text-sm mb-1">Menos Averías</h4>
                          <p className="text-xs text-slate-600 dark:text-zinc-400">Elimina problemas recurrentes</p>
                        </div>
                      </div>
                    </div>
                  </Card>

                  <Card className="p-8">
                    <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                      <span className="material-symbols-outlined text-primary">verified_user</span>
                      Garantía y Seguridad
                    </h3>
                    <ul className="space-y-3 text-sm text-slate-600 dark:text-zinc-400">
                      <li className="flex items-start gap-3">
                        <span className="material-symbols-outlined text-green-500 text-sm mt-0.5">check_circle</span>
                        <span>Equipamiento profesional certificado</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <span className="material-symbols-outlined text-green-500 text-sm mt-0.5">check_circle</span>
                        <span>Técnicos especialistas con experiencia</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <span className="material-symbols-outlined text-green-500 text-sm mt-0.5">check_circle</span>
                        <span>Backup completo del software original</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <span className="material-symbols-outlined text-green-500 text-sm mt-0.5">check_circle</span>
                        <span>Posibilidad de revertir los cambios</span>
                      </li>
                    </ul>
                  </Card>

                </div>
              </div>

              {/* CTA Final */}
              <Card className="p-8 text-center">
                <h3 className="text-2xl font-bold mb-4">¿Problemas con tu Sistema Anti-Contaminación?</h3>
                <p className="text-slate-600 dark:text-zinc-400 mb-6 max-w-2xl mx-auto">
                  Consúltanos sin compromiso. Te asesoramos sobre la mejor solución para tu caso específico
                </p>
                <div className="flex gap-4 justify-center flex-wrap">
                  <a href="/citas" className="inline-flex items-center gap-2 bg-primary hover:bg-red-700 text-white px-8 py-4 rounded-xl font-bold uppercase tracking-wider transition-all shadow-lg shadow-primary/30">
                    <span className="material-symbols-outlined">calendar_today</span>
                    Reservar Diagnóstico
                  </a>
                  <a href="/contacto" className="inline-flex items-center gap-2 border-2 border-primary text-primary hover:bg-primary hover:text-white px-8 py-4 rounded-xl font-bold uppercase tracking-wider transition-all">
                    <span className="material-symbols-outlined">call</span>
                    Hablar con un Técnico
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

export default SistemasContaminacion;
