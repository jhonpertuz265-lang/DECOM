import { redirect } from "next/navigation";
import { supabaseServer } from "@/lib/supabase/server";
import { cerrarSesion } from "./actions";
const menu = [["Panel", true], ["Auxiliares", false], ["Calendario", false], ["Programación", false],
  ["Eventos especiales", false], ["Historial", false]] as const;
export default async function Admin({ children }: { children: React.ReactNode }) {
  const { data: { user } } = await supabaseServer().auth.getUser();
  if (!user) redirect("/login");
  return (
    <div className="min-h-screen lg:grid lg:grid-cols-[240px_1fr]">
      <aside className="border-b lg:border-b-0 lg:border-r border-linea bg-white p-5 flex flex-col gap-6">
        <img src="/logos/decom.png" alt="DECOM" className="w-36 h-auto object-contain" />
        <nav className="flex lg:flex-col gap-1 overflow-x-auto text-sm" aria-label="Principal">
          {menu.map(([n, on]) => on
            ? <a key={n} href="/" className="rounded-md bg-humo px-3 py-2 font-medium text-ipuc border-l-4 border-oro">{n}</a>
            : <span key={n} className="rounded-md px-3 py-2 text-slate-400 whitespace-nowrap" title="Disponible en una fase posterior">{n}</span>)}
        </nav>
        <form action={cerrarSesion} className="lg:mt-auto">
          <button className="text-sm text-slate-600 hover:text-ipuc">Cerrar sesión</button>
        </form>
      </aside>
      <main className="bg-humo p-6 lg:p-10">{children}</main>
    </div>
  );
}
