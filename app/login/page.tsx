'use client';

import { useState } from 'react';
import { supabase } from '@/lib/supabaseClient';
import { validateSenacEmail } from '@/lib/auth';

export default function Login() {
  const [email, setEmail] = useState('');

  const login = async () => {
    if (!validateSenacEmail(email)) {
      alert('Somente SENAC');
      return;
    }

    await supabase.auth.signInWithOtp({ email });
    alert('Verifique seu email');
  };

  return (
    <div>
      <input onChange={(e) => setEmail(e.target.value)} />
      <button onClick={login}>Login</button>
    </div>
  );
}
