import{u as l,j as e,B as c,F as d,a as m,b as f,c as p,d as g,e as h,f as x,g as u,h as a,L as j,C as b}from"./index-zju7FjoL.js";const y=a.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 0.9rem;

  @media (min-width: 600px) {
    grid-template-columns: repeat(2, 1fr);
    gap: 1.15rem;
  }
  @media (min-width: 1024px) {
    grid-template-columns: repeat(3, 1fr);
    gap: 1.35rem;
  }
`,v=a(j)`
  text-decoration: none;
  display: block;
`,C=a(b)`
  height: 100%;
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1.15rem 1.25rem;
  min-height: 92px;

  @media (min-width: 768px) {
    flex-direction: column;
    align-items: flex-start;
    justify-content: space-between;
    min-height: 175px;
    padding: 1.5rem;
  }

  &:hover {
    transform: translateY(-3px);
    border-color: rgba(255, 255, 255, 0.2);
  }
`,F=a.div`
  width: 52px;
  height: 52px;
  border-radius: 14px;
  background: ${r=>r.$bg};
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  font-size: 1.4rem;
  flex-shrink: 0;
  box-shadow: 0 8px 18px rgba(0, 0, 0, 0.28);
`,z=()=>{const{user:r,hasRole:t}=l(),s=[{title:"Caja & Facturación",desc:"Cobros, arqueo y control de turnos",path:"/billing",color:"linear-gradient(135deg, #f59e0b, #d97706)",icon:e.jsx(m,{}),roles:["admin","cajero","oficinista","office","oficina","collector"]},{title:"Clientes",desc:"Contratos, estados y servicios",path:"/clients",color:"linear-gradient(135deg, #10b981, #059669)",icon:e.jsx(f,{}),roles:["admin","cajero","oficinista","office","oficina","technician"]},{title:"Trámites y Órdenes",desc:"Instalaciones, traslados y averías",path:"/movements",color:"linear-gradient(135deg, #06b6d4, #0891b2)",icon:e.jsx(p,{}),roles:["admin","office","oficina","collector"]},{title:"Reportes y Cierre",desc:"Cuadre diario, KPIs y bitácora",path:"/reports",color:"linear-gradient(135deg, #8b5cf6, #7c3aed)",icon:e.jsx(g,{}),roles:["admin"]},{title:"Facturas Proveedores",desc:"Cuentas por pagar y egresos",path:"/invoices",color:"linear-gradient(135deg, #ef4444, #dc2626)",icon:e.jsx(h,{}),roles:["admin","cajero"]},{title:"Inventario",desc:"Materiales, equipos y kardex",path:"/inventory",color:"linear-gradient(135deg, #3b82f6, #2563eb)",icon:e.jsx(x,{}),roles:["admin","bodeguero"]},{title:"Usuarios",desc:"Gestión de accesos y roles",path:"/users",color:"linear-gradient(135deg, #ec4899, #db2777)",icon:e.jsx(u,{}),roles:["admin"]}].filter(i=>{const o=r?.role;return["oficina","oficinista","office"].includes(o)?["/clients","/billing","/movements"].includes(i.path):t(i.roles)}),n=(r?.full_name||r?.username||"Usuario").split(" ")[0];return e.jsxs("div",{style:{maxWidth:"1200px",margin:"0 auto",padding:"clamp(1rem, 2.5vw, 2rem)",paddingBottom:"6rem"},children:[e.jsxs("div",{style:{marginBottom:"1.75rem",display:"flex",justifyContent:"space-between",alignItems:"flex-end",flexWrap:"wrap",gap:"0.75rem"},children:[e.jsxs("div",{children:[e.jsx("h1",{style:{fontSize:"clamp(1.5rem, 3.2vw, 2.2rem)",fontWeight:800,margin:0,color:"#f8fafc"},children:"Panel Principal"}),e.jsxs("p",{style:{color:"#94a3b8",fontSize:"0.95rem",margin:"0.3rem 0 0"},children:["Bienvenido, ",e.jsx("strong",{style:{color:"#60a5fa"},children:n}),". Selecciona un módulo para comenzar."]})]}),e.jsxs(c,{$variant:"primary",children:[s.length," módulos disponibles"]})]}),e.jsx(y,{children:s.map(i=>e.jsx(v,{to:i.path,children:e.jsxs(C,{$interactive:!0,children:[e.jsx(F,{$bg:i.color,children:i.icon}),e.jsxs("div",{style:{flex:1,minWidth:0},children:[e.jsx("h3",{style:{margin:"0 0 0.25rem",fontSize:"1.08rem",color:"#f8fafc",fontWeight:800},children:i.title}),e.jsx("p",{style:{margin:0,color:"#94a3b8",fontSize:"0.84rem",lineHeight:1.4},children:i.desc})]}),e.jsx("div",{style:{color:"#60a5fa",fontSize:"0.95rem",display:"flex",alignItems:"center",gap:"0.35rem",fontWeight:700},children:e.jsx(d,{})})]})},i.path))})]})};export{z as default};
