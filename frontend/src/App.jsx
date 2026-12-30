import { signInWithPopup } from 'firebase/auth'
import { auth, googleProvider } from '../firebase'
import React from 'react'
import { login } from './features/login' 

function App() {

  
 const handleLogin= async()=>{
    const result = await signInWithPopup(auth,googleProvider)  //signInWithPopup ko 2 fields chahiye auth aur googleProvider
    const token = await result.user.getIdToken()
    const data = await login(token)
    console.log(data)
  }
  return (
    <div>
      <button onClick={handleLogin}>Continue with google.</button>
    </div>
  )
}

export default App