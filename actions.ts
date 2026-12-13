"use server";
import { redirect } from "next/navigation";
import { z } from "zod";
import { supabaseServer } from "@/lib/supabase";

const credentials = z.object({ email: z.email(), password: z.string().min(8) });
const org = z.object({ name: z.string().trim().min(2).max(80), establishment: z.string().trim().min(2).max(80) });
const fail = (path: string, message: string): never => redirect(`${path}?message=${encodeURIComponent(message)}`);

export async function authenticate(form: FormData) {
  const input = credentials.safeParse(Object.fromEntries(form));
  if (!input.success) return fail("/login", "Saisissez un e-mail valide et au moins 8 caractères.");
  const supabase = await supabaseServer();
  if (form.get("intent") === "signup") {
    const { data, error } = await supabase.auth.signUp(input.data);
    if (error) fail("/login", "Création du compte impossible. Réessayez.");
    if (!data.session) fail("/login", "Confirmez votre adresse avec l’e-mail reçu, puis connectez-vous.");
  } else {
    const { error } = await supabase.auth.signInWithPassword(input.data);
    if (error) fail("/login", "Connexion impossible. Vérifiez vos identifiants.");
  }
  redirect("/");
}

export async function createOrganization(form: FormData) {
  const input = org.safeParse(Object.fromEntries(form));
  if (!input.success) return fail("/", "Les noms doivent contenir 2 à 80 caractères.");
  const supabase = await supabaseServer();
  const { error } = await supabase.rpc("create_organization", { org_name: input.data.name, establishment_name: input.data.establishment });
  if (error) fail("/", "Création impossible. Réessayez.");
  redirect("/");
}

export async function signOut() {
  await (await supabaseServer()).auth.signOut();
  redirect("/login");
}
