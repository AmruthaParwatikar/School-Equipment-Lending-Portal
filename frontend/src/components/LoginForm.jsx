import React, { useState, useContext } from 'react'
import { AuthContext } from '../context/AuthContext.jsx'

export default function LoginForm(){
  const { handleLogin } = useContext(AuthContext)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const submit = async (e) => {
    e.preventDefault()
    try{
      await handleLogin({email, password})
      alert('Logged in')
    }catch(err){
      console.error(err)
      alert('Login failed')
    }
  }

  return (
    <form className="form" onSubmit={submit}>
      <h3>Login</h3>
      <input placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
      <input placeholder="Password" type="password" value={password} onChange={e=>setPassword(e.target.value)} />
      <button className="button" type="submit">Login</button>
    </form>
  )
}
