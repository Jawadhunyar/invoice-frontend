import { useEffect, useState } from 'react'

export default function Sidebar(){
  const [invoices,setInvoices] = useState([])

  useEffect(()=>{ loadList() },[])

  async function loadList(){
    try{
      const res = await fetch('http://localhost:4000/api/invoices')
      const data = await res.json()
      setInvoices(data)
    }catch(err){ setInvoices([]) }
  }

  return (
    <div style={{background:'#fff',padding:16,borderRadius:8,boxShadow:'0 6px 20px rgba(0,0,0,0.06)'}}>
      <h3>Dashboard</h3>
      <div style={{marginTop:8}}>
        {/* Place for AdSense: insert ad unit here (sidebar) */}
        <div style={{background:'#f3f4f6',padding:12,borderRadius:6}}>Ad slot (sidebar)</div>
      </div>

      <h4 style={{marginTop:16}}>Saved Invoices</h4>
      <div style={{maxHeight:300,overflowY:'auto',marginTop:8}}>
        {invoices.length===0 ? <div style={{color:'#666'}}>No invoices</div> : invoices.map((inv,i)=>(
          <div key={i} style={{padding:8,borderBottom:'1px solid #eee',cursor:'pointer'}}>
            <div style={{fontSize:13}}>{inv.client?.name || 'Client'} — {inv.date}</div>
            <div style={{fontSize:12,color:'#666'}}>Total: {inv.totals?.grand}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
