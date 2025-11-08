import React, { useEffect, useState, useContext } from 'react'
import { getAllLoans, requestLoan, approveLoan, markReturned } from '../api/loanApi.js'
import { AuthContext } from '../context/AuthContext.jsx'

export default function LoanList({selectedEquipment, refreshKey}) {
  const [loans, setLoans] = useState([])
  const [qty, setQty] = useState(1)
  const [dueDate, setDueDate] = useState('')
  const { user } = useContext(AuthContext)

  useEffect(()=>{
    (async()=>{
      try{
        const data = await getAllLoans()
        setLoans(data)
        
      }catch(err){
        console.error(err)
      }
    })()
  },[refreshKey])

  const submit = async (e)=>{
    e.preventDefault()
    if(!selectedEquipment) return alert('Select equipment first')
    try{
      await requestLoan({equipmentId:selectedEquipment._id || selectedEquipment.id, quantity:qty, dueDate})
      alert('Requested')
    }catch(err){
      console.error(err)
      alert('Request failed')
    }
  }

  return (
    <div>
      <h3>Loans</h3>
      {user && user.role === 'student' && (
      <form className="form" onSubmit={submit}>
        <div className="small">Selected: {selectedEquipment ? selectedEquipment.name : 'None'}</div>
        <input type="number" value={qty} min={1} onChange={e=>setQty(parseInt(e.target.value||1))} />
        <input type="date" value={dueDate} onChange={e=>setDueDate(e.target.value)} />
        <button className="button" type="submit">Request Loan</button>
      </form>
      )}
      <div className="list">
        {loans && loans.length ? loans.map(l=>(
          <div className="card" key={l._id || l.id}>
            <div><strong>{l.equipmentId?.name || l.equipmentId}</strong></div>
            <div className="small">Qty: {l.quantity} • Due: {l.dueDate ? new Date(l.dueDate).toLocaleDateString() : 'N/A'}</div>
            <div className="flex">
              <div className="small">Status: {l.status || l.state || 'pending'}</div>
              {user && (user.role === 'admin' || user.role === 'staff') && l.status === 'pending' && (
                <div className="right">
                  <button className="button" onClick={async ()=>{ await approveLoan(l._id || l.id); alert('Approved'); }}>Approve</button>
                </div>
              )}
              {user && (user.role === 'admin' || user.role === 'staff') && l.status === 'issued' && (
                <div className="right">
                  <button className="button" onClick={async ()=>{ await markReturned(l._id || l.id); alert('Marked returned'); }}>Mark Returned</button>
                </div>
              )}
            </div>
          </div>
        )) : <div className="small">No loans</div>}
      </div>
    </div>
  )
}
