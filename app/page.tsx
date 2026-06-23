import { supabase } from '@/lib/supabaseClient';

export default async function Home() {
  const { data } = await supabase.from('projects').select('*');

  return (
    <main style={{ padding: 20 }}>
      <h1>Portal SENAC</h1>
      {data?.map((p: any) => (
        <div key={p.id}>
          <h3>{p.title}</h3>
          <p>{p.short_description}</p>
        </div>
      ))}
    </main>
  );
}
