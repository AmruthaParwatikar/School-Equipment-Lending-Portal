import React, { useState } from 'react'
import EquipmentList from '../components/EquipmentList.jsx'
import EquipmentForm from '../components/EquipmentForm.jsx'
import { deleteEquipment } from '../api/equipmentApi.js'

export default function AdminPage(){
  const [selected, setSelected] = useState(null)
  const [refresh, setRefresh] = useState(0)

  const onSaved = ()=> setRefresh(r=>r+1)

  return (
    <div style={{display:'flex',gap:20}}>
      <div style={{flex:1}}>
        <EquipmentList onSelect={setSelected} refreshKey={refresh} />
      </div>
      <div style={{width:420}}>
        <EquipmentForm initial={selected} onSaved={onSaved} />
        {selected && <button className="button" onClick={async ()=>{ if(window.confirm('Delete?')){ await deleteEquipment(selected._id || selected.id); onSaved(); } }}>Delete Selected</button>}
      </div>
    </div>
  )
}
