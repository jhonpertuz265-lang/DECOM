import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
export function supabaseServer() {
  const store = cookies();
  return createServerClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, {
    cookies: { getAll: () => store.getAll(),
      setAll: (list: { name: string; value: string; options?: any }[]) { name: string; value: string; options?: any }[]) => { try (list: { name: string; value: string; options?: any }[]) => store.set(c.name, c.value, c.options)); } catch {} } } });
}
