import React, { useState, useContext } from 'react'
import { AuthContext } from '../context/AuthContext.jsx'

export default function SignupForm(){
  const { handleSignup } = useContext(AuthContext)
  const [form, setForm] = useState({name:'', email:'', password:'', role:'student'})

  const submit = async (e) => {
    e.preventDefault()
    try{
      await handleSignup(form)
      alert('Signup success - please login')
    }catch(err){
      console.error(err)
      alert('Signup failed')
    }
  }

  return (
    <form className="form" onSubmit={submit}>
      <h3>Sign Up</h3>
      <input placeholder="Name" value={form.name} onChange={e=>setForm({...form, name:e.target.value})} />
      <input placeholder="Email" value={form.email} onChange={e=>setForm({...form, email:e.target.value})} />
      <input placeholder="Password" type="password" value={form.password} onChange={e=>setForm({...form, password:e.target.value})} />
      <select value={form.role} onChange={e=>setForm({...form, role:e.target.value})}>
        <option value="student">Student</option>
        <option value="staff">Staff</option>
        <option value="admin">Admin</option>
      </select>
      <button className="button" type="submit">Sign Up</button>
    </form>
  )
}
