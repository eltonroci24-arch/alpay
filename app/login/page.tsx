"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { DEMO_EMAIL, DEMO_PASSWORD, isDemoLogin } from '@/lib/auth';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState(DEMO_EMAIL);
  const [password, setPassword] = useState(DEMO_PASSWORD);
  const [error, setError] = useState('');

  function login() {
    if (!isDemoLogin(email, password)) {
      setError('Email ose password gabim.');
      return;
    }
    localStorage.setItem('alpay_session', 'private-admin');
    router.push('/dashboard');
  }

  return (
    <main className="page">
      <div className="phone">
        <div className="status"><span>9:41</span><span>Secure Login</span><span>🔒</span></div>
        <div className="app">
          <div className="top">
            <div className="brand">
              <div className="logo">AL</div>
              <div><b>ALPAY Albania</b><span>Akses privat</span></div>
            </div>
          </div>

          <div className="card">
            <h2>Hyr si Admin</h2>
            <p>Ky MVP është i mbyllur për publikun. Për momentin hyn vetëm admin demo.</p>
            <label>Email</label>
            <input value={email} onChange={(e) => setEmail(e.target.value)} />
            <label>Password</label>
            <input value={password} type="password" onChange={(e) => setPassword(e.target.value)} />
            {error && <p style={{color:'#dc2626', fontWeight:800}}>{error}</p>}
            <button className="primary" style={{width:'100%', marginTop:14}} onClick={login}>Hyr</button>
          </div>

          <div className="card">
            <h3>Login demo</h3>
            <p><b>Email:</b> {DEMO_EMAIL}<br/><b>Password:</b> {DEMO_PASSWORD}</p>
          </div>
        </div>
      </div>
    </main>
  );
}
