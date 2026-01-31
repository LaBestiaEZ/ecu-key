import { Opinion } from './CitasComponents';

const CitasOpiniones = () => {
  return (
    <div>
      <div className="flex items-center gap-2 mb-6">
        <span className="w-1.5 h-6 bg-primary rounded-full"></span>
        <h3 className="text-xl font-bold">Opiniones Reales</h3>
      </div>
      
      <div className="space-y-4">
        <Opinion
          texto="Excelente trato y rapidez. El duplicado de mi llave de Mercedes quedó perfecto y mucho más barato que en el concesionario."
          nombre="Ricardo G."
          vehiculo="Propietario de C-Class"
          avatar="https://lh3.googleusercontent.com/aida-public/AB6AXuDaxoXiqAH_sxHL13xmg7pUaSk6kWPnukFAXz5LqgCq7De1znl_Gdm4AqOYLxjwnb9TjIREF7OeA0gnRcl6vmacf27_Xt9aW_ttrTlRSn0dySCN6x9_RDryasnXahdWoftI9_GJbW_lxWszHL3ovf55tXN5RvfXt5KChL2e-Qe5bCdW_xiLfU2qGLDBHCBGfMAto5NPJlUMI-6hYSADnbfrUHT8bAQc13Td0okjC9G-RK9gp0PQq91nlL4CjFRUqepLfqy8VfRyNDui"
        />
      </div>
    </div>
  );
};

export default CitasOpiniones;
