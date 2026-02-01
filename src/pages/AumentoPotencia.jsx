import SEO from '../components/common/SEO';
import PageHero from '../components/common/PageHero';
import Card from '../components/common/Card';

const AumentoPotencia = () => {
  return (
    <>
      <SEO 
        title="Repro ECU - Aumento de Potencia y Chip Tuning en Murcia | Ecu Key"
        description="Repro profesional y chip tuning en Murcia. Reprogramación ECU stage 1, stage 2 y stage 3. Mejora rendimiento, par motor y respuesta del acelerador. Garantía incluida."
        keywords="repro ECU Murcia, repro coche, chip tuning Murcia, aumento potencia coche, reprogramación ECU, stage 1, stage 2, stage 3, remapeo motor, optimización ECU, mejora rendimiento Murcia, repro motor"
        canonical="https://ecu-key.es/servicios/aumento-potencia"
      />
      <div className="relative flex min-h-screen flex-col overflow-x-hidden carbon-pattern">
        <main className="flex-1">
          <PageHero 
            badge="Performance & Optimización"
            title="AUMENTO DE"
            titleHighlight="POTENCIA"
            description="Chip Tuning y Optimización ECU Profesional para maximizar el rendimiento de tu vehículo"
          />
          
          <section className="py-12 px-6 mb-20">
            <div className="max-w-[1200px] mx-auto">
              
              {/* Grid principal */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
                
                {/* Columna izquierda */}
                <div className="lg:col-span-8 space-y-8">
                  
                  <Card className="p-8">
                    <div className="flex items-center gap-3 mb-6">
                      <span className="material-symbols-outlined text-4xl text-primary">speed</span>
                      <h2 className="text-3xl font-bold">
                        Optimización de Rendimiento
                      </h2>
                    </div>
                    <p className="text-lg mb-6 text-slate-600 dark:text-zinc-400">
                      Desbloquea el verdadero potencial de tu vehículo con nuestros servicios de chip tuning profesional. 
                      Aumentamos la potencia y el par motor mientras mantenemos la fiabilidad del motor.
                    </p>
                    
                    <div className="bg-gradient-to-r from-primary/5 to-transparent p-6 rounded-xl border border-primary/20 mb-6">
                      <h4 className="font-bold text-xl mb-4 text-primary">Beneficios del Chip Tuning</h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="flex items-start gap-3">
                          <span className="material-symbols-outlined text-primary mt-1">bolt</span>
                          <div>
                            <h5 className="font-bold">+20% a +40%</h5>
                            <p className="text-sm text-slate-600 dark:text-zinc-400">Aumento de potencia</p>
                          </div>
                        </div>
                        <div className="flex items-start gap-3">
                          <span className="material-symbols-outlined text-primary mt-1">bolt</span>
                          <div>
                            <h5 className="font-bold">+25% a +45%</h5>
                            <p className="text-sm text-slate-600 dark:text-zinc-400">Incremento de par motor</p>
                          </div>
                        </div>
                        <div className="flex items-start gap-3">
                          <span className="material-symbols-outlined text-primary mt-1">bolt</span>
                          <div>
                            <h5 className="font-bold">Mejor Respuesta</h5>
                            <p className="text-sm text-slate-600 dark:text-zinc-400">Acelerador más reactivo</p>
                          </div>
                        </div>
                        <div className="flex items-start gap-3">
                          <span className="material-symbols-outlined text-primary mt-1">bolt</span>
                          <div>
                            <h5 className="font-bold">Hasta 15%</h5>
                            <p className="text-sm text-slate-600 dark:text-zinc-400">Reducción en consumo</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </Card>

                  <Card className="p-8">
                    <h3 className="text-2xl font-bold mb-6 flex items-center gap-2">
                      <span className="material-symbols-outlined text-primary">layers</span>
                      Niveles de Preparación
                    </h3>
                    
                    <div className="space-y-4">
                      <div className="bg-gradient-to-r from-blue-500/10 to-transparent p-6 rounded-xl border border-blue-500/30">
                        <div className="flex items-center justify-between mb-3">
                          <h4 className="font-bold text-xl text-blue-400">Stage 1</h4>
                          <span className="bg-blue-500/20 px-3 py-1 rounded-full text-sm font-bold text-blue-400">+15-25% Potencia</span>
                        </div>
                        <p className="text-slate-600 dark:text-zinc-400 text-sm mb-3">Reprogramación ECU básica</p>
                        <ul className="text-sm text-slate-600 dark:text-zinc-400 space-y-1">
                          <li className="flex items-center gap-2">
                            <span className="material-symbols-outlined text-blue-400 text-sm">check_circle</span>
                            Sin modificaciones mecánicas
                          </li>
                          <li className="flex items-center gap-2">
                            <span className="material-symbols-outlined text-blue-400 text-sm">check_circle</span>
                            Ideal para uso diario
                          </li>
                          <li className="flex items-center gap-2">
                            <span className="material-symbols-outlined text-blue-400 text-sm">check_circle</span>
                            Máxima fiabilidad
                          </li>
                        </ul>
                      </div>

                      <div className="bg-gradient-to-r from-orange-500/10 to-transparent p-6 rounded-xl border border-orange-500/30">
                        <div className="flex items-center justify-between mb-3">
                          <h4 className="font-bold text-xl text-orange-400">Stage 2</h4>
                          <span className="bg-orange-500/20 px-3 py-1 rounded-full text-sm font-bold text-orange-400">+25-35% Potencia</span>
                        </div>
                        <p className="text-slate-600 dark:text-zinc-400 text-sm mb-3">Optimización avanzada</p>
                        <ul className="text-sm text-slate-600 dark:text-zinc-400 space-y-1">
                          <li className="flex items-center gap-2">
                            <span className="material-symbols-outlined text-orange-400 text-sm">check_circle</span>
                            Requiere escape deportivo
                          </li>
                          <li className="flex items-center gap-2">
                            <span className="material-symbols-outlined text-orange-400 text-sm">check_circle</span>
                            Mejoras en admisión
                          </li>
                          <li className="flex items-center gap-2">
                            <span className="material-symbols-outlined text-orange-400 text-sm">check_circle</span>
                            Rendimiento deportivo
                          </li>
                        </ul>
                      </div>

                      <div className="bg-gradient-to-r from-red-500/10 to-transparent p-6 rounded-xl border border-red-500/30">
                        <div className="flex items-center justify-between mb-3">
                          <h4 className="font-bold text-xl text-red-400">Stage 3</h4>
                          <span className="bg-red-500/20 px-3 py-1 rounded-full text-sm font-bold text-red-400">+35-50% Potencia</span>
                        </div>
                        <p className="text-slate-600 dark:text-zinc-400 text-sm mb-3">Preparación competición</p>
                        <ul className="text-sm text-slate-600 dark:text-zinc-400 space-y-1">
                          <li className="flex items-center gap-2">
                            <span className="material-symbols-outlined text-red-400 text-sm">check_circle</span>
                            Turbo mejorado/cambiado
                          </li>
                          <li className="flex items-center gap-2">
                            <span className="material-symbols-outlined text-red-400 text-sm">check_circle</span>
                            Modificaciones extensas
                          </li>
                          <li className="flex items-center gap-2">
                            <span className="material-symbols-outlined text-red-400 text-sm">check_circle</span>
                            Máximo rendimiento
                          </li>
                        </ul>
                      </div>
                    </div>
                  </Card>

                  <Card className="p-8">
                    <h3 className="text-2xl font-bold mb-6 flex items-center gap-2">
                      <span className="material-symbols-outlined text-primary">settings</span>
                      Nuestro Proceso
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                      <div className="text-center">
                        <div className="w-16 h-16 bg-primary/10 text-primary rounded-full flex items-center justify-center mx-auto mb-4 font-bold text-2xl border-2 border-primary">1</div>
                        <h4 className="font-semibold mb-2">Diagnóstico</h4>
                        <p className="text-sm text-slate-600 dark:text-zinc-400">Análisis completo del estado del vehículo</p>
                      </div>
                      <div className="text-center">
                        <div className="w-16 h-16 bg-primary/10 text-primary rounded-full flex items-center justify-center mx-auto mb-4 font-bold text-2xl border-2 border-primary">2</div>
                        <h4 className="font-semibold mb-2">Lectura ECU</h4>
                        <p className="text-sm text-slate-600 dark:text-zinc-400">Extracción del software original</p>
                      </div>
                      <div className="text-center">
                        <div className="w-16 h-16 bg-primary/10 text-primary rounded-full flex items-center justify-center mx-auto mb-4 font-bold text-2xl border-2 border-primary">3</div>
                        <h4 className="font-semibold mb-2">Optimización</h4>
                        <p className="text-sm text-slate-600 dark:text-zinc-400">Reprogramación personalizada</p>
                      </div>
                      <div className="text-center">
                        <div className="w-16 h-16 bg-primary/10 text-primary rounded-full flex items-center justify-center mx-auto mb-4 font-bold text-2xl border-2 border-primary">4</div>
                        <h4 className="font-semibold mb-2">Pruebas</h4>
                        <p className="text-sm text-slate-600 dark:text-zinc-400">Verificación en banco y carretera</p>
                      </div>
                    </div>
                  </Card>

                </div>

                {/* Columna derecha */}
                <div className="lg:col-span-4 space-y-8">
                  
                  <Card className="p-8">
                    <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                      <span className="material-symbols-outlined text-primary">local_gas_station</span>
                      Tipos de Motor
                    </h3>
                    <div className="space-y-4">
                      <div className="flex items-start gap-3 p-4 bg-slate-50 dark:bg-zinc-900 rounded-lg">
                        <span className="text-3xl">🔧</span>
                        <div>
                          <h4 className="font-bold mb-1">Diesel</h4>
                          <p className="text-sm text-slate-600 dark:text-zinc-400">Grandes ganancias en par motor. Ideal para remolque.</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3 p-4 bg-slate-50 dark:bg-zinc-900 rounded-lg">
                        <span className="text-3xl">⚙️</span>
                        <div>
                          <h4 className="font-bold mb-1">Gasolina</h4>
                          <p className="text-sm text-slate-600 dark:text-zinc-400">Mejora notable en potencia. Conducción deportiva.</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3 p-4 bg-slate-50 dark:bg-zinc-900 rounded-lg">
                        <span className="text-3xl">⚡</span>
                        <div>
                          <h4 className="font-bold mb-1">Híbridos</h4>
                          <p className="text-sm text-slate-600 dark:text-zinc-400">Optimización de sistemas combinados.</p>
                        </div>
                      </div>
                    </div>
                  </Card>

                  <Card className="p-8 bg-gradient-to-br from-primary/5 to-transparent border-primary/20">
                    <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                      <span className="material-symbols-outlined text-primary">trending_up</span>
                      Ventajas
                    </h3>
                    <ul className="space-y-3 text-sm text-slate-600 dark:text-zinc-400">
                      <li className="flex items-start gap-3">
                        <span className="material-symbols-outlined text-green-500 text-sm mt-0.5">check_circle</span>
                        <span>Mayor potencia y aceleración</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <span className="material-symbols-outlined text-green-500 text-sm mt-0.5">check_circle</span>
                        <span>Conducción más suave y progresiva</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <span className="material-symbols-outlined text-green-500 text-sm mt-0.5">check_circle</span>
                        <span>Mejor respuesta del acelerador</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <span className="material-symbols-outlined text-green-500 text-sm mt-0.5">check_circle</span>
                        <span>Posible reducción de consumo</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <span className="material-symbols-outlined text-green-500 text-sm mt-0.5">check_circle</span>
                        <span>Adelantamientos más seguros</span>
                      </li>
                    </ul>
                  </Card>

                  <Card className="p-8">
                    <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                      <span className="material-symbols-outlined text-primary">verified_user</span>
                      Garantía Incluida
                    </h3>
                    <ul className="space-y-3 text-sm text-slate-600 dark:text-zinc-400">
                      <li className="flex items-start gap-3">
                        <span className="material-symbols-outlined text-green-500 text-sm mt-0.5">check_circle</span>
                        <span>Equipamiento profesional Alientech</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <span className="material-symbols-outlined text-green-500 text-sm mt-0.5">check_circle</span>
                        <span>Software optimizado y testado</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <span className="material-symbols-outlined text-green-500 text-sm mt-0.5">check_circle</span>
                        <span>Backup completo del software original</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <span className="material-symbols-outlined text-green-500 text-sm mt-0.5">check_circle</span>
                        <span>Posibilidad de revertir cambios</span>
                      </li>
                    </ul>
                  </Card>

                  <Card className="p-8 bg-gradient-to-br from-yellow-500/10 to-transparent border-yellow-500/30">
                    <h3 className="text-xl font-bold mb-3 flex items-center gap-2 text-yellow-600 dark:text-yellow-500">
                      <span className="material-symbols-outlined">info</span>
                      Importante
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-zinc-400">
                      El chip tuning puede afectar la garantía del fabricante. Consulta con nosotros las opciones disponibles para tu vehículo.
                    </p>
                  </Card>

                </div>
              </div>

              {/* CTA Final */}
              <Card className="p-8 text-center">
                <h3 className="text-2xl font-bold mb-4">¿Listo para Más Potencia?</h3>
                <p className="text-slate-600 dark:text-zinc-400 mb-6 max-w-2xl mx-auto">
                  Consulta sin compromiso y descubre el verdadero potencial de tu vehículo
                </p>
                <div className="flex gap-4 justify-center flex-wrap">
                  <a href="/citas" className="inline-flex items-center gap-2 bg-primary hover:bg-red-700 text-white px-8 py-4 rounded-xl font-bold uppercase tracking-wider transition-all shadow-lg shadow-primary/30">
                    <span className="material-symbols-outlined">calendar_today</span>
                    Reservar Cita
                  </a>
                  <a href="/contacto" className="inline-flex items-center gap-2 border-2 border-primary text-primary hover:bg-primary hover:text-white px-8 py-4 rounded-xl font-bold uppercase tracking-wider transition-all">
                    <span className="material-symbols-outlined">call</span>
                    Consultar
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

export default AumentoPotencia;
