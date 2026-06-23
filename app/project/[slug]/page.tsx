import { supabase } from '@/lib/supabaseClient';

export default async function Project({ params }: any) {
  const { data } = await supabase
    .from('projects')
    .select('*')
    .eq('slug', params.slug)
    .single();

  return (
    <div>
      <h1>{data?.title}</h1>
      <p>{data?.short_description}</p>
    </div>
  );
}
