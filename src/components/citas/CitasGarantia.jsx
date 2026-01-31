import Card from '../common/Card';

const CitasGarantia = () => {
  return (
    <Card className="p-8">
      <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
        <span className="material-symbols-outlined text-primary">verified_user</span>
        Garantía Ecu Key
      </h3>
      <ul className="space-y-4 text-sm text-slate-600 dark:text-zinc-400">
        <li className="flex items-start gap-3">
          <span className="material-symbols-outlined text-green-500 text-sm mt-0.5">check_circle</span>
          <span>Equipamiento oficial de última generación para todas las marcas.</span>
        </li>
        <li className="flex items-start gap-3">
          <span className="material-symbols-outlined text-green-500 text-sm mt-0.5">check_circle</span>
          <span>Técnicos especialistas en Murcia con más de 10 años de experiencia.</span>
        </li>
        <li className="flex items-start gap-3">
          <span className="material-symbols-outlined text-green-500 text-sm mt-0.5">check_circle</span>
          <span>Servicio rápido y garantizado con soporte post-venta.</span>
        </li>
      </ul>
    </Card>
  );
};

export default CitasGarantia;
