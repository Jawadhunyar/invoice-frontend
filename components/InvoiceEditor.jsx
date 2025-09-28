import { useEffect, useState } from 'react'

export default function InvoiceEditor(){
  const [rows,setRows] = useState([])
  const [clients,setClients] = useState([])
  const [products,setProducts] = useState([])
  const [clientIndex,setClientIndex] = useState('')
  const [totals,setTotals] = useState({qty:0,grand:0})

  useEffect(()=>{
    const cp = JSON.parse(localStorage.getItem('clientPresets')||'[]')
    const pp = JSON.parse(localStorage.getItem('productPresets')||'[]')
    if(cp.length===0) localStorage.setItem('clientPresets', JSON.stringify([{name:'Demo Client',address:'',contact:''}]))
    if(pp.length===0) localStorage.setItem('productPresets', JSON.stringify([{desc:'Demo Product',price:100}]))
    setClients(JSON.parse(localStorage.getItem('clientPresets')))
    setProducts(JSON.parse(localStorage.getItem('productPresets')))
  },[])

  useEffect(()=>{ updateTotals() },[rows])

  function addRow(){
    setRows(r=>[...r,{product:'',qty:0,price:0,total:0}])
  }
  function removeRow(i){ setRows(r=>r.filter((_,idx)=>idx!==i)) }
  function updateRow(i,field,val){
    setRows(r=>r.map((row,idx)=> idx===i ? {...row,[field]:val, total: (field==='qty' || field==='price') ? (parseFloat((field==='qty'?val:row.qty)||0)*parseFloat((field==='price'?val:row.price)||0)).toFixed(2) : row } : row))
  }

  function updateTotals(){
    let q=0,g=0
    rows.forEach(r=>{ q+=parseFloat(r.qty||0); g+=parseFloat(r.total||0) })
    setTotals({qty:q,grand:g.toFixed(2)})
  }

  async function saveToServer(){
    const payload = {
      client: clients[clientIndex] || { name: document.getElementById('clientName').innerText },
      items: rows,
      totals,
      date: new Date().toISOString()
    }
    try{
      const res = await fetch('http://localhost:4000/api/invoices',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload)})
      const data = await res.json()
      alert('Saved: '+(data.repoPath||'server'))
    }catch(err){
      alert('Server save failed. Is backend running?')
    }
  }

  return (
    <div style={{background:'#fff',padding:16,borderRadius:8,boxShadow:'0 6px 20px rgba(0,0,0,0.06)'}}>
      <h2 contentEditable id="companyName">Huge Leather Enterprises</h2>

      <div style={{marginTop:12}}>
        <label>Bill To:</label>
        <select onChange={e=>setClientIndex(e.target.value)}>
          <option value="">-- Select Client --</option>
          {clients.map((c,i)=>(<option key={i} value={i}>{c.name}</option>))}
        </select>
        <div id="clientName" contentEditable style={{border:'1px dashed #eee',padding:8,marginTop:8}}>Client Address / Contact</div>
      </div>

      <table style={{width:'100%',marginTop:16,borderCollapse:'collapse'}}>
        <thead>
          <tr style={{background:'#111827',color:'#fff'}}>
            <th style={{padding:8}}>Product</th>
            <th>Qty</th>
            <th>Unit Price</th>
            <th>Total</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row,i)=> (
            <tr key={i}>
              <td>
                <select onChange={e=>{
                  const idx = e.target.value; if(idx!==''){
                    const p = products[idx]; updateRow(i,'product',p.desc); updateRow(i,'price',p.price); updateRow(i,'qty',1)
                  }
                }}>
                  <option value="">-- Select --</option>
                  {products.map((p,pi)=>(<option key={pi} value={pi}>{p.desc}</option>))}
                </select>
              </td>
              <td contentEditable suppressContentEditableWarning onInput={e=>updateRow(i,'qty',e.currentTarget.innerText)}>{row.qty}</td>
              <td contentEditable suppressContentEditableWarning onInput={e=>updateRow(i,'price',e.currentTarget.innerText)}>{row.price}</td>
              <td>{row.total}</td>
              <td><button onClick={()=>removeRow(i)}>Remove</button></td>
            </tr>
          ))}
        </tbody>
      </table>

      <div style={{marginTop:12,display:'flex',justifyContent:'space-between',alignItems:'center'}}>
        <div>
          <button onClick={addRow}>Add Item</button>
          <button onClick={saveToServer} style={{marginLeft:8}}>Save to Server</button>
        </div>
        <div>
          <div>Total Qty: {totals.qty}</div>
          <div>Grand: ${totals.grand}</div>
        </div>
      </div>
    </div>
  )
}
