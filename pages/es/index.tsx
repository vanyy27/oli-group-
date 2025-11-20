import Head from 'next/head';
export default function Page(){
  return (<div className="wrapper">
    <Head><title>OLI Group — Landing</title></Head>
    <style>
html,body{margin:0;padding:0;font-family:system-ui,-apple-system,Segoe UI,Roboto,Ubuntu,Cantarell,'Helvetica Neue',Arial,'Noto Sans',sans-serif;background:#f7f7fb;color:#111}
.wrapper{max-width:1000px;margin:0 auto;padding:24px}
nav{display:flex;gap:12px;align-items:center;justify-content:space-between;background:#fff;border:1px solid #eee;border-radius:14px;padding:12px 16px;position:sticky;top:12px}
.badge{background:#f1f5f9;border:1px solid #e2e8f0;border-radius:999px;padding:4px 10px;font-size:12px;color:#334155}
h1{font-size:36px;line-height:1.1;margin:16px 0}
h2{font-size:24px;margin:16px 0 8px}
.card{background:#fff;border:1px solid #eee;border-radius:16px;padding:16px;margin:12px 0}
.grid{display:grid;gap:12px}
.grid-2{grid-template-columns:repeat(2,minmax(0,1fr))}
.grid-3{grid-template-columns:repeat(3,minmax(0,1fr))}
.btn{display:inline-flex;align-items:center;gap:8px;border:1px solid #111;border-radius:14px;padding:8px 12px;background:#111;color:#fff;text-decoration:none}
.btn.secondary{background:#fff;color:#111;border-color:#ddd}
.kpis{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin-top:16px}
.kpi{background:#fff;border:1px solid #eee;border-radius:14px;padding:12px;text-align:center}
.footer{margin:24px 0;font-size:12px;color:#475569;display:flex;justify-content:space-between}
.small{font-size:12px;color:#475569}
</style>
    <nav>
      <div style={display:'flex',gap:12,alignItems:'center'}>
        <div style={width:36,height:36,display:'flex',alignItems:'center',justifyContent:'center',borderRadius:12,background:'#111',color:'#fff',fontWeight:700}>LC</div>
        <div className="small">[Tu LLC] — Construcción Infill DFW</div>
      </div>
      <div style={display:'flex',gap:12,alignItems:'center'}>
        <span className="badge">DFW • Español/English</span>
        <a className="small" href="/en">EN</a>
        <a className="btn" href="https://calendly.com/" target="_blank" rel="noreferrer">Agenda 15 min</a>
      </div>
    </nav>

    <main>
      <div className="card">
        <h1>Ejecución sin drama. Tú aportas capital. Yo entrego: tiempo, costo y margen.</h1>
        <p className="small">30 años construyendo (3 en USA). Infill SFR en DFW. Modelos para inversores: PM/GC, JV 100% capital o Deuda + Kicker.</p>
        <div style={display:'flex',gap:8,marginTop:12}>
          <a className="btn" href="#offer">Oferta</a>
          <a className="btn secondary" href="#proof">Prueba</a>
        </div>
        <div className="kpis">
          <div className="kpi"><div className="small">Retornos proyecto</div><div style={fontWeight:700,fontSize:18}>10–40%</div></div>
          <div className="kpi"><div className="small">Venta típica</div><div style={fontWeight:700,fontSize:18}>$380k</div></div>
          <div className="kpi"><div className="small">Costo típico</div><div style={fontWeight:700,fontSize:18}>$300k</div></div>
        </div>
      </div>

      <div id="offer" className="card">
        <h2>Oferta — elige el vehículo</h2>
        <div className="grid grid-3">
          <div className="card"><strong>PM/GC</strong><div className="small">Retainer semanal + 4–8% hard. Pagos contra evidencia. Reportes semanales.</div></div>
          <div className="card"><strong>JV 100% Capital</strong><div className="small">Salario $1,200/sem (60%/40%). Retorno de capital → 50/50 utilidad.</div></div>
          <div className="card"><strong>Deuda + Kicker</strong><div className="small">10% + 2 pts + 10% utilidad (cap). Escrow & draws.</div></div>
        </div>
      </div>

      <div id="proof" className="card">
        <h2>Prueba — proyectos y números</h2>
        <div className="grid grid-3">
          <div className="card"><strong>Deal #1</strong><div className="small">$380k / ~$300k / 6–7 mo / $70–80k</div></div>
          <div className="card"><strong>Deal #2</strong><div className="small">$380k / ~$300k / 6–7 mo / $70–80k</div></div>
          <div className="card"><strong>Deal #3</strong><div className="small">$380k / ~$300k / 6–7 mo / $70–80k</div></div>
        </div>
      </div>

      <div id="plan" className="card">
        <h2>Plan — 5 pasos</h2>
        <ol className="small">
          <li>Proforma clara</li>
          <li>Presupuesto & cronograma</li>
          <li>Cuenta dual & seguros</li>
          <li>Reportes semanales</li>
          <li>Precio piso & downside</li>
        </ol>
      </div>

      <div id="downloads" className="card">
        <h2>Descargas — documentos reales</h2>
        <ul className="small">
          <li><a href="/mnt/data/Term_Sheet_JV_100_Capital_FINAL_ES.docx">Term Sheet — JV 100% Capital</a></li>
          <li><a href="/mnt/data/Term_Sheet_Deuda_Mas_Kicker_FINAL_ES.docx">Term Sheet — Deuda + Kicker</a></li>
          <li><a href="/mnt/data/SMART_FINANCE_2_with_CONTROLES.xlsx">SMART FINANCE Proforma + Controles</a></li>
        </ul>
      </div>

      <div id="contact" className="card">
        <h2>Contacto</h2>
        <a className="btn secondary" href="mailto:contact@oli-group.com">contact@oli-group.com</a>
      </div>
    </main>

    <div className="footer">
      <div>© {"}}new Date().getFullYear(){{"} OLI Group</div>
      <div className="small"><a href="#offer">Oferta</a> · <a href="#proof">Prueba</a> · <a href="#plan">Plan</a> · <a href="#downloads">Descargas</a></div>
    </div>
  </div>);
}
