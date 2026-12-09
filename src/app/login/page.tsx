"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { supabaseBrowser } from "@/lib/supabase/client";
export default function Login() {
  const [email, setEmail] = useState(""); const [pass, setPass] = useState("");
  const [error, setError] = useState(""); const [busy, setBusy] = useState(false);
  const router = useRouter();
  async function enviar() {
    setBusy(true); setError("");
    const { error } = await supabaseBrowser().auth.signInWithPassword({ email, password: pass });
    setBusy(false);
    if (error) return setError("Correo o contraseña incorrectos. Revisa los datos e inténtalo de nuevo.");
    router.replace("/"); router.refresh();
  }
  return (
    <main className="min-h-screen grid lg:grid-cols-2 bg-white">
      <section className="hidden lg:flex flex-col items-center justify-center gap-10 bg-white border-r border-linea p-12">
        <img src="/logos/ipuc.png" alt="Iglesia Pentecostal Unida de Colombia" className="w-72 h-auto object-contain" />
        <img src="/logos/unanimes.png" alt="UNÁNIMES, teniendo un mismo sentir" className="w-64 h-auto object-contain" />
      </section>
      <section className="flex items-center justify-center p-8">
        <div className="w-full max-w-sm">
          <img src="/logos/decom.png" alt="DECOM" className="w-44 h-auto object-contain mb-8" />
          <h1 className="text-2xl font-semibold">Sistema de programación</h1>
          <p className="mt-1 text-sm text-slate-600">Ingresa con tu cuenta de administrador.</p>
          <label className="block mt-8 text-sm font-medium" htmlFor="e">Correo</label>
          <input id="e" type="email" autoComplete="email" value={email} onChange={e=>setEmail(e.target.value)}
            className="mt-1 w-full rounded-md border border-linea px-3 py-2.5" />
          <label className="block mt-4 text-sm font-medium" htmlFor="p">Contraseña</label>
          <input id="p" type="password" autoComplete="current-password" value={pass} onChange={e=>setPass(e.target.value)}
            onKeyDown={e=>e.key==="Enter"&&enviar()} className="mt-1 w-full rounded-md border border-linea px-3 py-2.5" />
          {error && <p role="alert" className="mt-3 text-sm text-red-700">{error}</p>}
          <button onClick={enviar} disabled={busy||!email||!pass}
            className="mt-6 w-full rounded-md bg-ipuc py-2.5 font-medium text-white transition-colors hover:bg-[#02396f] disabled:opacity-50">
            {busy ? "Ingresando…" : "Iniciar sesión"}
          </button>
        </div>
      </section>
    </main>
  );
}
