import React from 'react'
import SignupForm from '../components/SignupForm.jsx'
import LoginForm from '../components/LoginForm.jsx'

export default function HomePage(){
  return (
    <div>
      <h2>Welcome to School Equipment Lending</h2>
      <div style={{display:'flex',gap:20}}>
        <SignupForm />
        <LoginForm />
      </div>
    </div>
  )
}
