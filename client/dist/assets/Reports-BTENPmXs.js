import{r as n,a8 as tt,j as e,a9 as rt,a2 as je,a7 as ze,A as ye,$ as at,a as Ge,Y as Ve,h as d,aa as He,ab as Ze,n as Me,ac as Be,J as it,x as Ue,y as lt,a0 as dt,ad as ct,ae as xt,o as ot,af as We,ag as st,G as ht,H as gt,c as Je,ah as bt,ai as J,t as pt,a6 as ut,aj as mt,ak as ft,l as Ne,al as jt,am as yt,b as Ye,an as qe,ao as Ee,ap as re,e as vt,aq as Ct}from"./index-Bt197kt5.js";import{u as P,w as Pe}from"./xlsx-C2K9OxTh.js";const _t=He`
  from { opacity: 0; transform: translateY(50px) scale(0.95); }
  to { opacity: 1; transform: translateY(0) scale(1); }
`,$t=d.div`
  position: fixed; top: 0; left: 0; right: 0; bottom: 0;
  background: rgba(15, 23, 42, 0.85);
  backdrop-filter: blur(12px);
  z-index: 1000;
  display: flex; justify-content: center; align-items: center;
  padding: clamp(0rem, 2vw, 1rem); /* Full width on mobile, padded on larger screens */
`,St=d.div`
  background: radial-gradient(circle at top right, #1e293b 0%, #0f172a 100%);
  width: 100%; max-width: 1000px;
  height: 100vh;
  border-radius: 0;
  border: 1px solid rgba(255,255,255,0.08);
  display: flex; flex-direction: column;
  overflow: hidden;
  box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5);
  animation: ${_t} 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards;

  @media (min-width: 768px) {
    height: 90vh;
    border-radius: 24px;
  }
`,At=d.div`
  padding: clamp(1rem, 3vw, 1.5rem);
  border-bottom: 1px solid rgba(255,255,255,0.08);
  display: flex; justify-content: space-between; align-items: flex-start;
  flex-direction: column;
  gap: 1rem;
  background: rgba(15, 23, 42, 0.6);
  backdrop-filter: blur(16px);
  
  @media (min-width: 768px) {
    flex-direction: row;
    align-items: center;
  }
`,wt=d.div`
  flex: 1;
  overflow-y: auto;
  padding: clamp(1rem, 3vw, 1.5rem);
  background: transparent;
  
  &::-webkit-scrollbar { width: 8px; }
  &::-webkit-scrollbar-track { background: rgba(255,255,255,0.02); }
  &::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.1); border-radius: 10px; }
  &::-webkit-scrollbar-thumb:hover { background: rgba(255,255,255,0.2); }
`,kt=d.div`
  padding: clamp(1rem, 3vw, 1.5rem);
  background: rgba(15, 23, 42, 0.8);
  backdrop-filter: blur(16px);
  border-top: 1px solid rgba(255,255,255,0.08);
  display: flex; justify-content: space-between; align-items: flex-start;
  flex-direction: column;
  gap: 1.5rem;
  
  @media (min-width: 768px) {
    flex-direction: row;
    align-items: center;
    gap: 0;
  }
`,Nt=d.div`
  display: flex;
  flex-wrap: wrap;
  gap: clamp(1rem, 3vw, 2.5rem);
  align-items: center;
  flex: 1 1 auto;
  justify-content: flex-start;

  @media (min-width: 768px) {
    justify-content: flex-end;
  }
`,Et=d.div`
  width: 100%;
  overflow-x: auto;
  border-radius: 12px;
  -webkit-overflow-scrolling: touch;
`,It=d.table`
  width: 100%; border-collapse: separate; border-spacing: 0; min-width: 600px;
  th, td { padding: 1.05rem 1rem; text-align: left; border-bottom: 1px solid rgba(255,255,255,0.06); color: #e2e8f0; font-size: 0.94rem; font-variant-numeric: tabular-nums; }
  th { position: sticky; top: 0; background: rgba(30, 41, 59, 0.98); backdrop-filter: blur(8px); font-weight: 700; color: #94a3b8; text-transform: uppercase; font-size: 0.8rem; letter-spacing: 0.05em; z-index: 10; }
  tr { transition: background-color 0.2s; }
  tr:hover td { background-color: rgba(255,255,255,0.03); }
  tr:last-child td { border-bottom: none; }
`,Tt=d.span`
  padding: 0.35rem 0.65rem; border-radius: 8px; font-size: 0.75rem; font-weight: 700; letter-spacing: 0.05em;
  ${a=>a.type==="IN"&&"background: rgba(16, 185, 129, 0.15); color: #34d399; border: 1px solid rgba(16, 185, 129, 0.3);"}
  ${a=>a.type==="OUT"&&"background: rgba(239, 68, 68, 0.15); color: #f87171; border: 1px solid rgba(239, 68, 68, 0.3);"}
  ${a=>a.type==="SALE"&&"background: rgba(59, 130, 246, 0.15); color: #60a5fa; border: 1px solid rgba(59, 130, 246, 0.3);"}
`,Xe=d.div`
  display: flex; align-items: center; gap: 0.5rem;
  background: rgba(15, 23, 42, 0.6); padding: 0.6rem 1rem; border-radius: 12px; border: 1px solid rgba(255,255,255,0.1);
  box-shadow: inset 0 2px 4px 0 rgba(0, 0, 0, 0.06);
  transition: all 0.3s ease;
  &:focus-within {
    border-color: rgba(59, 130, 246, 0.5);
    box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
  }
`,Rt=d.button`
  display: flex; align-items: center; justify-content: center; gap: 0.5rem;
  padding: 0.6rem 1.2rem; border-radius: 12px; font-weight: 600; font-size: 0.9rem;
  cursor: pointer; transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  border: 1px solid transparent;
  background: linear-gradient(135deg, #10b981 0%, #059669 100%);
  color: white;
  box-shadow: 0 4px 15px rgba(16, 185, 129, 0.3);
  width: 100%;
  
  @media (min-width: 768px) { width: auto; }

  &:hover { transform: translateY(-2px); box-shadow: 0 8px 20px rgba(16, 185, 129, 0.4); }
  &:active { transform: translateY(0); }
`,Dt=({onClose:a})=>{const[u,G]=n.useState(new Date().toLocaleDateString("sv-SE",{timeZone:"America/Managua"})),[S,X]=n.useState({office:{data:[],sessions:[],summary:{}},collectors:{data:[],sessions:[],summary:{}},grandTotal:{}}),[T,B]=n.useState(!0),[V,te]=n.useState(""),[R,ae]=n.useState("ALL"),p=async()=>{B(!0);try{const x=localStorage.getItem("token"),f=await(await fetch(`/api/reports/daily-details?startDate=${u}&endDate=${u}`,{headers:x?{Authorization:`Bearer ${x}`}:{}})).json();f.globalBox||f.office?X(f):X({globalBox:{data:f.details||[],sessions:[],summary:f.summary||{}},office:{data:f.details||[],sessions:[],summary:f.summary||{}},collectors:{data:[],sessions:[],summary:{}},grandTotal:f.summary||{}})}catch(x){console.error(x)}finally{B(!1)}};n.useEffect(()=>{p()},[u]);const U=x=>new Intl.NumberFormat("es-NI",{style:"currency",currency:"NIO"}).format(x||0),y=async()=>{const x=document.getElementById("btn-export-daily");x&&(x.innerText="⌛ Generando...");try{const F=localStorage.getItem("token"),f=await fetch(`/api/reports/daily-details/export?startDate=${u}&endDate=${u}`,{headers:F?{Authorization:`Bearer ${F}`}:{}});if(!f.ok)throw new Error("Error generando reporte");const l=await f.blob(),w=window.URL.createObjectURL(l),k=document.createElement("a");k.href=w,k.download=`Bitacora_Diaria_${u}.xlsx`,document.body.appendChild(k),k.click(),window.URL.revokeObjectURL(w),document.body.removeChild(k)}catch(F){console.error("Export Failed:",F),alert("Error al exportar el archivo")}finally{x&&(x.innerText="📊 Exportar Excel")}},oe=(x,F,f,l)=>{const{data:w,sessions:k,summary:$}=f,Y=(w||[]).filter(g=>{const K=g.status==="CANCELLED",L=g.type==="OUT"||g.type==="REFUND";if(R==="IN"&&(K||L)||R==="OUT"&&(K||!L)||R==="CANCELLED"&&!K)return!1;if(!V.trim())return!0;const H=V.toLowerCase();return String(g.client_name||"").toLowerCase().includes(H)||String(g.description||"").toLowerCase().includes(H)||String(g.collector||"").toLowerCase().includes(H)||String(g.contract_number||"").toLowerCase().includes(H)}),q=Y.length>0,D=k.length>0?k[0]:null;return e.jsxs("div",{style:{marginBottom:"2.5rem",background:"rgba(30, 41, 59, 0.4)",backdropFilter:"blur(12px)",borderRadius:"20px",border:`1px solid ${l}30`,boxShadow:"0 10px 25px -5px rgba(0,0,0,0.2)"},children:[e.jsxs("div",{style:{padding:"1.2rem",borderBottom:`1px solid ${l}20`,background:`linear-gradient(90deg, ${l}15 0%, transparent 100%)`,borderTopLeftRadius:"20px",borderTopRightRadius:"20px",display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:"1rem"},children:[e.jsxs("h3",{style:{margin:0,color:l,display:"flex",alignItems:"center",gap:"10px",fontSize:"1.2rem"},children:[F," ",x]}),D?e.jsxs("div",{style:{fontSize:"0.85rem",color:"#cbd5e1",textAlign:"right"},children:[e.jsxs("div",{children:[e.jsx("span",{style:{opacity:.7},children:"Iniciada por:"})," ",e.jsx("strong",{style:{color:"white"},children:D.username}),e.jsx("span",{style:{marginLeft:"10px",fontSize:"0.8rem",opacity:.5,backgroundColor:"rgba(0,0,0,0.3)",padding:"2px 6px",borderRadius:"4px"},children:new Date(D.start_time).toLocaleTimeString("es-NI",{timeZone:"America/Managua",hour12:!0,hour:"2-digit",minute:"2-digit"})})]}),D.status==="closed"&&e.jsxs("div",{style:{display:"flex",flexDirection:"column",alignItems:"flex-end",marginTop:"0.5rem"},children:[e.jsxs("div",{style:{color:"#f87171"},children:[e.jsx("span",{style:{opacity:.6},children:"Cerrada físico:"})," ",e.jsx("strong",{children:U(D.end_amount_physical)})]}),e.jsxs("div",{style:{fontSize:"0.75rem",marginTop:"4px"},children:[e.jsx("span",{style:{opacity:.6},children:"Esperado sistema:"})," ",e.jsx("strong",{style:{color:"white"},children:U(D.end_amount_system)})]}),e.jsxs("div",{style:{fontSize:"0.8rem",marginTop:"4px"},children:[e.jsx("span",{style:{opacity:.8},children:"Diferencia:"})," ",e.jsxs("strong",{style:{color:D.difference>0?"#34d399":D.difference<0?"#f87171":"white"},children:[D.difference>0?"+":"",U(D.difference)]})]}),D.closing_note&&e.jsxs("div",{style:{marginTop:"0.5rem",background:"rgba(234, 179, 8, 0.15)",borderLeft:"3px solid #eab308",padding:"6px 10px",color:"#fde047",fontSize:"0.75rem",maxWidth:"350px",textAlign:"left",wordBreak:"break-word",borderRadius:"0 4px 4px 0"},children:[e.jsx("span",{style:{fontWeight:"bold",display:"block",marginBottom:"2px"},children:"⚠️ Justificación de descuadre: "}),D.closing_note]})]})]}):e.jsx("div",{style:{fontSize:"0.8rem",color:"#64748b",fontStyle:"italic"},children:"Sin sesión formal iniciada"})]}),e.jsx("div",{style:{padding:"1rem"},children:q?e.jsxs(e.Fragment,{children:[e.jsx(Et,{style:{maxHeight:"400px",marginBottom:"1.5rem"},children:e.jsxs(It,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Hora"}),e.jsx("th",{children:"Tipo"}),e.jsx("th",{children:"Cliente / Razón"}),e.jsx("th",{children:"Responsable"}),e.jsx("th",{children:"Método"}),e.jsx("th",{style:{textAlign:"right"},children:"Monto"})]})}),e.jsx("tbody",{children:Y.map((g,K)=>{const L=g.status==="CANCELLED",H=g.type==="OUT"||g.type==="REFUND",j=!H&&(g.type==="SALE"||g.type==="IN"||g.category==="TRANSACTION");return e.jsxs("tr",{style:{opacity:L?.55:1},children:[e.jsx("td",{style:{fontFamily:"monospace",color:"#94a3b8"},children:new Date(g.created_at).toLocaleTimeString("es-NI",{timeZone:"America/Managua",hour12:!0,hour:"2-digit",minute:"2-digit"})}),e.jsx("td",{children:L?e.jsx("span",{style:{padding:"0.35rem 0.65rem",borderRadius:"8px",fontSize:"0.75rem",fontWeight:"700",letterSpacing:"0.05em",background:"rgba(239, 68, 68, 0.15)",color:"#f87171",border:"1px solid rgba(239, 68, 68, 0.3)"},children:"ANULADO"}):e.jsx(Tt,{type:H?"OUT":g.category==="TRANSACTION"?"SALE":g.type,children:H?"SALIDA":g.category==="TRANSACTION"?"COBRO":"INGRESO"})}),e.jsxs("td",{children:[e.jsx("div",{style:{fontWeight:"500",color:"white",textDecoration:L?"line-through":"none"},children:g.client_name||g.description}),g.client_name&&g.description&&g.client_name!==g.description&&e.jsx("div",{style:{fontSize:"0.8rem",color:"#64748b"},children:g.description}),g.contract_number&&e.jsxs("div",{style:{fontSize:"0.75rem",color:"#3b82f6"},children:["#",g.contract_number]}),L&&g.cancellation_reason&&e.jsxs("div",{style:{fontSize:"0.8rem",color:"#f87171",marginTop:"4px"},children:["Motivo: ",g.cancellation_reason]})]}),e.jsx("td",{children:g.collector}),e.jsx("td",{style:{textTransform:"capitalize"},children:g.payment_method}),e.jsxs("td",{style:{textAlign:"right",fontWeight:"bold",color:L?"#94a3b8":j?"#34d399":"#f87171",textDecoration:L?"line-through":"none"},children:[L?"":j?"+":"-"," ",Number(g.amount).toLocaleString("en-US",{minimumFractionDigits:2})]})]},K)})})]})}),e.jsxs("div",{style:{display:"flex",justifyContent:"flex-end",gap:"1.5rem",padding:"1.5rem",background:"rgba(0,0,0,0.25)",borderRadius:"14px",flexWrap:"wrap"},children:[e.jsxs("div",{style:{textAlign:"right",flex:"1 1 auto"},children:[e.jsx("div",{style:{fontSize:"0.75rem",color:"#94a3b8",textTransform:"uppercase",letterSpacing:"0.05em"},children:"Ingresos"}),e.jsx("div",{style:{color:"#34d399",fontWeight:"bold",fontSize:"1.1rem"},children:U(($.totalSales||0)+($.totalManualIn||0))})]}),e.jsxs("div",{style:{textAlign:"right",flex:"1 1 auto"},children:[e.jsx("div",{style:{fontSize:"0.75rem",color:"#94a3b8",textTransform:"uppercase",letterSpacing:"0.05em"},children:"Salidas"}),e.jsx("div",{style:{color:"#f87171",fontWeight:"bold",fontSize:"1.1rem"},children:U(($.totalManualOut||0)+($.totalRefunds||0))})]}),e.jsxs("div",{style:{textAlign:"right",borderLeft:"1px solid rgba(255,255,255,0.1)",paddingLeft:"1.5rem",flex:"1 1 auto"},children:[e.jsxs("div",{style:{fontSize:"0.75rem",color:"#94a3b8",textTransform:"uppercase",letterSpacing:"0.05em"},children:["Total ",x]}),e.jsx("div",{style:{color:"white",fontWeight:"900",fontSize:"1.4rem",textShadow:"0 2px 4px rgba(0,0,0,0.3)"},children:U($.net)})]})]})]}):e.jsxs("div",{style:{textAlign:"center",padding:"2rem",color:"#64748b",fontStyle:"italic"},children:["No hay movimientos registrados en ",x]})})]})};return tt.createPortal(e.jsx($t,{onClick:x=>x.target===x.currentTarget&&a(),children:e.jsxs(St,{className:"animate-slide-up",children:[e.jsx(At,{children:e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"1.25rem",flexWrap:"wrap",width:"100%"},children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",width:"100%",gap:"1rem"},children:[e.jsxs("h2",{style:{margin:0,color:"white",display:"flex",alignItems:"center",gap:"12px",fontSize:"clamp(1.2rem, 2.8vw, 1.5rem)"},children:[e.jsx(rt,{variant:"dark",height:32}),e.jsx("span",{children:"Bitácora Diaria (Caja Global)"})]}),e.jsx("button",{onClick:a,className:"btn-icon",style:{fontSize:"1.25rem",color:"#94a3b8",background:"rgba(255,255,255,0.06)",border:"1px solid rgba(255,255,255,0.12)",cursor:"pointer",borderRadius:"50%",width:"40px",height:"40px",display:"flex",alignItems:"center",justifyContent:"center"},children:e.jsx(je,{})})]}),e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"0.85rem",flexWrap:"wrap",width:"100%"},children:[e.jsxs(Xe,{children:[e.jsx(ze,{color:"#94a3b8"}),e.jsx("input",{type:"date",value:u,onChange:x=>G(x.target.value),style:{background:"transparent",border:"none",color:"white",fontFamily:"inherit",outline:"none",fontWeight:"500"}})]}),e.jsxs(Xe,{style:{flex:"1 1 200px"},children:[e.jsx(ye,{color:"#94a3b8"}),e.jsx("input",{type:"text",placeholder:"Buscar cliente, concepto o cajero...",value:V,onChange:x=>te(x.target.value),style:{background:"transparent",border:"none",color:"white",fontFamily:"inherit",outline:"none",width:"100%"}})]}),e.jsxs("select",{value:R,onChange:x=>ae(x.target.value),style:{background:"rgba(15, 23, 42, 0.6)",color:"white",border:"1px solid rgba(255,255,255,0.1)",borderRadius:"12px",padding:"0.6rem 0.9rem",outline:"none"},children:[e.jsx("option",{value:"ALL",style:{background:"#1e293b"},children:"Todos"}),e.jsx("option",{value:"IN",style:{background:"#1e293b"},children:"Ingresos"}),e.jsx("option",{value:"OUT",style:{background:"#1e293b"},children:"Salidas"}),e.jsx("option",{value:"CANCELLED",style:{background:"#1e293b"},children:"Anulados"})]}),e.jsxs(Rt,{id:"btn-export-daily",onClick:y,children:[e.jsx(at,{})," Exportar Excel"]})]})]})}),e.jsx(wt,{children:T?e.jsx("div",{style:{textAlign:"center",padding:"4rem",color:"#94a3b8",fontSize:"1rem"},children:"Cargando cajas..."}):e.jsx(e.Fragment,{children:oe("Caja Global",e.jsx(Ge,{}),S.globalBox||S.office,"#3b82f6")})}),e.jsxs(kt,{children:[e.jsx("div",{style:{display:"flex",gap:"1.25rem",flex:"1 1 auto",alignItems:"center"},children:e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"12px",background:"rgba(255,255,255,0.05)",padding:"0.85rem 1.1rem",borderRadius:"14px",border:"1px solid rgba(255,255,255,0.08)"},children:[e.jsx(Ve,{size:28,color:"#fbbf24"}),e.jsxs("div",{style:{lineHeight:"1.25"},children:[e.jsx("div",{style:{fontWeight:"800",color:"white",fontSize:"1.05rem"},children:"Resumen de Caja"}),e.jsx("div",{style:{fontSize:"0.82rem",color:"#94a3b8"},children:"Total consolidado del día"})]})]})}),e.jsxs(Nt,{children:[e.jsxs("div",{children:[e.jsx("div",{style:{fontSize:"0.75rem",color:"#94a3b8",textTransform:"uppercase",letterSpacing:"0.05em"},children:"Total Global Ingresos"}),e.jsx("div",{style:{fontSize:"1.2rem",color:"#34d399",fontWeight:"bold"},children:U((S.grandTotal?.totalSales||S.grandTotal?.sales||0)+(S.grandTotal?.totalManualIn||S.grandTotal?.entries||0))})]}),e.jsxs("div",{children:[e.jsx("div",{style:{fontSize:"0.75rem",color:"#94a3b8",textTransform:"uppercase",letterSpacing:"0.05em"},children:"Total Global Salidas"}),e.jsx("div",{style:{fontSize:"1.2rem",color:"#f87171",fontWeight:"bold"},children:U((S.grandTotal?.totalManualOut||S.grandTotal?.exits||0)+(S.grandTotal?.totalRefunds||S.grandTotal?.refunds||0))})]}),e.jsxs("div",{style:{borderLeft:"2px solid rgba(255,255,255,0.1)",paddingLeft:"clamp(1rem, 3vw, 2rem)"},children:[e.jsx("div",{style:{fontSize:"0.85rem",color:"#cbd5e1",fontWeight:"800",textTransform:"uppercase",letterSpacing:"0.05em"},children:"Gran Total Efectivo"}),e.jsx("div",{style:{fontSize:"clamp(1.8rem, 4vw, 2.5rem)",color:"#fbbf24",fontWeight:"900",textShadow:"0 4px 10px rgba(251, 191, 36, 0.3)",lineHeight:"1"},children:U(S.grandTotal?.net)})]})]})]})]})}),document.body)},Lt=d.div`
  background: rgba(30, 41, 59, 0.55);
  backdrop-filter: blur(12px);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 20px;
  padding: clamp(1rem, 2.5vw, 1.5rem);
  margin-bottom: 2rem;
`,Ot=d.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(185px, 1fr));
  gap: 0.9rem;
  margin-bottom: 1.5rem;
`,ie=d.div`
  background: ${a=>a.$bg||"rgba(15, 23, 42, 0.6)"};
  border: 1px solid ${a=>a.$border||"rgba(255,255,255,0.08)"};
  border-radius: 16px;
  padding: 1rem 1.1rem;
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
`,le=d.div`
  font-size: 0.82rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  color: ${a=>a.$color||"#94a3b8"};
  display: flex;
  align-items: center;
  gap: 0.45rem;
`,de=d.div`
  font-size: clamp(1.35rem, 2.5vw, 1.75rem);
  font-weight: 800;
  color: ${a=>a.$color||"#f8fafc"};
  font-variant-numeric: tabular-nums;
`,Ie=d.div`
  width: 100%;
  overflow-x: auto;
  border-radius: 12px;
  border: 1px solid rgba(255, 255, 255, 0.06);
`,Te=d.table`
  width: 100%;
  border-collapse: collapse;
  min-width: 720px;
  th, td {
    padding: 0.85rem 1rem;
    text-align: left;
    border-bottom: 1px solid rgba(255, 255, 255, 0.06);
    font-size: 0.93rem;
    color: #e2e8f0;
    font-variant-numeric: tabular-nums;
  }
  th {
    background: rgba(15, 23, 42, 0.85);
    color: #94a3b8;
    font-size: 0.8rem;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    font-weight: 700;
  }
  tbody tr:hover td {
    background: rgba(255, 255, 255, 0.03);
  }
  tfoot td {
    background: rgba(59, 130, 246, 0.12);
    color: #f8fafc;
    font-weight: 800;
    border-top: 2px solid rgba(59, 130, 246, 0.35);
  }
`,be=d.span`
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  padding: 0.25rem 0.65rem;
  border-radius: 999px;
  font-size: 0.72rem;
  font-weight: 700;
  background: ${a=>a.$bg||"rgba(59,130,246,0.15)"};
  color: ${a=>a.$color||"#60a5fa"};
  border: 1px solid ${a=>a.$border||"rgba(59,130,246,0.3)"};
`,pe=d.button`
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  padding: 0.55rem 1rem;
  border-radius: 10px;
  font-weight: 600;
  font-size: 0.84rem;
  cursor: pointer;
  border: 1px solid ${a=>a.$border||"transparent"};
  background: ${a=>a.$bg||"linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)"};
  color: ${a=>a.$color||"white"};
  transition: all 0.2s;
  &:disabled { opacity: 0.5; cursor: not-allowed; }
  &:hover:not(:disabled) { transform: translateY(-1px); filter: brightness(1.08); }
`,Ft=d.div`
  display: flex;
  gap: 0.5rem;
  flex-wrap: wrap;
  margin-bottom: 1.25rem;
`,Re=d.button`
  padding: 0.5rem 1rem;
  border-radius: 10px;
  font-weight: 700;
  font-size: 0.83rem;
  cursor: pointer;
  border: 1px solid ${a=>a.$active?"rgba(59,130,246,0.5)":"rgba(255,255,255,0.08)"};
  background: ${a=>a.$active?"rgba(59,130,246,0.2)":"rgba(15,23,42,0.5)"};
  color: ${a=>a.$active?"#60a5fa":"#94a3b8"};
  transition: all 0.2s;
`,zt=d.input`
  background: rgba(15, 23, 42, 0.7);
  border: 1px solid rgba(255, 255, 255, 0.12);
  color: #f8fafc;
  padding: 0.5rem 0.85rem;
  border-radius: 10px;
  font-size: 0.85rem;
  outline: none;
  &:focus { border-color: #3b82f6; }
`,De=d.select`
  background: rgba(15, 23, 42, 0.7);
  border: 1px solid rgba(255, 255, 255, 0.12);
  color: #f8fafc;
  padding: 0.5rem 0.85rem;
  border-radius: 10px;
  font-size: 0.85rem;
  outline: none;
  option { background: #1e293b; }
`,Ae={FACTURACION:{label:"Facturación",bg:"rgba(16,185,129,0.15)",color:"#34d399",border:"rgba(16,185,129,0.3)"},ABONO:{label:"Abono",bg:"rgba(59,130,246,0.15)",color:"#60a5fa",border:"rgba(59,130,246,0.3)"},OTRA_ENTRADA:{label:"Otra Entrada",bg:"rgba(14,165,233,0.15)",color:"#38bdf8",border:"rgba(14,165,233,0.3)"},GASTO:{label:"Gasto",bg:"rgba(239,68,68,0.15)",color:"#f87171",border:"rgba(239,68,68,0.3)"},DEVOLUCION:{label:"Devolución",bg:"rgba(245,158,11,0.15)",color:"#fbbf24",border:"rgba(245,158,11,0.3)"},CANCELACION:{label:"Cancelación",bg:"rgba(148,163,184,0.15)",color:"#94a3b8",border:"rgba(148,163,184,0.3)"}},Mt=({dailyClosing:a,startDate:u,endDate:G,loading:S,onClosingSaved:X})=>{const[T,B]=n.useState("cuadre"),[V,te]=n.useState(""),[R,ae]=n.useState("ALL"),[p,U]=n.useState("ALL"),[y,oe]=n.useState("ALL"),[x,F]=n.useState(!1),[f,l]=n.useState(""),[w,k]=n.useState(!1),[$,Y]=n.useState(null),[q,D]=n.useState(null),[g,K]=n.useState([]),[L,H]=n.useState(!1),[j,ve]=n.useState(null);n.useEffect(()=>{D(a?.cierre_guardado||null)},[a?.cierre_guardado,u,G]);const o=n.useCallback(r=>new Intl.NumberFormat("es-NI",{style:"currency",currency:"NIO"}).format(Number(r)||0),[]),m=a?.resumen||{saldo_inicial:0,total_facturacion:a?.ingresos||0,total_abonos:0,total_otras_entradas:0,total_ingresos:a?.ingresos||0,total_gastos:a?.egresos||0,total_devoluciones:a?.devoluciones||0,total_cancelaciones:0,balance_operativo:a?.balance_dia||0,total_neto_esperado:a?.balance_dia||0},Z=n.useMemo(()=>a?.por_usuario||[],[a?.por_usuario]),he=n.useMemo(()=>a?.por_metodo_pago||[],[a?.por_metodo_pago]),Q=n.useMemo(()=>a?.movimientos||[],[a?.movimientos]),fe=n.useMemo(()=>a?.sesiones||[],[a?.sesiones]),v=a?.cuadre_verificado||{cuadra_exacto:!0,diferencia_ingresos:0},C=n.useMemo(()=>Z.reduce((r,h)=>({facturacion:r.facturacion+(Number(h.facturacion)||0),abonos:r.abonos+(Number(h.abonos)||0),otras_entradas:r.otras_entradas+(Number(h.otras_entradas)||0),total_ingresos:r.total_ingresos+(Number(h.total_ingresos??h.total)||0),gastos:r.gastos+(Number(h.gastos)||0),subtotal_neto:r.subtotal_neto+(Number(h.subtotal_neto)||0)}),{facturacion:0,abonos:0,otras_entradas:0,total_ingresos:0,gastos:0,subtotal_neto:0}),[Z]),E=n.useMemo(()=>{const r=V.trim().toLowerCase();return Q.filter(h=>R!=="ALL"&&h.movement_type!==R||p!=="ALL"&&h.username!==p||y!=="ALL"&&h.payment_method!==y?!1:r?String(h.description||"").toLowerCase().includes(r)||String(h.client_name||"").toLowerCase().includes(r)||String(h.username||"").toLowerCase().includes(r)||String(h.category||"").toLowerCase().includes(r)||String(h.reference_id||"").toLowerCase().includes(r):!0)},[Q,V,R,p,y]),W=n.useMemo(()=>E.reduce((r,h)=>{const t=Number(h.amount)||0;return h.movement_type==="CANCELACION"?r.cancelado+=t:h.movement_type==="GASTO"||h.movement_type==="DEVOLUCION"?r.salida+=t:r.entrada+=t,r},{entrada:0,salida:0,cancelado:0}),[E]),I=n.useCallback(async()=>{H(!0);try{const r=localStorage.getItem("token"),t=await fetch("/api/reports/daily-closings?limit=50",{headers:r?{Authorization:`Bearer ${r}`}:{}});if(t.ok){const i=await t.json();K(Array.isArray(i)?i:[])}}catch(r){console.error("Error cargando historial de cierres:",r)}finally{H(!1)}},[]);n.useEffect(()=>{T==="historial"&&I()},[T,I]);const Ce=async()=>{F(!0),Y(null);try{const r=localStorage.getItem("token"),t=await fetch("/api/reports/daily-closings",{method:"POST",headers:{"Content-Type":"application/json",...r?{Authorization:`Bearer ${r}`}:{}},body:JSON.stringify({closing_date:u,shift_label:"DIA_COMPLETO",notes:f.trim()||null})}),i=await t.json();t.ok?(D(i.closing),k(!1),l(""),Y({type:"success",text:`Cierre del ${u} guardado correctamente (ID #${i.closing.id}).`}),X&&X(i.closing)):Y({type:"error",text:i.msg||"No se pudo guardar el cierre."})}catch{Y({type:"error",text:"Error de conexión al guardar cierre."})}finally{F(!1)}},ke=()=>{const r=P.book_new(),h=c=>!c||!c.length?[]:Object.keys(c[0]).map(ge=>({wch:Math.min(45,Math.max(ge.length+2,...c.map(nt=>String(nt[ge]??"").length+2)))})),t=Number(m.total_facturacion||0)+Number(m.total_abonos||0),i=[{Concepto:"Periodo del Reporte",Valor:`${u} al ${G}`},{Concepto:"Saldo Inicial (Fondo de Caja)",Valor:Number(m.saldo_inicial||0)},{Concepto:"Total Facturación / Cobros",Valor:t},{Concepto:"Total Otras Entradas",Valor:Number(m.total_otras_entradas||0)},{Concepto:"TOTAL RECAUDADO (INGRESOS)",Valor:Number(m.total_ingresos||0)},{Concepto:"Total Gastos / Egresos",Valor:Number(m.total_gastos||0)},{Concepto:"Total Cancelaciones (Solo Auditoría)",Valor:Number(m.total_cancelaciones||0)},{Concepto:"TOTAL NETO ESPERADO EN CAJA",Valor:Number(m.total_neto_esperado||0)},{Concepto:"Estado del Cuadre",Valor:v.cuadra_exacto?"CUADRE EXACTO 100%":`DIFERENCIA: ${v.diferencia_ingresos}`},...he.map(c=>({Concepto:`Método de Pago — ${c.label} (Neto)`,Valor:Number(c.neto||0)}))],b=P.json_to_sheet(i);b["!cols"]=h(i),P.book_append_sheet(r,b,"Resumen General");const s=Z.map(c=>({Cajero:c.username,Nombre:c.full_name||c.username,"Facturación (C$)":Number(c.facturacion||0)+Number(c.abonos||0),"Otras Entradas (C$)":Number(c.otras_entradas||0),"Total Ingresos (C$)":Number(c.total_ingresos??c.total??0),"Gastos (C$)":Number(c.gastos||0),"Subtotal Neto (C$)":Number(c.subtotal_neto||0)}));s.push({Cajero:"TOTALES (CUADRE)",Nombre:v.cuadra_exacto?"VERIFICADO 100%":"REVISAR","Facturación (C$)":C.facturacion+C.abonos,"Otras Entradas (C$)":C.otras_entradas,"Total Ingresos (C$)":C.total_ingresos,"Gastos (C$)":C.gastos,"Subtotal Neto (C$)":C.subtotal_neto});const O=P.json_to_sheet(s);O["!cols"]=h(s),P.book_append_sheet(r,O,"Desglose por Cajero");const _=Q.map(c=>{const ne=c.movement_type==="GASTO"||c.movement_type==="DEVOLUCION",ge=c.movement_type==="CANCELACION";return{"Fecha y Hora (NI)":new Date(c.created_at).toLocaleString("es-NI",{timeZone:"America/Managua",hour12:!0}),Tipo:Ae[c.movement_type]?.label||c.movement_type,Categoría:c.category||"Otros","Factura / Ref.":c.reference_id||"—","Cliente / Beneficiario":c.client_name||"N/A",Descripción:c.description||"",Cajero:c.username,"Método de Pago":c.payment_method,"Entrada (C$)":!ne&&!ge?Number(c.amount||0):0,"Salida (C$)":ne&&!ge?Number(c.amount||0):0,Estado:ge?"ANULADO":"COMPLETADO"}}),$e=P.json_to_sheet(_.length?_:[{Mensaje:"Sin movimientos en este periodo"}]);$e["!cols"]=h(_.length?_:[{Mensaje:"Sin movimientos en este periodo"}]),P.book_append_sheet(r,$e,"Detalle de Movimientos");const ee=fe.map(c=>{const ne=Number(c.difference||0);return{"ID Turno":c.id,Cajero:c.username||"Sistema",Apertura:c.start_time?new Date(c.start_time).toLocaleString("es-NI",{timeZone:"America/Managua",hour12:!0}):"—",Cierre:c.end_time?new Date(c.end_time).toLocaleString("es-NI",{timeZone:"America/Managua",hour12:!0}):"EN CURSO",Estado:c.status==="closed"?"CERRADA":"ABIERTA","Fondo Inicial (C$)":Number(c.start_amount||0),"Esperado Sistema (C$)":c.status==="closed"?Number(c.end_amount_system||0):0,"Contado Físico (C$)":c.status==="closed"?Number(c.end_amount_physical||0):0,"Diferencia (C$)":c.status==="closed"?ne:0,Resultado:c.status!=="closed"?"EN CURSO":Math.abs(ne)<.01?"CUADRE EXACTO":ne>0?"SOBRANTE":"FALTANTE",Observaciones:c.closing_note||""}}),Se=P.json_to_sheet(ee.length?ee:[{Mensaje:"Sin sesiones de caja en este periodo"}]);Se["!cols"]=h(ee.length?ee:[{Mensaje:"Sin sesiones de caja en este periodo"}]),P.book_append_sheet(r,Se,"Arqueo y Turnos"),Pe(r,`Reporte_Caja_Completo_${u}_al_${G}.xlsx`)},se=()=>{const r=window.open("","_blank","width=980,height=760");if(!r)return;let h="Usuario del Sistema";try{const s=JSON.parse(localStorage.getItem("user")||"{}");(s.full_name||s.username)&&(h=s.full_name||s.username)}catch{}const t=Z.map(s=>`
            <tr>
                <td>${s.username}</td>
                <td class="num">${o(Number(s.facturacion||0)+Number(s.abonos||0))}</td>
                <td class="num">${o(s.otras_entradas)}</td>
                <td class="num"><b>${o(s.total_ingresos??s.total)}</b></td>
                <td class="num">${o(s.gastos)}</td>
                <td class="num"><b>${o(s.subtotal_neto)}</b></td>
            </tr>
        `).join(""),i=fe.map(s=>{const O=Number(s.difference||0);return`
            <tr>
                <td>#${s.id} (${s.username||"Sistema"})</td>
                <td>${s.start_time?new Date(s.start_time).toLocaleString("es-NI",{timeZone:"America/Managua",hour12:!0}):"—"}</td>
                <td>${s.end_time?new Date(s.end_time).toLocaleString("es-NI",{timeZone:"America/Managua",hour12:!0}):"ABIERTA"}</td>
                <td class="num">${o(s.start_amount)}</td>
                <td class="num">${s.status==="closed"?o(s.end_amount_system):"—"}</td>
                <td class="num">${s.status==="closed"?o(s.end_amount_physical):"—"}</td>
                <td class="num"><b>${s.status==="closed"?o(O):"—"}</b></td>
            </tr>`}).join(""),b=Q.map(s=>{const O=s.movement_type==="GASTO"||s.movement_type==="DEVOLUCION",_=s.movement_type==="CANCELACION";return`
            <tr>
                <td>${new Date(s.created_at).toLocaleTimeString("es-NI",{timeZone:"America/Managua",hour12:!0,hour:"2-digit",minute:"2-digit"})}</td>
                <td>${Ae[s.movement_type]?.label||s.movement_type}</td>
                <td>${s.category||"Otros"}</td>
                <td>${s.reference_id||"—"}</td>
                <td>${s.client_name} — ${s.description}</td>
                <td>${s.username}</td>
                <td class="num">${!O&&!_?o(s.amount):"—"}</td>
                <td class="num">${O&&!_?o(s.amount):"—"}</td>
            </tr>`}).join("");r.document.write(`
            <html><head><title>Cierre de Caja ${u}</title>
            <style>
                body { font-family: Arial, sans-serif; padding: 24px; color: #111; font-size: 12px; }
                .header { display: flex; justify-content: space-between; border-bottom: 2px solid #1e293b; padding-bottom: 10px; margin-bottom: 14px; }
                h2 { margin: 0 0 4px; font-size: 18px; }
                h3 { margin: 16px 0 6px; font-size: 14px; border-left: 3px solid #2563eb; padding-left: 6px; }
                table { width: 100%; border-collapse: collapse; margin-top: 6px; font-size: 11px; }
                th, td { border: 1px solid #cbd5e1; padding: 5px 7px; }
                th { background: #f1f5f9; text-align: left; }
                .num { text-align: right; white-space: nowrap; }
                .grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; margin: 10px 0; }
                .box { border: 1px solid #cbd5e1; padding: 8px; border-radius: 4px; background: #f8fafc; }
                .signatures { display: grid; grid-template-columns: 1fr 1fr; gap: 60px; margin-top: 50px; page-break-inside: avoid; }
                .sig-line { border-top: 1px solid #111; padding-top: 6px; text-align: center; font-size: 12px; }
                @media print { body { padding: 10px; } }
            </style></head><body>
            <div class="header">
                <div style="display:flex;align-items:center;gap:12px;">
                    <img src="${window.location.origin}/logo.png" alt="Americable" style="height:44px;width:auto;object-fit:contain;" onerror="this.style.display='none'" />
                    <div>
                        <h2>AMERICABLE — REPORTE DE CIERRE DE CAJA</h2>
                        <div>Periodo: <b>${u}</b> al <b>${G}</b></div>
                    </div>
                </div>
                <div style="text-align:right">
                    <div>Impreso: ${new Date().toLocaleString("es-NI",{timeZone:"America/Managua",hour12:!0})}</div>
                    <div>Generado por: <b>${h}</b></div>
                </div>
            </div>

            <div class="grid">
                <div class="box">Saldo Inicial:<br><b>${o(m.saldo_inicial)}</b></div>
                <div class="box">Facturación:<br><b>${o(Number(m.total_facturacion||0)+Number(m.total_abonos||0))}</b></div>
                <div class="box">Otras Entradas:<br><b>${o(m.total_otras_entradas)}</b></div>
                <div class="box">Total Recaudado:<br><b>${o(m.total_ingresos)}</b></div>
                <div class="box">Total Gastos:<br><b>${o(m.total_gastos)}</b></div>
                <div class="box">Cancelaciones (Aud.):<br><b>${o(m.total_cancelaciones)}</b></div>
                <div class="box"><b>Neto Esperado Caja:</b><br><b>${o(m.total_neto_esperado)}</b></div>
            </div>

            <h3>1. Desglose por Cajero</h3>
            <table>
                <thead><tr><th>Cajero</th><th class="num">Facturación</th><th class="num">Otras Entradas</th><th class="num">Total Ingresos</th><th class="num">Gastos</th><th class="num">Subtotal Neto</th></tr></thead>
                <tbody>${t||'<tr><td colspan="6">Sin movimientos</td></tr>'}</tbody>
                <tfoot><tr>
                    <td><b>TOTALES</b></td>
                    <td class="num"><b>${o(C.facturacion+C.abonos)}</b></td>
                    <td class="num"><b>${o(C.otras_entradas)}</b></td>
                    <td class="num"><b>${o(C.total_ingresos)}</b></td>
                    <td class="num"><b>${o(C.gastos)}</b></td>
                    <td class="num"><b>${o(C.subtotal_neto)}</b></td>
                </tr></tfoot>
            </table>

            <h3>2. Arqueo y Sesiones de Turno</h3>
            <table>
                <thead><tr><th>Turno / Cajero</th><th>Apertura</th><th>Cierre</th><th class="num">Fondo Inicial</th><th class="num">Esperado</th><th class="num">Físico</th><th class="num">Diferencia</th></tr></thead>
                <tbody>${i||'<tr><td colspan="7">Sin sesiones registradas</td></tr>'}</tbody>
            </table>

            <h3>3. Detalle de Movimientos del Periodo (${Q.length})</h3>
            <table>
                <thead><tr><th>Hora</th><th>Tipo</th><th>Categoría</th><th>Ref.</th><th>Cliente / Descripción</th><th>Cajero</th><th class="num">Entrada</th><th class="num">Salida</th></tr></thead>
                <tbody>${b||'<tr><td colspan="8">Sin movimientos</td></tr>'}</tbody>
            </table>

            <div class="signatures">
                <div class="sig-line"><b>Firma Cajero Responsable</b><br>Nombre y Fecha</div>
                <div class="sig-line"><b>Firma Gerencia / Revisión</b><br>Nombre y Fecha</div>
            </div>
            <script>window.print();<\/script>
            </body></html>
        `),r.document.close()},_e=u===G;return e.jsxs(Lt,{children:[e.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:"0.75rem",marginBottom:"1rem"},children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"0.75rem",flexWrap:"wrap"},children:[e.jsxs("h2",{style:{margin:0,fontSize:"1.25rem",color:"#f8fafc",display:"flex",alignItems:"center",gap:"0.5rem"},children:[e.jsx(Ge,{color:"#3b82f6"})," Cuadre de Caja (",u,u!==G?` al ${G}`:"",")"]}),S?e.jsx(be,{$bg:"rgba(148,163,184,0.15)",$color:"#cbd5e1",$border:"rgba(148,163,184,0.3)",children:"Actualizando..."}):v.cuadra_exacto?e.jsxs(be,{$bg:"rgba(16,185,129,0.15)",$color:"#34d399",$border:"rgba(16,185,129,0.35)",children:[e.jsx(Me,{})," Cuadre Exacto 100%"]}):e.jsxs(be,{$bg:"rgba(239,68,68,0.15)",$color:"#f87171",$border:"rgba(239,68,68,0.35)",children:[e.jsx(Be,{})," Diferencia: ",o(v.diferencia_ingresos)]}),q&&_e&&e.jsxs(be,{$bg:"rgba(139,92,246,0.15)",$color:"#c4b5fd",$border:"rgba(139,92,246,0.35)",children:["Cierre Guardado (#",q.id,")"]})]}),e.jsxs("div",{style:{display:"flex",gap:"0.5rem",flexWrap:"wrap"},children:[_e&&e.jsxs(pe,{$bg:q?"rgba(139,92,246,0.2)":"linear-gradient(135deg, #10b981 0%, #059669 100%)",$border:q?"rgba(139,92,246,0.4)":"transparent",$color:"white",disabled:!!q||x,onClick:()=>k(!0),title:q?"Ya existe un cierre guardado para esta fecha":"Guardar cierre inmutable en base de datos",children:[e.jsx(it,{})," ",q?"Cierre Guardado":"Guardar Cierre del Día"]}),e.jsxs(pe,{$bg:"rgba(59,130,246,0.15)",$border:"rgba(59,130,246,0.35)",$color:"#60a5fa",onClick:se,children:[e.jsx(at,{})," Imprimir"]}),e.jsxs(pe,{$bg:"rgba(16,185,129,0.15)",$border:"rgba(16,185,129,0.35)",$color:"#34d399",onClick:ke,children:[e.jsx(Ue,{})," Excel"]})]})]}),$&&e.jsxs("div",{style:{padding:"0.75rem 1rem",borderRadius:"10px",marginBottom:"1rem",fontSize:"0.88rem",background:$.type==="success"?"rgba(16,185,129,0.15)":"rgba(239,68,68,0.15)",border:`1px solid ${$.type==="success"?"rgba(16,185,129,0.4)":"rgba(239,68,68,0.4)"}`,color:$.type==="success"?"#34d399":"#f87171",display:"flex",justifyContent:"space-between",alignItems:"center"},children:[e.jsx("span",{children:$.text}),e.jsx("button",{onClick:()=>Y(null),style:{background:"none",border:"none",color:"inherit",cursor:"pointer"},children:e.jsx(je,{})})]}),e.jsxs(Ft,{children:[e.jsx(Re,{$active:T==="cuadre",onClick:()=>B("cuadre"),children:"Resumen y Cajeros"}),e.jsxs(Re,{$active:T==="movimientos",onClick:()=>B("movimientos"),children:["Movimientos del Día (",Q.length,")"]}),e.jsxs(Re,{$active:T==="historial",onClick:()=>B("historial"),children:[e.jsx(lt,{style:{marginRight:5}})," Historial de Cierres Guardados"]})]}),T==="cuadre"&&e.jsxs(e.Fragment,{children:[e.jsxs(Ot,{children:[e.jsxs(ie,{children:[e.jsxs(le,{children:[e.jsx(Ve,{})," Saldo Inicial"]}),e.jsx(de,{children:o(m.saldo_inicial)})]}),e.jsxs(ie,{$border:"rgba(16,185,129,0.25)",children:[e.jsxs(le,{$color:"#34d399",children:[e.jsx(dt,{})," Facturación"]}),e.jsx(de,{$color:"#34d399",children:o(Number(m.total_facturacion||0)+Number(m.total_abonos||0))})]}),e.jsxs(ie,{$border:"rgba(14,165,233,0.25)",children:[e.jsxs(le,{$color:"#38bdf8",children:[e.jsx(ct,{})," Otras Entradas"]}),e.jsx(de,{$color:"#38bdf8",children:o(m.total_otras_entradas)})]}),e.jsxs(ie,{$border:"rgba(239,68,68,0.25)",children:[e.jsxs(le,{$color:"#f87171",children:[e.jsx(xt,{})," Gastos / Egresos"]}),e.jsx(de,{$color:"#f87171",children:o(m.total_gastos)})]}),e.jsxs(ie,{$border:"rgba(148,163,184,0.25)",children:[e.jsxs(le,{$color:"#94a3b8",children:[e.jsx(ot,{})," Cancelaciones (Auditoría)"]}),e.jsx(de,{$color:"#94a3b8",children:o(m.total_cancelaciones)})]}),e.jsxs(ie,{$bg:"linear-gradient(135deg, rgba(16,185,129,0.2) 0%, rgba(5,150,105,0.12) 100%)",$border:"rgba(16,185,129,0.45)",children:[e.jsx(le,{$color:"#6ee7b7",children:"Total Recaudado"}),e.jsx(de,{$color:"#4ade80",children:o(m.total_ingresos)})]}),e.jsxs(ie,{$bg:"linear-gradient(135deg, rgba(59,130,246,0.25) 0%, rgba(37,99,235,0.12) 100%)",$border:"rgba(59,130,246,0.5)",children:[e.jsx(le,{$color:"#93c5fd",children:"Neto Esperado en Caja"}),e.jsx(de,{$color:"#fbbf24",children:o(m.total_neto_esperado)})]})]}),he.length>0&&e.jsx("div",{style:{display:"flex",gap:"0.75rem",flexWrap:"wrap",marginBottom:"1.5rem"},children:he.map(r=>e.jsxs("div",{style:{background:"rgba(15, 23, 42, 0.6)",border:"1px solid rgba(255,255,255,0.08)",borderRadius:"12px",padding:"0.6rem 1rem",fontSize:"0.82rem"},children:[e.jsxs("span",{style:{color:"#94a3b8",fontWeight:700,textTransform:"uppercase"},children:[r.label,": "]}),e.jsx("strong",{style:{color:"#f8fafc"},children:o(r.neto)}),r.gastos>0&&e.jsxs("span",{style:{color:"#f87171",marginLeft:6},children:["(Gastos: -",o(r.gastos),")"]})]},r.metodo))}),e.jsx("h3",{style:{margin:"0 0 0.75rem",fontSize:"1rem",color:"#e2e8f0"},children:"Desglose Exacto por Cajero / Usuario"}),e.jsx(Ie,{children:e.jsxs(Te,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Cajero"}),e.jsx("th",{style:{textAlign:"right"},children:"Facturación"}),e.jsx("th",{style:{textAlign:"right"},children:"Otras Entradas"}),e.jsx("th",{style:{textAlign:"right"},children:"Total Ingresos"}),e.jsx("th",{style:{textAlign:"right"},children:"Gastos"}),e.jsx("th",{style:{textAlign:"right"},children:"Subtotal Neto"}),e.jsx("th",{style:{textAlign:"right"},children:"%"})]})}),e.jsx("tbody",{children:Z.length===0?e.jsx("tr",{children:e.jsx("td",{colSpan:"7",style:{textAlign:"center",color:"#64748b",padding:"1.5rem"},children:"Sin movimientos en este periodo"})}):Z.map((r,h)=>{const t=Number(r.total_ingresos??r.total)||0,i=m.total_ingresos>0?(t/m.total_ingresos*100).toFixed(1):"0.0";return e.jsxs("tr",{children:[e.jsxs("td",{children:[e.jsx("div",{style:{fontWeight:700,color:"#f8fafc"},children:r.username}),r.full_name&&r.full_name!==r.username&&e.jsx("small",{style:{color:"#64748b"},children:r.full_name})]}),e.jsx("td",{style:{textAlign:"right"},children:o(Number(r.facturacion||0)+Number(r.abonos||0))}),e.jsx("td",{style:{textAlign:"right",color:"#38bdf8",fontWeight:r.otras_entradas>0?700:400},children:o(r.otras_entradas)}),e.jsx("td",{style:{textAlign:"right",color:"#4ade80",fontWeight:700},children:o(t)}),e.jsx("td",{style:{textAlign:"right",color:"#f87171"},children:o(r.gastos)}),e.jsx("td",{style:{textAlign:"right",color:"#fbbf24",fontWeight:800},children:o(r.subtotal_neto)}),e.jsxs("td",{style:{textAlign:"right"},children:[i,"%"]})]},`${r.user_id||"na"}-${r.username}-${h}`)})}),Z.length>0&&e.jsx("tfoot",{children:e.jsxs("tr",{children:[e.jsx("td",{children:"TOTALES (CUADRE)"}),e.jsx("td",{style:{textAlign:"right"},children:o(C.facturacion+C.abonos)}),e.jsx("td",{style:{textAlign:"right"},children:o(C.otras_entradas)}),e.jsx("td",{style:{textAlign:"right",color:"#4ade80"},children:o(C.total_ingresos)}),e.jsx("td",{style:{textAlign:"right",color:"#f87171"},children:o(C.gastos)}),e.jsx("td",{style:{textAlign:"right",color:"#fbbf24"},children:o(C.subtotal_neto)}),e.jsx("td",{style:{textAlign:"right"},children:"100%"})]})})]})})]}),T==="movimientos"&&e.jsxs(e.Fragment,{children:[e.jsxs("div",{style:{display:"flex",gap:"0.65rem",flexWrap:"wrap",marginBottom:"1rem"},children:[e.jsxs("div",{style:{position:"relative",flex:"1 1 220px"},children:[e.jsx(ye,{style:{position:"absolute",left:12,top:11,color:"#64748b"}}),e.jsx(zt,{style:{width:"100%",paddingLeft:"2.1rem"},placeholder:"Buscar por concepto, cliente, cajero o referencia...",value:V,onChange:r=>te(r.target.value)})]}),e.jsxs(De,{value:R,onChange:r=>ae(r.target.value),children:[e.jsx("option",{value:"ALL",children:"Todos los tipos"}),e.jsx("option",{value:"FACTURACION",children:"Facturación"}),e.jsx("option",{value:"ABONO",children:"Abono"}),e.jsx("option",{value:"OTRA_ENTRADA",children:"Otra Entrada"}),e.jsx("option",{value:"GASTO",children:"Gasto"}),e.jsx("option",{value:"DEVOLUCION",children:"Devolución"}),e.jsx("option",{value:"CANCELACION",children:"Cancelación"})]}),e.jsxs(De,{value:p,onChange:r=>U(r.target.value),children:[e.jsx("option",{value:"ALL",children:"Todos los cajeros"}),Z.map((r,h)=>e.jsx("option",{value:r.username,children:r.username},h))]}),e.jsxs(De,{value:y,onChange:r=>oe(r.target.value),children:[e.jsx("option",{value:"ALL",children:"Todos los métodos"}),e.jsx("option",{value:"efectivo",children:"Efectivo"}),e.jsx("option",{value:"transferencia",children:"Transferencia"}),e.jsx("option",{value:"tarjeta",children:"Tarjeta"}),e.jsx("option",{value:"dolares",children:"Dólares"})]})]}),e.jsx(Ie,{style:{maxHeight:"480px",overflowY:"auto"},children:e.jsxs(Te,{style:{minWidth:"1020px"},children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Hora (NI)"}),e.jsx("th",{children:"Tipo"}),e.jsx("th",{children:"Categoría"}),e.jsx("th",{children:"Ref. / Factura"}),e.jsx("th",{children:"Cliente / Beneficiario"}),e.jsx("th",{children:"Descripción"}),e.jsx("th",{children:"Cajero"}),e.jsx("th",{children:"Método"}),e.jsx("th",{style:{textAlign:"right"},children:"Entrada"}),e.jsx("th",{style:{textAlign:"right"},children:"Salida"}),e.jsx("th",{children:"Estado"})]})}),e.jsx("tbody",{children:E.length===0?e.jsx("tr",{children:e.jsx("td",{colSpan:"11",style:{textAlign:"center",color:"#64748b",padding:"1.5rem"},children:"No hay movimientos que coincidan con el filtro."})}):E.map(r=>{const h=Ae[r.movement_type]||Ae.FACTURACION,t=r.movement_type==="GASTO"||r.movement_type==="DEVOLUCION",i=r.movement_type==="CANCELACION";return e.jsxs("tr",{style:{opacity:i?.6:1},children:[e.jsx("td",{style:{fontFamily:"monospace",whiteSpace:"nowrap"},children:new Date(r.created_at).toLocaleTimeString("es-NI",{timeZone:"America/Managua",hour12:!0,hour:"2-digit",minute:"2-digit"})}),e.jsx("td",{children:e.jsx(be,{$bg:h.bg,$color:h.color,$border:h.border,children:h.label})}),e.jsx("td",{style:{fontSize:"0.8rem",color:"#94a3b8"},children:r.category||"Otros"}),e.jsx("td",{style:{fontFamily:"monospace",fontSize:"0.8rem"},children:r.reference_id||"—"}),e.jsx("td",{children:r.client_name}),e.jsxs("td",{children:[e.jsx("div",{style:{textDecoration:i?"line-through":"none"},children:r.description}),i&&r.cancellation_reason&&e.jsxs("small",{style:{color:"#f87171"},children:["Motivo: ",r.cancellation_reason]})]}),e.jsx("td",{style:{fontWeight:600,color:"#e2e8f0"},children:r.username}),e.jsx("td",{style:{textTransform:"capitalize"},children:r.payment_method}),e.jsx("td",{style:{textAlign:"right",fontWeight:700,color:"#4ade80"},children:!t&&!i?o(r.amount):"—"}),e.jsx("td",{style:{textAlign:"right",fontWeight:700,color:"#f87171"},children:t&&!i?o(r.amount):"—"}),e.jsx("td",{children:e.jsx(be,{$bg:i?"rgba(239,68,68,0.15)":"rgba(16,185,129,0.12)",$color:i?"#f87171":"#34d399",$border:"transparent",children:i?"Anulado":"OK"})})]},r.id)})}),E.length>0&&e.jsx("tfoot",{children:e.jsxs("tr",{children:[e.jsxs("td",{colSpan:"8",children:["SUBTOTALES FILTRADOS (",E.length," registros) — Neto: ",o(W.entrada-W.salida)]}),e.jsx("td",{style:{textAlign:"right",color:"#4ade80"},children:o(W.entrada)}),e.jsx("td",{style:{textAlign:"right",color:"#f87171"},children:o(W.salida)}),e.jsx("td",{style:{fontSize:"0.75rem",color:"#94a3b8"},children:W.cancelado>0?`Anul: ${o(W.cancelado)}`:""})]})})]})})]}),T==="historial"&&e.jsxs(e.Fragment,{children:[L?e.jsx("div",{style:{textAlign:"center",padding:"2rem",color:"#94a3b8"},children:"Cargando historial de cierres..."}):e.jsx(Ie,{children:e.jsxs(Te,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"ID"}),e.jsx("th",{children:"Fecha"}),e.jsx("th",{children:"Cerrado Por"}),e.jsx("th",{style:{textAlign:"right"},children:"Facturación"}),e.jsx("th",{style:{textAlign:"right"},children:"Otras Entradas"}),e.jsx("th",{style:{textAlign:"right"},children:"Gastos"}),e.jsx("th",{style:{textAlign:"right"},children:"Neto Esperado"}),e.jsx("th",{children:"Notas"}),e.jsx("th",{children:"Acción"})]})}),e.jsx("tbody",{children:g.length===0?e.jsx("tr",{children:e.jsx("td",{colSpan:"9",style:{textAlign:"center",color:"#64748b",padding:"1.5rem"},children:"Aún no hay cierres diarios guardados."})}):g.map(r=>e.jsxs("tr",{children:[e.jsxs("td",{style:{fontFamily:"monospace"},children:["#",r.id]}),e.jsx("td",{style:{fontWeight:700,color:"#f8fafc"},children:String(r.closing_date).split("T")[0]}),e.jsxs("td",{children:["@",r.closed_by_username||"Sistema"]}),e.jsx("td",{style:{textAlign:"right"},children:o(r.total_billing)}),e.jsx("td",{style:{textAlign:"right",color:"#38bdf8"},children:o(r.total_other_income)}),e.jsx("td",{style:{textAlign:"right",color:"#f87171"},children:o(r.total_expenses)}),e.jsx("td",{style:{textAlign:"right",color:"#fbbf24",fontWeight:800},children:o(r.net_expected)}),e.jsx("td",{style:{maxWidth:200,fontSize:"0.8rem"},children:r.notes||"—"}),e.jsx("td",{children:e.jsx(pe,{$bg:"rgba(59,130,246,0.15)",$border:"rgba(59,130,246,0.3)",$color:"#60a5fa",style:{padding:"0.3rem 0.65rem",fontSize:"0.78rem"},onClick:()=>ve(r),children:"Ver Detalle"})})]},r.id))})]})}),j&&e.jsxs("div",{style:{marginTop:"1rem",padding:"1rem",borderRadius:"12px",background:"rgba(15,23,42,0.75)",border:"1px solid rgba(59,130,246,0.35)"},children:[e.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:"0.75rem"},children:[e.jsxs("strong",{style:{color:"#60a5fa"},children:["Detalle Cierre #",j.id," — ",String(j.closing_date).split("T")[0]]}),e.jsx("button",{onClick:()=>ve(null),style:{background:"none",border:"none",color:"#94a3b8",cursor:"pointer"},children:e.jsx(je,{})})]}),e.jsxs("div",{style:{display:"flex",gap:"1rem",flexWrap:"wrap",fontSize:"0.85rem",marginBottom:"0.75rem"},children:[e.jsxs("span",{children:["Saldo Inicial: ",e.jsx("b",{children:o(j.opening_balance)})]}),e.jsxs("span",{children:["Ingresos Totales: ",e.jsx("b",{style:{color:"#4ade80"},children:o(j.total_income)})]}),e.jsxs("span",{children:["Gastos: ",e.jsx("b",{style:{color:"#f87171"},children:o(j.total_expenses)})]}),e.jsxs("span",{children:["Cancelaciones: ",e.jsx("b",{children:o(j.total_cancellations)})]}),e.jsxs("span",{children:["Neto Esperado: ",e.jsx("b",{style:{color:"#fbbf24"},children:o(j.net_expected)})]})]}),Array.isArray(j.cashiers_breakdown_json)&&j.cashiers_breakdown_json.length>0&&e.jsxs("div",{style:{fontSize:"0.82rem",color:"#cbd5e1"},children:[e.jsx("strong",{children:"Cajeros incluidos:"})," ",j.cashiers_breakdown_json.map(r=>`${r.username} (${o(r.total_ingresos??r.total)})`).join(" • ")]})]})]}),w&&tt.createPortal(e.jsx("div",{style:{position:"fixed",inset:0,background:"rgba(15,23,42,0.82)",backdropFilter:"blur(6px)",zIndex:1200,display:"flex",alignItems:"center",justifyContent:"center",padding:"1rem"},children:e.jsxs("div",{style:{background:"#1e293b",border:"1px solid rgba(255,255,255,0.12)",borderRadius:"18px",padding:"1.5rem",width:"100%",maxWidth:"460px",color:"#f8fafc"},children:[e.jsxs("h3",{style:{marginTop:0},children:["Confirmar Cierre Diario (",u,")"]}),e.jsxs("p",{style:{fontSize:"0.92rem",color:"#cbd5e1"},children:["Se guardará un registro histórico e inmutable con ",e.jsx("b",{children:o(m.total_ingresos)})," en ingresos,",e.jsxs("b",{children:[" ",o(m.total_gastos)]})," en gastos y ",e.jsx("b",{children:o(m.total_neto_esperado)})," de neto esperado."]}),e.jsx("textarea",{rows:3,placeholder:"Notas u observaciones del cierre (opcional)...",value:f,onChange:r=>l(r.target.value),style:{width:"100%",background:"rgba(15,23,42,0.7)",color:"#f8fafc",border:"1px solid rgba(255,255,255,0.12)",borderRadius:"10px",padding:"0.65rem",marginBottom:"1rem"}}),e.jsxs("div",{style:{display:"flex",justifyContent:"flex-end",gap:"0.6rem"},children:[e.jsx(pe,{$bg:"rgba(148,163,184,0.15)",$color:"#cbd5e1",onClick:()=>k(!1),children:"Cancelar"}),e.jsx(pe,{$bg:"linear-gradient(135deg, #10b981 0%, #059669 100%)",disabled:x,onClick:Ce,children:x?"Guardando...":"Confirmar y Guardar"})]})]})}),document.body)]})},Bt=Ze.memo(Mt),Ut=d.div`
  background: rgba(30, 41, 59, 0.55);
  backdrop-filter: blur(12px);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 20px;
  padding: clamp(1rem, 2.5vw, 1.5rem);
  margin-bottom: 2rem;
`,Wt=d.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(170px, 1fr));
  gap: 0.75rem;
  margin-bottom: 1rem;
`,Pt=d.input`
  background: rgba(15, 23, 42, 0.7);
  border: 1px solid rgba(255, 255, 255, 0.12);
  color: #f8fafc;
  padding: 0.55rem 0.85rem;
  border-radius: 10px;
  font-size: 0.85rem;
  outline: none;
  &:focus { border-color: #3b82f6; }
`,Ke=d.select`
  background: rgba(15, 23, 42, 0.7);
  border: 1px solid rgba(255, 255, 255, 0.12);
  color: #f8fafc;
  padding: 0.55rem 0.85rem;
  border-radius: 10px;
  font-size: 0.85rem;
  outline: none;
  option { background: #1e293b; }
`,Gt=d.div`
  width: 100%;
  overflow-x: auto;
  border-radius: 12px;
  border: 1px solid rgba(255, 255, 255, 0.06);
  max-height: 440px;
  overflow-y: auto;
`,Vt=d.table`
  width: 100%;
  border-collapse: collapse;
  min-width: 760px;
  th, td {
    padding: 0.7rem 0.85rem;
    text-align: left;
    border-bottom: 1px solid rgba(255, 255, 255, 0.05);
    font-size: 0.83rem;
    color: #cbd5e1;
    vertical-align: top;
  }
  th {
    position: sticky;
    top: 0;
    background: rgba(15, 23, 42, 0.95);
    color: #94a3b8;
    font-size: 0.72rem;
    text-transform: uppercase;
    letter-spacing: 0.05em;
  }
  tbody tr:hover td { background: rgba(255, 255, 255, 0.03); }
`,Ht=d.span`
  display: inline-block;
  padding: 0.2rem 0.55rem;
  border-radius: 8px;
  font-size: 0.72rem;
  font-weight: 700;
  background: ${a=>a.$bg||"rgba(59,130,246,0.15)"};
  color: ${a=>a.$color||"#60a5fa"};
  border: 1px solid ${a=>a.$border||"rgba(59,130,246,0.3)"};
`,Zt={CREAR_PAGO:{bg:"rgba(16,185,129,0.15)",color:"#34d399",border:"rgba(16,185,129,0.3)"},CREAR_MOVIMIENTO:{bg:"rgba(14,165,233,0.15)",color:"#38bdf8",border:"rgba(14,165,233,0.3)"},ANULAR_FACTURA:{bg:"rgba(239,68,68,0.15)",color:"#f87171",border:"rgba(239,68,68,0.3)"},ABRIR_CAJA:{bg:"rgba(59,130,246,0.15)",color:"#60a5fa",border:"rgba(59,130,246,0.3)"},CERRAR_CAJA:{bg:"rgba(245,158,11,0.15)",color:"#fbbf24",border:"rgba(245,158,11,0.3)"},GUARDAR_CIERRE_DIARIO:{bg:"rgba(139,92,246,0.15)",color:"#c4b5fd",border:"rgba(139,92,246,0.3)"},PAGO_PROVEEDOR:{bg:"rgba(244,63,94,0.15)",color:"#fb7185",border:"rgba(244,63,94,0.3)"}},Jt=({startDate:a,endDate:u,usersList:G=[]})=>{const[S,X]=n.useState([]),[T,B]=n.useState(!1),[V,te]=n.useState(""),[R,ae]=n.useState("ALL"),[p,U]=n.useState(""),[y,oe]=n.useState(null),x=n.useCallback(async()=>{B(!0);try{const l=localStorage.getItem("token"),w="/api/reports",k=new URLSearchParams({...a?{startDate:a}:{},...u?{endDate:u}:{},...V?{userId:V}:{},...R&&R!=="ALL"?{action:R}:{},limit:"100"}),$=await fetch(`${w}/audit-logs?${k.toString()}`,{headers:l?{Authorization:`Bearer ${l}`}:{}});if($.ok){const Y=await $.json();X(Array.isArray(Y.data)?Y.data:[])}}catch(l){console.error("Error cargando bitácora:",l)}finally{B(!1)}},[a,u,V,R]);n.useEffect(()=>{x()},[x]);const F=n.useMemo(()=>{const l=p.trim().toLowerCase();return l?S.filter(w=>String(w.username||"").toLowerCase().includes(l)||String(w.description||"").toLowerCase().includes(l)||String(w.action||"").toLowerCase().includes(l)||String(w.entity_id||"").toLowerCase().includes(l)):S},[S,p]),f=l=>l?new Date(l).toLocaleString("es-NI",{timeZone:"America/Managua",day:"2-digit",month:"2-digit",year:"numeric",hour:"2-digit",minute:"2-digit",hour12:!0}):"—";return e.jsxs(Ut,{children:[e.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:"0.75rem",marginBottom:"1rem"},children:[e.jsxs("h2",{style:{margin:0,fontSize:"1.2rem",color:"#f8fafc",display:"flex",alignItems:"center",gap:"0.5rem"},children:[e.jsx(We,{color:"#a78bfa"})," Bitácora de Auditoría por Usuario"]}),e.jsxs("button",{onClick:x,disabled:T,style:{display:"inline-flex",alignItems:"center",gap:"0.4rem",padding:"0.45rem 0.9rem",borderRadius:"10px",cursor:"pointer",background:"rgba(139,92,246,0.15)",color:"#c4b5fd",border:"1px solid rgba(139,92,246,0.35)",fontWeight:600,fontSize:"0.82rem"},children:[e.jsx(st,{})," ",T?"Cargando...":"Actualizar"]})]}),e.jsxs(Wt,{children:[e.jsxs("div",{style:{position:"relative"},children:[e.jsx(ye,{style:{position:"absolute",left:11,top:11,color:"#64748b"}}),e.jsx(Pt,{style:{width:"100%",paddingLeft:"2rem"},placeholder:"Buscar usuario, descripción, ID...",value:p,onChange:l=>U(l.target.value)})]}),e.jsxs(Ke,{value:V,onChange:l=>te(l.target.value),children:[e.jsx("option",{value:"",children:"Todos los usuarios"}),G.map(l=>e.jsxs("option",{value:l.id,children:[l.full_name||l.username," (@",l.username,")"]},l.id))]}),e.jsxs(Ke,{value:R,onChange:l=>ae(l.target.value),children:[e.jsx("option",{value:"ALL",children:"Todas las acciones"}),e.jsx("option",{value:"CREAR_PAGO",children:"Crear Pago"}),e.jsx("option",{value:"CREAR_MOVIMIENTO",children:"Crear Movimiento"}),e.jsx("option",{value:"ANULAR_FACTURA",children:"Anular Factura"}),e.jsx("option",{value:"ABRIR_CAJA",children:"Abrir Caja"}),e.jsx("option",{value:"CERRAR_CAJA",children:"Cerrar Caja"}),e.jsx("option",{value:"GUARDAR_CIERRE_DIARIO",children:"Guardar Cierre Diario"}),e.jsx("option",{value:"PAGO_PROVEEDOR",children:"Pago a Proveedor"})]})]}),e.jsx(Gt,{children:e.jsxs(Vt,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Fecha / Hora (NI)"}),e.jsx("th",{children:"Usuario"}),e.jsx("th",{children:"Acción"}),e.jsx("th",{children:"Entidad"}),e.jsx("th",{children:"Descripción"}),e.jsx("th",{children:"Detalle"})]})}),e.jsx("tbody",{children:T&&F.length===0?e.jsx("tr",{children:e.jsx("td",{colSpan:"6",style:{textAlign:"center",padding:"1.5rem",color:"#94a3b8"},children:"Cargando registros..."})}):F.length===0?e.jsx("tr",{children:e.jsx("td",{colSpan:"6",style:{textAlign:"center",padding:"1.5rem",color:"#64748b"},children:"Sin eventos de auditoría en este rango."})}):F.map(l=>{const w=Zt[l.action]||{},k=y===l.id,$=l.old_values||l.new_values;return e.jsxs(Ze.Fragment,{children:[e.jsxs("tr",{children:[e.jsx("td",{style:{fontFamily:"monospace",whiteSpace:"nowrap",color:"#94a3b8"},children:f(l.created_at)}),e.jsxs("td",{style:{fontWeight:700,color:"#f8fafc"},children:["@",l.username]}),e.jsx("td",{children:e.jsx(Ht,{$bg:w.bg,$color:w.color,$border:w.border,children:l.action})}),e.jsxs("td",{style:{fontFamily:"monospace",fontSize:"0.78rem"},children:[l.entity_type,l.entity_id?` #${l.entity_id}`:""]}),e.jsx("td",{children:l.description||"—"}),e.jsx("td",{children:$?e.jsx("button",{onClick:()=>oe(k?null:l.id),style:{background:"rgba(59,130,246,0.12)",color:"#60a5fa",border:"1px solid rgba(59,130,246,0.3)",borderRadius:"6px",padding:"0.2rem 0.5rem",fontSize:"0.74rem",cursor:"pointer"},children:k?"Ocultar":"Valores"}):"—"})]}),k&&$&&e.jsx("tr",{children:e.jsxs("td",{colSpan:"6",style:{background:"rgba(15,23,42,0.85)",fontFamily:"monospace",fontSize:"0.76rem"},children:[l.old_values&&e.jsxs("div",{style:{color:"#fca5a5",marginBottom:4},children:["Anterior: ",JSON.stringify(l.old_values)]}),l.new_values&&e.jsxs("div",{style:{color:"#86efac"},children:["Nuevo: ",JSON.stringify(l.new_values)]})]})})]},l.id)})})]})})]})},Yt=Ze.memo(Jt),ue=()=>new Date().toLocaleDateString("sv-SE",{timeZone:"America/Managua"}),qt=He`from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); }`,Xt=He`from { transform: rotate(0deg); } to { transform: rotate(360deg); }`,Kt=d.div`
  padding: clamp(0.75rem, 2.2vw, 2rem);
  padding-bottom: 6rem;
  background: radial-gradient(circle at top right, #1e293b 0%, #0f172a 100%);
  min-height: 100vh;
  font-family: 'Inter', system-ui, sans-serif;
  color: #f8fafc;
  animation: ${qt} 0.35s ease-out;
  overflow-x: hidden;

  @media (min-width: 768px) {
    padding-bottom: 2.5rem;
  }
`,Qt=d.header`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin-bottom: 1.25rem;
  background: rgba(30, 41, 59, 0.7);
  backdrop-filter: blur(16px);
  padding: clamp(0.9rem, 2vw, 1.35rem);
  border-radius: 20px;
  border: 1px solid rgba(255, 255, 255, 0.08);
  box-shadow: 0 10px 30px -10px rgba(0, 0, 0, 0.45);

  @media (min-width: 1100px) {
    flex-direction: row;
    justify-content: space-between;
    align-items: center;
  }
`,er=d.div`
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
`,tr=d.button`
  background: none;
  border: none;
  color: #94a3b8;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  font-size: 0.85rem;
  font-weight: 600;
  padding: 0;
  margin-bottom: 0.25rem;
  &:hover { color: #f8fafc; }
`,rr=d.h1`
  font-size: clamp(1.3rem, 2.8vw, 1.85rem);
  margin: 0;
  font-weight: 800;
  color: #f8fafc;
  letter-spacing: -0.02em;
  white-space: nowrap;
`,ar=d.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.6rem;
  align-items: center;
`,Qe=d.div`
  display: flex;
  align-items: center;
  gap: 0.45rem;
  background: rgba(15, 23, 42, 0.7);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 12px;
  padding: 0.45rem 0.8rem;
  flex: 1 1 140px;
  @media (min-width: 768px) { flex: 0 1 auto; }
  &:focus-within { border-color: #3b82f6; }
  span { font-size: 0.75rem; color: #94a3b8; font-weight: 600; }
  input {
    background: transparent;
    border: none;
    color: #f8fafc;
    font-family: inherit;
    font-size: 0.84rem;
    font-weight: 600;
    outline: none;
    width: 118px;
    &::-webkit-calendar-picker-indicator { filter: invert(0.85); cursor: pointer; }
  }
`,A=d.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.45rem;
  padding: 0.55rem 0.95rem;
  border-radius: 12px;
  font-weight: 600;
  font-size: 0.84rem;
  cursor: pointer;
  min-height: 40px;
  transition: all 0.2s ease;
  border: 1px solid transparent;

  ${a=>a.$variant==="primary"&&re`
    background: linear-gradient(135deg, #3b82f6 0%, #2563eb 100%);
    color: white;
    box-shadow: 0 4px 12px rgba(59, 130, 246, 0.28);
  `}
  ${a=>a.$variant==="success"&&re`
    background: linear-gradient(135deg, #10b981 0%, #059669 100%);
    color: white;
    box-shadow: 0 4px 12px rgba(16, 185, 129, 0.28);
  `}
  ${a=>a.$variant==="outline"&&re`
    background: rgba(59, 130, 246, 0.12);
    color: #60a5fa;
    border-color: rgba(59, 130, 246, 0.3);
  `}
  ${a=>a.$variant==="outline-success"&&re`
    background: rgba(16, 185, 129, 0.12);
    color: #34d399;
    border-color: rgba(16, 185, 129, 0.3);
  `}
  ${a=>a.$variant==="outline-warning"&&re`
    background: rgba(245, 158, 11, 0.12);
    color: #fbbf24;
    border-color: rgba(245, 158, 11, 0.3);
  `}
  ${a=>a.$variant==="outline-danger"&&re`
    background: rgba(239, 68, 68, 0.12);
    color: #f87171;
    border-color: rgba(239, 68, 68, 0.3);
  `}
  ${a=>a.$variant==="outline-purple"&&re`
    background: rgba(139, 92, 246, 0.12);
    color: #c4b5fd;
    border-color: rgba(139, 92, 246, 0.3);
  `}
  ${a=>a.$variant==="outline-muted"&&re`
    background: rgba(148, 163, 184, 0.1);
    color: #cbd5e1;
    border-color: rgba(148, 163, 184, 0.25);
  `}

  &:hover:not(:disabled) { transform: translateY(-1px); filter: brightness(1.1); }
  &:disabled { opacity: 0.5; cursor: not-allowed; }
`,or=d.nav`
  display: none;
  @media (min-width: 768px) {
    display: flex;
    gap: 0.5rem;
    flex-wrap: wrap;
    margin-bottom: 1.5rem;
    padding: 0.45rem;
    background: rgba(15, 23, 42, 0.65);
    border: 1px solid rgba(255, 255, 255, 0.07);
    border-radius: 16px;
    position: sticky;
    top: 0.75rem;
    z-index: 40;
    backdrop-filter: blur(14px);
  }
`,sr=d.button`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.65rem 1.1rem;
  border-radius: 12px;
  font-weight: 700;
  font-size: 0.86rem;
  cursor: pointer;
  border: 1px solid ${a=>a.$active?"rgba(59, 130, 246, 0.45)":"transparent"};
  background: ${a=>a.$active?"linear-gradient(135deg, rgba(59,130,246,0.28), rgba(37,99,235,0.18))":"transparent"};
  color: ${a=>a.$active?"#f8fafc":"#94a3b8"};
  transition: all 0.2s ease;
  &:hover { color: #f8fafc; background: rgba(255, 255, 255, 0.05); }
`,nr=d.nav`
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  z-index: 90;
  background: rgba(15, 23, 42, 0.96);
  backdrop-filter: blur(18px);
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  padding: 0.4rem 0.25rem calc(0.4rem + env(safe-area-inset-bottom, 0px));
  box-shadow: 0 -8px 25px rgba(0, 0, 0, 0.45);

  @media (min-width: 768px) {
    display: none;
  }
`,ir=d.button`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.22rem;
  background: none;
  border: none;
  padding: 0.35rem 0.2rem;
  border-radius: 10px;
  cursor: pointer;
  color: ${a=>a.$active?"#60a5fa":"#64748b"};
  font-size: 0.67rem;
  font-weight: ${a=>a.$active?700:600};
  svg { font-size: 1.1rem; }
`,we=d.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: clamp(0.75rem, 1.8vw, 1.25rem);
  margin-bottom: 1.75rem;
`,N=d.div`
  background: rgba(30, 41, 59, 0.55);
  backdrop-filter: blur(12px);
  padding: clamp(1rem, 2vw, 1.35rem);
  border-radius: 18px;
  border: 1px solid rgba(255, 255, 255, 0.07);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 0.5rem;
  transition: border-color 0.2s, transform 0.2s;
  &:hover { border-color: rgba(255, 255, 255, 0.16); }
`,z=d.div`
  font-size: 0.84rem;
  font-weight: 700;
  color: ${a=>a.$color||"#94a3b8"};
  text-transform: uppercase;
  letter-spacing: 0.04em;
  display: flex;
  align-items: center;
  gap: 0.45rem;
`,M=d.div`
  font-size: clamp(1.65rem, 3.2vw, 2.2rem);
  font-weight: 800;
  color: ${a=>a.$color||"#f8fafc"};
  font-variant-numeric: tabular-nums;
`,ce=d.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin-bottom: 1rem;
`,xe=d.h2`
  font-size: clamp(1.05rem, 2vw, 1.3rem);
  color: #f8fafc;
  margin: 0;
  font-weight: 700;
  border-left: 4px solid ${a=>a.$accent||"#3b82f6"};
  padding-left: 0.75rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
`,Le=d.div`
  width: 100%;
  overflow-x: auto;
  border-radius: 12px;
  border: 1px solid rgba(255, 255, 255, 0.06);
`,Oe=d.table`
  width: 100%;
  border-collapse: collapse;
  min-width: 680px;
  th, td {
    padding: 0.85rem 1rem;
    text-align: left;
    color: #e2e8f0;
    font-size: 0.93rem;
    border-bottom: 1px solid rgba(255, 255, 255, 0.06);
    font-variant-numeric: tabular-nums;
  }
  th {
    background: rgba(15, 23, 42, 0.85);
    color: #94a3b8;
    font-size: 0.8rem;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    font-weight: 700;
  }
  tbody tr:hover td { background: rgba(255, 255, 255, 0.03); }
`,lr=d.div`
  background: rgba(15, 23, 42, 0.55);
  border: 1px solid rgba(255, 255, 255, 0.07);
  border-radius: 16px;
  padding: 1.15rem;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: 0.85rem;
  margin-bottom: 1.25rem;
`,me=d.div`
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  label { font-size: 0.73rem; color: #94a3b8; font-weight: 700; text-transform: uppercase; }
  input, select {
    background: rgba(30, 41, 59, 0.85);
    border: 1px solid rgba(255, 255, 255, 0.12);
    color: #f8fafc;
    padding: 0.55rem 0.8rem;
    border-radius: 10px;
    font-size: 0.86rem;
    outline: none;
    &:focus { border-color: #3b82f6; }
    option { background: #1e293b; }
  }
`,et=d(Ct)`
  animation: ${Xt} 0.9s linear infinite;
`,Fe=d.button`
  min-width: 34px;
  height: 34px;
  border-radius: 8px;
  border: 1px solid ${a=>a.$active?"rgba(59,130,246,0.5)":"rgba(255,255,255,0.08)"};
  background: ${a=>a.$active?"rgba(59,130,246,0.25)":"rgba(255,255,255,0.04)"};
  color: ${a=>a.$active?"#60a5fa":"#94a3b8"};
  font-weight: 700;
  font-size: 0.82rem;
  cursor: pointer;
  &:disabled { opacity: 0.35; cursor: not-allowed; }
`,xr=()=>{const a=ht(),[u,G]=n.useState("caja"),[S,X]=n.useState(!0),[T,B]=n.useState(null),[V,te]=n.useState(!1),[R,ae]=n.useState(0),[p,U]=n.useState(ue()),[y,oe]=n.useState(ue()),[x,F]=n.useState({morosos:{count:0,deuda:0},retirados:0,instalaciones_mes:0,clientes_activos:0,suspendidos:0,desconectados_solicitud:0,al_dia:0,total_clientes:0}),[f,l]=n.useState({ingresos:0,egresos:0,devoluciones:0,balance_dia:0,por_usuario:[],sesiones:[],movimientos:[]}),[w,k]=n.useState([]),[$,Y]=n.useState({}),[q,D]=n.useState({byType:[],byStatus:[]}),[g,K]=n.useState([]),[L,H]=n.useState([]),[j,ve]=n.useState({total:0,page:1,limit:25,totalPages:1}),[o,m]=n.useState({totalMonto:0,totalCanceladas:0,montoCancelado:0,totalFacturas:0}),[Z,he]=n.useState(!1),[Q,fe]=n.useState(!1),[v,C]=n.useState({collectorId:"",startDate:ue(),endDate:ue(),invoiceNumber:"",clientSearch:"",limit:"25"}),E=n.useCallback(t=>new Intl.NumberFormat("es-NI",{style:"currency",currency:"NIO"}).format(Number(t)||0),[]),W=n.useCallback(()=>{const t=localStorage.getItem("token");return t?{Authorization:`Bearer ${t}`}:{}},[]),I=n.useCallback(async(t,i)=>{try{const b=await fetch(t,{headers:W()});if(!b.ok)throw new Error(`Error ${b.status} al descargar reporte`);const s=await b.blob(),O=window.URL.createObjectURL(s),_=document.createElement("a");_.href=O,_.download=i,document.body.appendChild(_),_.click(),_.remove(),window.URL.revokeObjectURL(O)}catch(b){B(b.message||"No se pudo descargar el archivo.")}},[W]),Ce=n.useCallback(async()=>{X(!0),B(null);const t="/api/reports",i=W(),b=async(s,O)=>{try{const _=await s;return _.ok?await _.json():O}catch{return O}};try{const[s,O,_,$e,ee]=await Promise.all([b(fetch(`${t}/cable-stats?startDate=${p}&endDate=${y}`,{headers:i}),{}),b(fetch(`${t}/daily-closing?startDate=${p}&endDate=${y}`,{headers:i}),{ingresos:0,egresos:0,devoluciones:0,balance_dia:0,por_usuario:[],sesiones:[],movimientos:[]}),b(fetch(`${t}/collector-performance?startDate=${p}&endDate=${y}`,{headers:i}),[]),b(fetch(`${t}/movements?startDate=${p}&endDate=${y}`,{headers:i}),{}),b(fetch(`${t}/orders?startDate=${p}&endDate=${y}`,{headers:i}),{byType:[],byStatus:[]})]);F(Se=>({...Se,...s})),l(O),k(Array.isArray(_)?_:[]),Y($e||{}),D({byType:Array.isArray(ee?.byType)?ee.byType:[],byStatus:Array.isArray(ee?.byStatus)?ee.byStatus:[]})}catch{B("Error cargando datos de reportes.")}finally{X(!1)}},[R,p,y,W]);n.useEffect(()=>{Ce()},[Ce]),n.useEffect(()=>{fetch("/api/users",{headers:W()}).then(t=>t.ok?t.json():[]).then(t=>K(Array.isArray(t)?t:[])).catch(()=>{})},[W]);const ke=n.useMemo(()=>(q.byStatus||[]).reduce((t,i)=>t+(Number(i.total)||0),0),[q.byStatus]),se=n.useCallback(async(t=null)=>{he(!0),fe(!0);const i="/api/reports",b=t!==null?t:j.page,s=new URLSearchParams({...v.collectorId?{collectorId:v.collectorId}:{},...v.startDate?{startDate:v.startDate}:{},...v.endDate?{endDate:v.endDate}:{},...v.invoiceNumber?{invoiceNumber:v.invoiceNumber}:{},...v.clientSearch?{clientSearch:v.clientSearch}:{},page:String(b),limit:v.limit||"25"});try{const _=await(await fetch(`${i}/invoices-by-collector?${s.toString()}`,{headers:W()})).json();H(Array.isArray(_.data)?_.data:[]),ve(_.pagination||{total:0,page:1,limit:25,totalPages:1}),m(_.summary||{totalMonto:0,totalCanceladas:0,montoCancelado:0,totalFacturas:0})}catch{B("Error consultando facturas por cobrador.")}finally{he(!1)}},[v,j.page,W]),_e=()=>{const t=L.map(s=>({"N° Factura":s.numero_factura,Fecha:new Date(s.fecha).toLocaleString("es-NI",{timeZone:"America/Managua",hour12:!0}),Cliente:s.cliente,Contrato:s.contrato,Cobrador:s.cobrador,Usuario:`@${s.usuario_cobrador}`,"Método Pago":s.metodo_pago,"Monto (NIO)":parseFloat(s.monto||0),Estado:s.estado==="CANCELLED"?"CANCELADO":"EXITOSO","Motivo Cancelación":s.cancellation_reason||""})),i=P.json_to_sheet(t),b=P.book_new();P.book_append_sheet(b,i,"Facturas"),Pe(b,`Facturas_${v.startDate||"todo"}_${v.endDate||""}.xlsx`)},r=()=>{const t=P.book_new(),i=P.json_to_sheet([{"Fecha Inicio":p,"Fecha Fin":y,"Total Clientes":x.total_clientes||0,"Activos Al Día":x.al_dia||0,"Activos En Mora":x.morosos?.count||0,"Deuda Morosos (NIO)":x.morosos?.deuda||0,"Ingresos Caja (NIO)":f.ingresos||0,"Gastos Caja (NIO)":f.egresos||0,"Balance Neto (NIO)":f.balance_dia||0}]);P.book_append_sheet(t,i,"Resumen BI"),Pe(t,`Inteligencia_Negocios_Americable_${p}_al_${y}.xlsx`)},h=[{id:"caja",label:"Caja y Cuadre",short:"Caja",icon:e.jsx(Ge,{})},{id:"cobradores",label:"Cobradores y Facturas",short:"Cobros",icon:e.jsx(vt,{})},{id:"operaciones",label:"Operaciones y Red",short:"Red",icon:e.jsx(Ne,{})},{id:"cartera",label:"Cartera Clientes",short:"Clientes",icon:e.jsx(Ye,{})},{id:"auditoria",label:"Bitácora Auditoría",short:"Auditoría",icon:e.jsx(We,{})}];return e.jsxs(Kt,{children:[e.jsxs(Qt,{children:[e.jsxs(er,{children:[e.jsxs(tr,{onClick:()=>a("/dashboard"),children:[e.jsx(gt,{})," Volver al Panel"]}),e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"0.85rem",flexWrap:"wrap"},children:[e.jsx(rt,{variant:"dark",height:34}),e.jsx("span",{style:{width:1,height:24,background:"rgba(255,255,255,0.14)"}}),e.jsx(rr,{children:"Centro de Reportes"})]})]}),e.jsxs(ar,{children:[e.jsxs(Qe,{children:[e.jsx(ze,{color:"#60a5fa"}),e.jsx("span",{children:"Desde"}),e.jsx("input",{type:"date",value:p,onChange:t=>U(t.target.value)})]}),e.jsxs(Qe,{children:[e.jsx(ze,{color:"#60a5fa"}),e.jsx("span",{children:"Hasta"}),e.jsx("input",{type:"date",value:y,onChange:t=>oe(t.target.value)})]}),e.jsxs(A,{$variant:"outline",onClick:()=>te(!0),children:[e.jsx(Je,{})," Detalle Diario"]}),e.jsxs(A,{$variant:"outline-success",onClick:()=>I("/api/clients/export-routes-xls","Reporte_Rutas_Cobradores.xlsx"),children:[e.jsx(bt,{})," Rutas"]}),e.jsxs(A,{$variant:"success",onClick:r,children:[e.jsx(Ue,{})," BI Excel"]}),e.jsxs(A,{$variant:"primary",onClick:()=>ae(t=>t+1),disabled:S,children:[S?e.jsx(et,{}):e.jsx(st,{})," Actualizar"]})]})]}),T&&e.jsxs("div",{style:{marginBottom:"1rem",padding:"0.75rem 1rem",borderRadius:"12px",background:"rgba(239, 68, 68, 0.15)",border:"1px solid rgba(239, 68, 68, 0.35)",color:"#fca5a5",display:"flex",justifyContent:"space-between",alignItems:"center",fontSize:"0.88rem"},children:[e.jsxs("span",{children:[e.jsx(Be,{style:{marginRight:6}}),T]}),e.jsx("button",{onClick:()=>B(null),style:{background:"none",border:"none",color:"inherit",cursor:"pointer"},children:e.jsx(je,{})})]}),e.jsx(or,{children:h.map(t=>e.jsxs(sr,{$active:u===t.id,onClick:()=>G(t.id),children:[t.icon," ",t.label]},t.id))}),u==="caja"&&e.jsxs(e.Fragment,{children:[e.jsx(Bt,{dailyClosing:f,startDate:p,endDate:y,loading:S,onClosingSaved:t=>l(i=>({...i,cierre_guardado:t}))}),f.sesiones&&f.sesiones.length>0&&e.jsxs(N,{children:[e.jsx(ce,{children:e.jsxs(xe,{$accent:"#f59e0b",children:[e.jsx(We,{color:"#fbbf24"})," Arqueo y Sesiones de Caja (",f.sesiones.length,")"]})}),e.jsx(Le,{children:e.jsxs(Oe,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Turno / Cajero"}),e.jsx("th",{children:"Apertura / Cierre"}),e.jsx("th",{style:{textAlign:"right"},children:"Fondo Inicial"}),e.jsx("th",{style:{textAlign:"right"},children:"Esperado"}),e.jsx("th",{style:{textAlign:"right"},children:"Físico"}),e.jsx("th",{style:{textAlign:"right"},children:"Diferencia"}),e.jsx("th",{children:"Observaciones"})]})}),e.jsx("tbody",{children:f.sesiones.map((t,i)=>{const b=Number(t.difference)||0;return e.jsxs("tr",{children:[e.jsxs("td",{children:[e.jsxs("strong",{style:{color:"#f8fafc"},children:["#",t.id," ",t.session_type||"GLOBAL"]}),e.jsxs("div",{style:{fontSize:"0.78rem",color:"#94a3b8"},children:["@",t.username||"Sistema"]})]}),e.jsxs("td",{style:{fontSize:"0.8rem"},children:[e.jsxs("div",{children:[e.jsx("span",{style:{color:"#34d399"},children:"A:"})," ",new Date(t.start_time).toLocaleString("es-NI",{timeZone:"America/Managua",hour12:!0})]}),e.jsxs("div",{children:[e.jsx("span",{style:{color:"#f87171"},children:"C:"})," ",t.status==="closed"&&t.end_time?new Date(t.end_time).toLocaleString("es-NI",{timeZone:"America/Managua",hour12:!0}):"EN CURSO"]})]}),e.jsx("td",{style:{textAlign:"right"},children:E(t.start_amount)}),e.jsx("td",{style:{textAlign:"right"},children:t.status==="closed"?E(t.end_amount_system):"—"}),e.jsx("td",{style:{textAlign:"right",fontWeight:700,color:"#f8fafc"},children:t.status==="closed"?E(t.end_amount_physical):"—"}),e.jsx("td",{style:{textAlign:"right",fontWeight:700,color:Math.abs(b)<.01?"#34d399":b>0?"#38bdf8":"#f87171"},children:t.status==="closed"?b>0?`+${E(b)}`:E(b):"—"}),e.jsx("td",{style:{fontSize:"0.8rem",color:"#fde047"},children:t.closing_note||"—"})]},t.id||i)})})]})})]})]}),u==="cobradores"&&e.jsxs(e.Fragment,{children:[e.jsxs(N,{style:{marginBottom:"1.75rem"},children:[e.jsxs(ce,{children:[e.jsxs(xe,{$accent:"#10b981",children:[e.jsx(Ve,{color:"#34d399"})," Rendimiento por Cobrador"]}),e.jsxs(A,{$variant:"outline-success",onClick:()=>I(`/api/reports/collector-performance/export?startDate=${p}&endDate=${y}`,`Cierre_Cobradores_${p}.xlsx`),children:[e.jsx(J,{})," Exportar Excel"]})]}),e.jsx(Le,{children:e.jsxs(Oe,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Cobrador"}),e.jsx("th",{style:{textAlign:"right"},children:"Total Cobrado"}),e.jsx("th",{style:{textAlign:"center"},children:"Recibos"}),e.jsx("th",{style:{textAlign:"right"},children:"Promedio"}),e.jsx("th",{style:{textAlign:"right"},children:"Último Cobro"})]})}),e.jsx("tbody",{children:w.length===0?e.jsx("tr",{children:e.jsx("td",{colSpan:"5",style:{textAlign:"center",color:"#64748b",padding:"1.5rem"},children:"No hay datos de cobro en este periodo."})}):w.map((t,i)=>e.jsxs("tr",{children:[e.jsxs("td",{children:[e.jsx("div",{style:{fontWeight:700,color:"#f8fafc"},children:t.full_name||t.username}),e.jsxs("small",{style:{color:"#64748b"},children:["@",t.username]})]}),e.jsx("td",{style:{textAlign:"right",color:"#34d399",fontWeight:700},children:E(t.total_cobrado)}),e.jsx("td",{style:{textAlign:"center"},children:t.total_recibos}),e.jsx("td",{style:{textAlign:"right"},children:E(t.promedio_recibo)}),e.jsx("td",{style:{textAlign:"right",fontSize:"0.8rem"},children:t.ultimo_cobro?new Date(t.ultimo_cobro).toLocaleString("es-NI",{timeZone:"America/Managua",hour12:!0}):"—"})]},t.id||i))})]})})]}),e.jsxs(N,{children:[e.jsxs(ce,{children:[e.jsxs(xe,{$accent:"#8b5cf6",children:[e.jsx(ye,{color:"#a78bfa"})," Consulta de Facturas por Cobrador"]}),Q&&L.length>0&&e.jsxs(A,{$variant:"outline-success",onClick:_e,children:[e.jsx(Ue,{})," Exportar (",j.total,")"]})]}),e.jsxs(lr,{children:[e.jsxs(me,{children:[e.jsx("label",{children:"Cobrador"}),e.jsxs("select",{value:v.collectorId,onChange:t=>C(i=>({...i,collectorId:t.target.value})),children:[e.jsx("option",{value:"",children:"Todos los cobradores"}),g.map(t=>e.jsxs("option",{value:t.id,children:[t.full_name||t.username," (@",t.username,")"]},t.id))]})]}),e.jsxs(me,{children:[e.jsx("label",{children:"Desde"}),e.jsx("input",{type:"date",value:v.startDate,onChange:t=>C(i=>({...i,startDate:t.target.value}))})]}),e.jsxs(me,{children:[e.jsx("label",{children:"Hasta"}),e.jsx("input",{type:"date",value:v.endDate,onChange:t=>C(i=>({...i,endDate:t.target.value}))})]}),e.jsxs(me,{children:[e.jsx("label",{children:"N° Factura"}),e.jsx("input",{type:"text",placeholder:"Ej: 00123",value:v.invoiceNumber,onChange:t=>C(i=>({...i,invoiceNumber:t.target.value})),onKeyDown:t=>t.key==="Enter"&&se(1)})]}),e.jsxs(me,{children:[e.jsx("label",{children:"Cliente / Contrato"}),e.jsx("input",{type:"text",placeholder:"Nombre o contrato",value:v.clientSearch,onChange:t=>C(i=>({...i,clientSearch:t.target.value})),onKeyDown:t=>t.key==="Enter"&&se(1)})]}),e.jsx(me,{style:{justifyContent:"flex-end"},children:e.jsxs("div",{style:{display:"flex",gap:"0.5rem"},children:[e.jsxs(A,{$variant:"primary",style:{flex:1},onClick:()=>se(1),disabled:Z,children:[Z?e.jsx(et,{}):e.jsx(ye,{})," Buscar"]}),e.jsx(A,{$variant:"outline-danger",onClick:()=>{C({collectorId:"",startDate:ue(),endDate:ue(),invoiceNumber:"",clientSearch:"",limit:"25"}),H([]),fe(!1)},children:e.jsx(je,{})})]})})]}),Q&&!Z&&e.jsxs("div",{style:{display:"flex",gap:"0.6rem",flexWrap:"wrap",marginBottom:"1rem",fontSize:"0.82rem"},children:[e.jsxs("span",{style:{padding:"0.4rem 0.75rem",borderRadius:8,background:"rgba(99,102,241,0.12)",color:"#a5b4fc",fontWeight:700},children:[o.totalFacturas," facturas"]}),e.jsxs("span",{style:{padding:"0.4rem 0.75rem",borderRadius:8,background:"rgba(16,185,129,0.12)",color:"#34d399",fontWeight:700},children:["Cobrado: ",E(o.totalMonto)]}),o.totalCanceladas>0&&e.jsxs("span",{style:{padding:"0.4rem 0.75rem",borderRadius:8,background:"rgba(239,68,68,0.12)",color:"#f87171",fontWeight:700},children:[o.totalCanceladas," canceladas (",E(o.montoCancelado),")"]})]}),L.length>0&&e.jsxs(e.Fragment,{children:[e.jsx(Le,{children:e.jsxs(Oe,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"N° Factura"}),e.jsx("th",{children:"Fecha"}),e.jsx("th",{children:"Cliente"}),e.jsx("th",{children:"Cobrador"}),e.jsx("th",{children:"Método"}),e.jsx("th",{style:{textAlign:"right"},children:"Monto"}),e.jsx("th",{children:"Estado"})]})}),e.jsx("tbody",{children:L.map((t,i)=>{const b=t.estado==="CANCELLED";return e.jsxs("tr",{children:[e.jsx("td",{style:{fontFamily:"monospace",color:"#a5b4fc",fontWeight:700},children:t.numero_factura}),e.jsx("td",{style:{fontSize:"0.8rem"},children:new Date(t.fecha).toLocaleString("es-NI",{timeZone:"America/Managua",hour12:!0})}),e.jsxs("td",{children:[e.jsx("strong",{style:{color:"#f8fafc"},children:t.cliente}),e.jsx("div",{style:{fontSize:"0.75rem",color:"#64748b"},children:t.contrato})]}),e.jsx("td",{children:t.cobrador}),e.jsx("td",{style:{textTransform:"capitalize"},children:t.metodo_pago}),e.jsx("td",{style:{textAlign:"right",fontWeight:700,color:b?"#64748b":"#4ade80",textDecoration:b?"line-through":"none"},children:E(t.monto)}),e.jsx("td",{style:{color:b?"#f87171":"#34d399",fontWeight:700},children:b?"Cancelado":"Exitoso"})]},t.id||i)})})]})}),e.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginTop:"1rem",flexWrap:"wrap",gap:"0.5rem"},children:[e.jsxs("span",{style:{fontSize:"0.82rem",color:"#94a3b8"},children:["Página ",j.page," de ",j.totalPages||1]}),e.jsxs("div",{style:{display:"flex",gap:"0.35rem"},children:[e.jsx(Fe,{disabled:j.page<=1||Z,onClick:()=>se(j.page-1),children:"‹"}),e.jsx(Fe,{$active:!0,children:j.page}),e.jsx(Fe,{disabled:j.page>=j.totalPages||Z,onClick:()=>se(j.page+1),children:"›"})]})]})]})]})]}),u==="operaciones"&&e.jsxs(e.Fragment,{children:[e.jsx(ce,{children:e.jsxs(xe,{$accent:"#ec4899",children:[e.jsx(Je,{color:"#f472b6"})," Actividad Operativa"]})}),e.jsxs(we,{children:[e.jsxs(N,{children:[e.jsxs(z,{$color:"#f472b6",children:[e.jsx(pt,{})," Cambios de Nombre"]}),e.jsx(M,{children:$.CHANGE_NAME||0})]}),e.jsxs(N,{children:[e.jsxs(z,{$color:"#c084fc",children:[e.jsx(ut,{})," Traslados"]}),e.jsx(M,{children:$.CHANGE_ADDRESS||0})]}),e.jsxs(N,{children:[e.jsxs(z,{$color:"#f87171",children:[e.jsx(mt,{})," Solicitudes de Baja"]}),e.jsx(M,{children:$.DISCONNECT_REQ||0})]}),e.jsxs(N,{children:[e.jsxs(z,{$color:"#fbbf24",children:[e.jsx(ft,{})," Cortes por Mora"]}),e.jsx(M,{children:$.DISCONNECT_MORA||0})]})]}),e.jsxs(ce,{children:[e.jsxs(xe,{$accent:"#3b82f6",children:[e.jsx(Ne,{color:"#60a5fa"})," Instalaciones y Órdenes de Servicio"]}),e.jsxs(A,{$variant:"outline",onClick:()=>I(`/api/reports/orders/export?startDate=${p}&endDate=${y}`,`Todas_Ordenes_${p}.xlsx`),children:[e.jsx(J,{})," Exportar Todas"]})]}),e.jsxs(we,{children:[e.jsxs(N,{children:[e.jsxs(z,{$color:"#60a5fa",children:[e.jsx(Ne,{})," Total Órdenes"]}),e.jsx(M,{children:ke})]}),[{type:"INSTALLATION",label:"Instalaciones",color:"#34d399",variant:"outline-success"},{type:"RECONNECTION",label:"Reconexiones",color:"#fbbf24",variant:"outline-warning"},{type:"REPAIR",label:"Reparaciones",color:"#c4b5fd",variant:"outline-purple"},{type:"DISCONNECTION",label:"Desconexiones",color:"#f87171",variant:"outline-danger"}].map(t=>{const i=q.byType.find(b=>b.type===t.type);return e.jsxs(N,{children:[e.jsx(z,{$color:t.color,children:t.label}),e.jsx(M,{children:i?i.total:0}),e.jsxs(A,{$variant:t.variant,onClick:()=>I(`/api/reports/orders/export?startDate=${p}&endDate=${y}&type=${t.type}`,`${t.label}_${p}.xlsx`),children:[e.jsx(J,{})," Excel"]})]},t.type)})]}),e.jsx(ce,{children:e.jsxs(xe,{$accent:"#f59e0b",children:[e.jsx(jt,{color:"#fbbf24"})," Notificaciones Web"]})}),e.jsxs(we,{children:[e.jsxs(N,{children:[e.jsxs(z,{$color:"#fbbf24",children:[e.jsx(Be,{})," Averías Pendientes"]}),e.jsx(M,{children:x.averias_pendientes||0}),e.jsxs(A,{$variant:"outline-warning",onClick:()=>I("/api/notifications/averias/export?status=Pendiente","Averias_Pendientes.xlsx"),children:[e.jsx(J,{})," Excel"]})]}),e.jsxs(N,{children:[e.jsxs(z,{$color:"#60a5fa",children:[e.jsx(yt,{})," Contactos Pendientes"]}),e.jsx(M,{children:x.contactos_pendientes||0}),e.jsxs(A,{$variant:"outline",onClick:()=>I("/api/notifications/contactos/export?status=pending","Contactos_Pendientes.xlsx"),children:[e.jsx(J,{})," Excel"]})]}),e.jsxs(N,{children:[e.jsxs(z,{$color:"#34d399",children:[e.jsx(Me,{})," Averías Atendidas"]}),e.jsx(M,{children:x.averias_atendidas||0}),e.jsxs(A,{$variant:"outline-success",onClick:()=>I(`/api/notifications/averias/export?status=attended&startDate=${p}&endDate=${y}`,`Averias_Atendidas_${p}.xlsx`),children:[e.jsx(J,{})," Excel"]})]}),e.jsxs(N,{children:[e.jsxs(z,{$color:"#c4b5fd",children:[e.jsx(Me,{})," Contactos Atendidos"]}),e.jsx(M,{children:x.contactos_atendidos||0}),e.jsxs(A,{$variant:"outline-purple",onClick:()=>I(`/api/notifications/contactos/export?status=attended&startDate=${p}&endDate=${y}`,`Contactos_Atendidos_${p}.xlsx`),children:[e.jsx(J,{})," Excel"]})]})]})]}),u==="cartera"&&e.jsxs(e.Fragment,{children:[e.jsxs(ce,{children:[e.jsxs(xe,{$accent:"#22d3ee",children:[e.jsx(Ye,{color:"#22d3ee"})," Estado de Cartera de Clientes"]}),e.jsxs(A,{$variant:"outline",onClick:()=>I("/api/clients/export-xls?status=all","Total_Clientes.xlsx"),children:[e.jsx(J,{})," Exportar BD Completa (",x.total_clientes||0,")"]})]}),e.jsxs(we,{children:[e.jsxs(N,{style:{borderColor:"rgba(34,211,238,0.3)"},children:[e.jsxs(z,{$color:"#22d3ee",children:[e.jsx(qe,{})," Clientes Activos"]}),e.jsx(M,{$color:"#22d3ee",children:x.clientes_activos||0}),e.jsxs(A,{$variant:"outline",onClick:()=>I("/api/clients/export-xls?status=active","Clientes_Activos.xlsx"),children:[e.jsx(J,{})," Excel"]})]}),e.jsxs(N,{children:[e.jsxs(z,{$color:"#34d399",children:[e.jsx(qe,{})," Activos: Al Día"]}),e.jsx(M,{$color:"#34d399",children:x.al_dia||0}),e.jsxs(A,{$variant:"outline-success",onClick:()=>I("/api/clients/export-xls?status=up_to_date","Clientes_Al_Dia.xlsx"),children:[e.jsx(J,{})," Excel"]})]}),e.jsxs(N,{children:[e.jsxs(z,{$color:"#f87171",children:[e.jsx(Ee,{})," Activos: En Mora"]}),e.jsx(M,{$color:"#f87171",children:x.morosos?.count||0}),e.jsxs("div",{style:{fontSize:"0.8rem",color:"#94a3b8"},children:["Deuda: ",e.jsx("strong",{style:{color:"#f8fafc"},children:E(x.morosos?.deuda||0)})]}),e.jsxs(A,{$variant:"outline-danger",onClick:()=>I("/api/clients/export-xls?status=in_arrears","Clientes_Mora.xlsx"),children:[e.jsx(J,{})," Excel"]})]}),e.jsxs(N,{children:[e.jsxs(z,{$color:"#fbbf24",children:[e.jsx(Ee,{})," Cortados (Mora)"]}),e.jsx(M,{$color:"#fbbf24",children:x.suspendidos||0}),e.jsxs(A,{$variant:"outline-warning",onClick:()=>I("/api/clients/export-xls?status=suspended","Clientes_Suspendidos.xlsx"),children:[e.jsx(J,{})," Excel"]})]}),e.jsxs(N,{children:[e.jsxs(z,{$color:"#c4b5fd",children:[e.jsx(Ee,{})," Cortados (Solicitud)"]}),e.jsx(M,{$color:"#c4b5fd",children:x.desconectados_solicitud||0}),e.jsxs(A,{$variant:"outline-purple",onClick:()=>I("/api/clients/export-xls?status=disconnected_by_request","Clientes_Desconectados_Solicitud.xlsx"),children:[e.jsx(J,{})," Excel"]})]}),e.jsxs(N,{children:[e.jsxs(z,{$color:"#94a3b8",children:[e.jsx(ot,{})," Clientes Retirados"]}),e.jsx(M,{$color:"#94a3b8",children:x.retirados||0}),e.jsxs(A,{$variant:"outline-muted",onClick:()=>I("/api/clients/export-xls?status=retired","Clientes_Retirados.xlsx"),children:[e.jsx(J,{})," Excel"]})]})]})]}),u==="auditoria"&&e.jsx(Yt,{startDate:p,endDate:y,usersList:g}),e.jsx(nr,{children:h.map(t=>e.jsxs(ir,{$active:u===t.id,onClick:()=>G(t.id),children:[t.icon,e.jsx("span",{children:t.short})]},t.id))}),V&&e.jsx(Dt,{onClose:()=>te(!1)})]})};export{xr as default};
