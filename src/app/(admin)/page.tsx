import { supabaseServer } from "@/lib/supabase/server";
export const dynamic = "force-dynamic";
export default async function Panel() {
  const { count } = await supabaseServer().from("auxiliares").select("*", { count: "exact", head: true }).eq("activo", true);
  return (
    <div className="max-w-4xl">
      <h1 className="text-2xl font-semibold">Panel principal</h1>
      <p className="mt-1 text-slate-600">Departamento de Comunicaciones · Proyección</p>
      <div className="mt-8 border-t border-linea pt-6">
        <p className="text-sm text-slate-600">Auxiliares activos</p>
        <p className="text-4xl font-semibold text-ipuc">{count ?? 0}</p>
        {(count ?? 0) === 0 && <p className="mt-4 text-sm text-slate-600">Aún no hay auxiliares registrados. El registro se habilita en la Fase 4.</p>}
      </div>
    </div>
  );
}
