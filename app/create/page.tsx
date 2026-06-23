'use client';

import { useState } from 'react';
import { supabase } from '@/lib/supabaseClient';

export default function Create() {
  const [title, setTitle] = useState('');

  const create = async () => {
    const slug = title.toLowerCase().replace(/ /g, '-');

    await supabase.from('projects').insert({
      title,
      slug,
      visibility: 'public'
    });

    alert('Criado!');
  };

  return (
    <div>
      <input onChange={(e) => setTitle(e.target.value)} />
      <button onClick={create}>Publicar</button>
    </div>
  );
}
