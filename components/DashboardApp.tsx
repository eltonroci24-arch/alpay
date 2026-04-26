"use client";

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

type Screen = 'home' | 'send' | 'qr' | 'cards' | 'admin';

export default function DashboardApp() {
  const router = useRouter();
  const [screen, setScreen] = useState<Screen>('home');
  const [balance, setBalance] = useState(18750);
  const [receiver, setReceiver] = useState('');
  const [amount, setAmount] = useState('');
  const [txs, setTxs] = useState([
    { name: 'Elira Duka', meta: 'Sot 12:11 • completed', amount: '+2,000 Lek', type: 'pos' },
    { name: 'Market Tirana', meta: 'Dje 19:40 • completed', amount: '-850 Lek', type: 'neg' },
    { name: 'Bank Settlement', meta: 'Dje 23:59 • reconciled', amount: 'OK', type: 'pending' },
  ]);

  useEffect(() => {
    if (localStorage.getItem('alpay_session') !== 'private-admin') {
      router.push('/login');
    }
  }, [router]);

  function logout() {
    localStorage.removeItem('alpay_session');
    router.push('/login');
  }

  function pick(name: string, phone: string) {
    setReceiver(`${name} • ${phone}`);
    setScreen('send');
  }

  function pay() {
    const value = Number(amount);
    if (!value || value < 1) {
      alert('Vendos një shumë të vlefshme.');
      return;
    }
    if (value > balance) {
      alert('Demo: balanca nuk mjafton.');
      return;
    }
    setBalance(balance - value);
    const cleanName = receiver.split('•')[0].trim() || 'Marrës demo';
    setTxs([{ name: cleanName, meta: 'Tani • completed • ledger instant', amount: `-${value.toLocaleString('en-US')} Lek`, type: 'neg' }, ...txs]);
    alert(`Pagesa u krye: ${value.toLocaleString('en-US')} Lek te ${cleanName}. Settlement bëhet mbrapa me bankën.`);
    setAmount('');
    setReceiver('');
    setScreen('home');
  }

  const tabs: {id: Screen, label: string}[] = [
    { id: 'home', label: 'Home' },
    { id: 'send', label: 'Dërgo' },
    { id: 'qr', label: 'QR' },
    { id: 'cards', label: 'Banka' },
    { id: 'admin', label: 'Admin' },
  ];

  return (
    <main className="page">
      <div className="phone">
        <div className="status"><span>9:41</span><span>ALPAY Private</span><span>5G ▰</span></div>
        <div className="app">
          <div className="top">
            <div className="brand">
              <div className="logo">AL</div>
              <div><b>ALPAY Albania</b><span>Pagesa me numër telefoni</span></div>
            </div>
            <button className="secondary" onClick={logout} style={{padding:'9px 11px', fontSize:12}}>Dil</button>
          </div>

          {screen === 'home' && (
            <>
              <div className="card hero">
                <div className="row"><span className="small">Balanca teknike</span><span className="badge">Verified</span></div>
                <div className="balance">{balance.toLocaleString('en-US')} Lek</div>
                <div className="small">Model MobilePay-like: pagesa shfaqet instant, settlement bëhet mbrapa me bankat.</div>
                <div className="grid2" style={{marginTop:16}}>
                  <button className="ghost" onClick={() => setScreen('send')}>Dërgo para</button>
                  <button className="ghost" onClick={() => setScreen('qr')}>Merr para</button>
                </div>
              </div>

              <div className="card">
                <div className="row"><h3>Kontaktet</h3><span className="small">klik një</span></div>
                <Contact letter="A" name="Arben Hoxha" phone="+355 69 111 2222" onClick={() => pick('Arben Hoxha', '+355 69 111 2222')} />
                <Contact letter="E" name="Elira Duka" phone="+355 68 555 1010" onClick={() => pick('Elira Duka', '+355 68 555 1010')} />
                <Contact letter="M" name="Market Tirana" phone="Merchant account" onClick={() => pick('Market Tirana', '+355 67 333 4444')} />
              </div>

              <div className="card">
                <h3>Transaksionet</h3>
                {txs.map((tx, i) => (
                  <div className="tx" key={i}>
                    <div><div className="name">{tx.name}</div><div className="sub">{tx.meta}</div></div>
                    <div className={tx.type}>{tx.amount}</div>
                  </div>
                ))}
              </div>
            </>
          )}

          {screen === 'send' && (
            <>
              <div className="card">
                <h2>Dërgo para</h2>
                <label>Marrësi</label>
                <input value={receiver} onChange={(e) => setReceiver(e.target.value)} placeholder="Emër ose numër telefoni" />
                <label>Shuma në Lek</label>
                <input value={amount} onChange={(e) => setAmount(e.target.value)} type="number" placeholder="p.sh. 1000" />
                <label>Mesazh</label>
                <input placeholder="p.sh. kafe, qera, faturë" />
                <label>Burimi</label>
                <select><option>Kartë •••• 4242</option><option>BKT • IBAN demo</option><option>Raiffeisen • IBAN demo</option></select>
                <button className="primary" style={{width:'100%', marginTop:14}} onClick={pay}>Konfirmo me Face ID / PIN</button>
              </div>
              <div className="card">
                <h3>Çfarë ndodh mbrapa</h3>
                <Step n="1" title="Authorize" text="Kontroll balance, limite, fraud" done />
                <Step n="2" title="Instant ledger" text="Marrësi e sheh menjëherë" done />
                <Step n="3" title="Settlement" text="Pastrohet me bankat mbrapa" />
              </div>
            </>
          )}

          {screen === 'qr' && (
            <div className="card" style={{textAlign:'center'}}>
              <h2>Merr para</h2>
              <div className="qr"></div>
              <div className="name">Elton Roci</div>
              <div className="sub">alpay.al/elton • +355 69 123 4567</div>
              <button className="secondary" style={{width:'100%', marginTop:15}} onClick={() => alert('Link pagese u kopjua - demo')}>Kopjo linkun e pagesës</button>
            </div>
          )}

          {screen === 'cards' && (
            <>
              <div className="card">
                <h2>Banka & Karta</h2>
                <div className="adminrow"><div><div className="name">Visa •••• 4242</div><div className="sub">Primary funding source</div></div><span className="badge">Active</span></div>
                <div className="adminrow"><div><div className="name">BKT</div><div className="sub">IBAN demo • settlement enabled</div></div><span className="badge">Linked</span></div>
                <button className="secondary" style={{width:'100%', marginTop:12}} onClick={() => alert('Shto bankë/kartë - demo')}>+ Shto bankë/kartë</button>
              </div>
              <div className="card">
                <h3>Limitet</h3>
                <div className="row"><span>Ditor</span><b>50,000 Lek</b></div><br />
                <div className="row"><span>Mujor</span><b>500,000 Lek</b></div><br />
                <div className="row"><span>Status KYC</span><b style={{color:'#16a34a'}}>Verified</b></div>
              </div>
            </>
          )}

          {screen === 'admin' && (
            <>
              <div className="card">
                <h2>Admin Panel</h2>
                <div className="grid3">
                  <div><b>1,248</b><div className="small">Users</div></div>
                  <div><b>8.4M</b><div className="small">Lek volume</div></div>
                  <div><b>0.7%</b><div className="small">Risk flags</div></div>
                </div>
              </div>
              <div className="card">
                <h3>Monitoring</h3>
                <div className="adminrow"><div><div className="name">Payment engine</div><div className="sub">API latency 82ms</div></div><span className="badge">OK</span></div>
                <div className="adminrow"><div><div className="name">AML screening</div><div className="sub">2 transactions flagged</div></div><span className="pending">Review</span></div>
                <div className="adminrow"><div><div className="name">Bank settlement</div><div className="sub">Batch 23:59 ready</div></div><span className="badge">OK</span></div>
              </div>
              <div className="card">
                <h3>AI / Risk Engine</h3>
                <div className="notice">Në fazën tjetër këtu lidhet AI për risk scoring, detektim mashtrimesh dhe sinjale AML.</div>
              </div>
            </>
          )}
        </div>

        <div className="tabs">
          {tabs.map((t) => (
            <button key={t.id} className={`tab ${screen === t.id ? 'active' : ''}`} onClick={() => setScreen(t.id)}>{t.label}</button>
          ))}
        </div>
      </div>
    </main>
  );
}

function Contact({ letter, name, phone, onClick }: {letter:string; name:string; phone:string; onClick:()=>void}) {
  return (
    <div className="contact" onClick={onClick}>
      <div className="left"><div className="avatar">{letter}</div><div><div className="name">{name}</div><div className="sub">{phone}</div></div></div>
      <b>›</b>
    </div>
  );
}

function Step({ n, title, text, done }: {n:string; title:string; text:string; done?:boolean}) {
  return <div className="row" style={{justifyContent:'flex-start', margin:'12px 0'}}>
    <div className={`avatar ${done ? '' : ''}`} style={{width:30, height:30}}>{n}</div>
    <div><b>{title}</b><div className="sub">{text}</div></div>
  </div>;
}
