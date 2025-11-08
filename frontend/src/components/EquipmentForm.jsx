import React, { useState, useEffect } from 'react'
import { addEquipment, updateEquipment } from '../api/equipmentApi.js'

export default function EquipmentForm({initial, onSaved}){
  const [form, setForm] = useState(initial || {name:'', category:'', condition:'Good', quantity:1, available:1})
  useEffect(()=> setForm(initial || form), [initial])

  const submit = async (e) => {
    e && e.preventDefault && e.preventDefault()
    try{
      if(form._id || form.id){
        await updateEquipment(form._id || form.id, form)
        alert('Updated')
      }else{
        await addEquipment(form)
        alert('Added')
      }
      onSaved && onSaved()
    }catch(err){
      console.error(err)
      alert('Save failed')
    }
  }

  return (
    <form className="form" onSubmit={submit}>
      <input placeholder="Name" value={form.name} onChange={e=>setForm({...form, name:e.target.value})} />
      <input placeholder="Category" value={form.category} onChange={e=>setForm({...form, category:e.target.value})} />
      <input placeholder="Condition" value={form.condition} onChange={e=>setForm({...form, condition:e.target.value})} />
      <input type="number" placeholder="Quantity" value={form.quantity} onChange={e=>setForm({...form, quantity:parseInt(e.target.value||0)})} />
      <input type="number" placeholder="Available" value={form.available} onChange={e=>setForm({...form, available:parseInt(e.target.value||0)})} />
      <button className="button" type="submit">Save</button>
    </form>
  )
}
