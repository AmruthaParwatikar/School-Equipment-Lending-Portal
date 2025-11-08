import React, { useState } from 'react'
import EquipmentList from '../components/EquipmentList.jsx'
import LoanList from '../components/LoanList.jsx'

export default function Dashboard(){
  const [selected, setSelected] = useState(null)
  const [refresh, setRefresh] = useState(0)
  return (
    <div style={{display:'flex',gap:20,alignItems:'flex-start'}}>
      <div style={{flex:1}}>
        <EquipmentList onSelect={setSelected} refreshKey={refresh} />
      </div>
      <div style={{width:360}}>
        <LoanList selectedEquipment={selected} refreshKey={refresh} />
      </div>
    </div>
  )
}
