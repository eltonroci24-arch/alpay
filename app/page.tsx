import Link from 'next/link';

export default function Home() {
  return (
    <main className="page">
      <div className="phone">
        <div className="status"><span>9:41</span><span>ALPAY MVP</span><span>5G ▰</span></div>
        <div className="app">
          <div className="top">
            <div className="brand">
              <div className="logo">AL</div>
              <div><b>ALPAY Albania</b><span>Private MVP</span></div>
            </div>
            <div className="badge">Private</div>
          </div>

          <div className="card hero">
            <h1>Pagesa instant për Shqipëri</h1>
            <p>Ky është version fillestar MVP me akses privat vetëm për admin.</p>
            <Link href="/login"><button className="ghost" style={{width:'100%', marginTop:12}}>Hyr në ALPAY</button></Link>
          </div>

          <div className="card">
            <h3>Modulet aktive</h3>
            <p>Login privat, dashboard, dërgo para demo, QR, banka/karta, admin panel.</p>
            <div className="notice">Versioni real më pas lidhet me Supabase, bankë/payment processor, KYC dhe AML.</div>
          </div>
        </div>
      </div>
    </main>
  );
}
