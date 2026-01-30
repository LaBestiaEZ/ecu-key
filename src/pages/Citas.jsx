import { ServicioCard, ServicioMiniCard, Opinion, CalendarioCitas } from '../components/CitasComponents';

const Citas = () => {
  const logosGrupoVAG = [
    'https://lh3.googleusercontent.com/aida-public/AB6AXuAfZCn0unHqzmE-f4k-Ma1ICXLk7aw_ttpGOeVeOJ2Nx8690qfnfTyAyMMjeLXAlzbO_VSxkEjT3Sv95EhpPdfw7cpFdo5W3Uoz8RODAlP_IgUbKymTu5Q6ef_OqJM7ATrEyP_alwwE4B8II8d0BR_DZKo2aOI0JL0UAlTp_IW7cHsDScHailxIrHR88_ZlTD8X5nWc679WHo9mW7PMzEcFXTxvivz6ebrYSmDoGlDHj-8_MsdPSMjgXCJec58eedTgvxuGxZjHqxMc',
    'https://lh3.googleusercontent.com/aida-public/AB6AXuD8CEB-wUnJqIxL8xWYOjX3spcoakCMwMDjv95JDJ3dax-rYKahqwpGRjnV7MI6HyzITD2JnArHvU5vO67IQAcd1cozMm1VxOnb2-OORMxyEffa07DKfO5cwWkFN1XLHNeMsAJQNkXqNXCLvwrelhD12gQIW5ULP7OP218PanTe0TzWJJP1-TS3s8bfqoW2BlrPu7FHdWZe_IEoDISwe0dBE2fzslIuUOZm_ACjDahHHqNaBTNbm5EUDoAiWZE73STxZbE5v9Ku7rrh',
    'https://lh3.googleusercontent.com/aida-public/AB6AXuCZstGWRqYbax8V83mMWi9s9A0NIRFFdOsvODaMEjWui3nDiVI_gX1JesDQ7EDUBaII32d1-ikd1BFcfn_rqI89ycnutfRUQP3i2JAs09L8PS1J5sk55JKb5GuyQhIdK828DB7FmFN-2SfmFMUTIP-7qIB0Qj3pt2WkmhbCEONd6C2LxAUPRxZT9QpAQ3NCvQ9hEfi1GWrEhf4I1taRfE59WYzw27A-qvFVZR1wAw-Tps7iVofzTB8R6cT8JNapMGdnzJNzs3ngVfpy'
  ];

  const logosBMWAudi = [
    'https://lh3.googleusercontent.com/aida-public/AB6AXuDtGjhIlunfckPFFJ3okNX6YeED4d9IxiOck4XY3axI5A14Mi0rqy9AKkXNq2k2vuzGPM13unphH3-XyjzqC83PZvEisK7GNS2a0E7Z6kk29EO82Z77Sol7EDbB85349R_GmdfDey5fJ7q9d3jbzOoTBMp8QZ_f2lRW-thslrMoPhX_zhRZ1A0aDgcLHfdxK6HjoW-uzDeO9IXgcKw04HjmX_cBfV-8tMgJ9yUQq0L1oBT3btAoJz4kEx1N3Zrw8c9k-myYFUwHZ0Yq',
    'https://lh3.googleusercontent.com/aida-public/AB6AXuA0lqh9YwItqWusmgYqX5m2dxGE5LmgPoNsGNdX1wZI85PPg0eQARY7ZxJeJrVthhFa3SA1yMDuRjum1tGtrBzx5ocIB7WiZWRju3g--3Tr4LZycGNTiAEM0JSWQmh3iPVvKg76ivHsUANQs5M9kwVV39P67EX3UVz1-QHb-V53DAE7eixnUVZpl1DgA-mbZ_z34588-aPmT9yXl0p4MI2D6ZsfweUaw3-Gr9eipL_MK67X5ED5ilf3kRfmfXtk-ZUZwbBQeGdks27X'
  ];

  return (
    <div className="bg-background-light dark:bg-background-dark min-h-screen">
      <main className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-12">
          <h2 className="text-4xl md:text-5xl font-black text-slate-900 dark:text-white mb-4">
            Servicios y Citas Online
          </h2>
          <p className="text-slate-600 dark:text-zinc-400 text-lg max-w-2xl">
            Soluciones profesionales de cerrajería de automoción avanzada y optimización de rendimiento en Murcia.
          </p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 space-y-8">
            <div>
              <div className="flex items-center gap-2 mb-6">
                <span className="w-1.5 h-6 bg-primary rounded-full"></span>
                <h3 className="text-xl font-bold uppercase tracking-wider">
                  Cerrajería de Automoción Especializada
                </h3>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <ServicioCard
                  icon="vpn_key"
                  titulo="Duplicado de Llaves"
                  descripcion="Copiado de mandos y llaves inteligentes para todas las marcas. Codificación de transponder al instante."
                  logos={logosGrupoVAG}
                  variant="primary"
                />
                
                <ServicioCard
                  icon="lock_reset"
                  titulo="Pérdida Total de Llaves"
                  descripcion="¿Has perdido todas las llaves? Apertura de vehículo y generación de nuevas llaves sin cambiar cerraduras."
                  logos={logosBMWAudi}
                />
              </div>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <ServicioMiniCard
                icon="settings_suggest"
                titulo="Diagnóstico Avanzado"
                descripcion="Detección de fallos electrónicos y borrado de averías con equipos oficiales."
              />
              
              <ServicioMiniCard
                icon="speed"
                titulo="Reprogramación de Centralitas (Potencia)"
                descripcion="Optimización Stage 1 y Stage 2. Aumento de CV y reducción de consumo."
              />
            </div>
            
            <div>
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-6 bg-primary rounded-full"></span>
                  <h3 className="text-xl font-bold">Opiniones de Clientes</h3>
                </div>
                <div className="flex items-center gap-1 text-amber-500">
                  <span className="font-bold">4.9</span>
                  <span className="material-symbols-outlined text-lg fill-1">star</span>
                </div>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Opinion
                  texto="¡Servicio increíble! Mi coche parece otro después de la reprogramación Stage 1. Muy profesionales y rápidos en Murcia."
                  nombre="Carlos M."
                  vehiculo="Propietario de BMW 330i"
                  avatar="https://lh3.googleusercontent.com/aida-public/AB6AXuDaxoXiqAH_sxHL13xmg7pUaSk6kWPnukFAXz5LqgCq7De1znl_Gdm4AqOYLxjwnb9TjIREF7OeA0gnRcl6vmacf27_Xt9aW_ttrTlRSn0dySCN6x9_RDryasnXahdWoftI9_GJbW_lxWszHL3ovf55tXN5RvfXt5KChL2e-Qe5bCdW_xiLfU2qGLDBHCBGfMAto5NPJlUMI-6hYSADnbfrUHT8bAQc13Td0okjC9G-RK9gp0PQq91nlL4CjFRUqepLfqy8VfRyNDui"
                />
                
                <Opinion
                  texto="Perdí mis llaves en la playa. Vinieron en 20 minutos y me hicieron una llave nueva en el momento. ¡Me salvaron el día!"
                  nombre="Elena S."
                  vehiculo="Propietaria de Audi A3"
                  avatar="https://lh3.googleusercontent.com/aida-public/AB6AXuCaLAUmN_osinMUvQGNPQGZZCZlOHL6vDwKXbLvGYPRsdgfQXmfi5xlCptMaTiVjmzX7PYOYT5ZYk5AGWB292kriTa4WzaB7mwt-GoDPkPPZTPuJi4fQ9tBJdp6hiJ8Cj3bbSwd16zVkYemC6z_3Z7nMova7RrUKffqESR0WwtiVMQ2FgJYXreUGZx02xWCIYjatom-yrdaiSfYkyG3e2a6UlOHZsIT4sxtcEMuBCltjqkOA49Ixp_3HxzfjR8Hiq2iF6Y-zK8okztS"
                />
              </div>
            </div>
          </div>
          
          <div className="lg:col-span-5">
            <CalendarioCitas />
          </div>
        </div>
      </main>
    </div>
  );
};

export default Citas;
