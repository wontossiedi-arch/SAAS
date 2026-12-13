import { supabaseServer } from "@/lib/supabase";
import { createOrganization, signOut } from "./actions";
import { Submit } from "./submit";

export default async function Home({ searchParams }: { searchParams: Promise<{ message?: string }> }) {
  const { message } = await searchParams;
  const supabase = await supabaseServer();
  const { data, error } = await supabase.from("establishments").select("id, name").order("name");

  return (
    <>
      {error ? (
        <p role="alert" className="panneau">Chargement impossible. Actualisez la page.</p>
      ) : data.length === 0 ? (
        <form action={createOrganization} className="panneau">
          <h1 className="mb-4 text-2xl font-bold">Créez votre restaurant</h1>
          {message && <p role="alert" className="mb-4">{message}</p>}
          <label>Nom du restaurant<input className="champ" name="name" required minLength={2} /></label>
          <label>Premier point de vente<input className="champ" name="establishment" required minLength={2} /></label>
          <Submit label="Créer le restaurant" />
        </form>
      ) : (
        <section className="panneau">
          <h1 className="mb-4 text-2xl font-bold">Vos points de vente</h1>
          <ul>{data.map((e) => <li key={e.id} className="border-b border-trait py-3">{e.name}</li>)}</ul>
        </section>
      )}
      <form action={signOut} className="mx-auto max-w-md"><Submit label="Se déconnecter" secondary /></form>
    </>
  );
}
