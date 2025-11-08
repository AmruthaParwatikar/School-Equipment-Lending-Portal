import React, { useEffect, useState } from 'react'
import { getAllEquipment } from '../api/equipmentApi.js'

export default function EquipmentList({onSelect, refreshKey}) {
  const [items, setItems] = useState([])
  const [query, setQuery] = useState({search:'', category:'', available:''})

  useEffect(()=>{
    (async()=>{
      try{
        const data = await getAllEquipment(query)
        setItems(data)
      }catch(err){
        console.error(err)
      }
    })()
  },[refreshKey])

  return (
    <div>
      <h3>Equipment</h3>
      <div className="form">
        <input placeholder="Search" value={query.search} onChange={e=>setQuery({...query, search:e.target.value})} />
      </div>
      <div className="list">
        {items && items.length ? items.map(it=>(
          <div className="card" key={it._id || it.id}>
            <div className="flex">
              <div>
                <strong>{it.name}</strong>
                <div className="small">{it.category} • {it.condition} • Qty: {it.quantity} • Available: {it.available}</div>
              </div>
              <div className="right">
                <button className="button" onClick={()=>onSelect && onSelect(it)}>Select</button>
              </div>
            </div>
          </div>
        )) : <div className="small">No equipment found</div>}
      </div>
    </div>
  )
}
