import { useState } from 'react'
import { auth } from '../../lib/firebase'
import { signInWithEmailAndPassword } from 'firebase/auth'
import { useRouter } from 'next/router'

export default function Login(){
  const [email,setEmail] = useState('')
  const [password,setPassword] = useState('')
  const [err,setErr] = useState('')
  const router = useRouter()

  const submit = async (e)=>{
    e.preventDefault()
    try{
      await signInWithEmailAndPassword(auth,email,password)
      router.push('/admin/dashboard')
    }catch(error){ setErr(error.message) }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <form onSubmit={submit} className="bg-white p-8 rounded shadow w-full max-w-md">
        <h3 className="text-xl font-bold">Admin Login</h3>
        {err && <div className="text-red-500 mt-2">{err}</div>}
        <input className="mt-4 p-2 border w-full" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
        <input className="mt-4 p-2 border w-full" placeholder="Password" value={password} onChange={e=>setPassword(e.target.value)} type="password" />
        <button className="btn-orange mt-4 w-full">Login</button>
      </form>
    </div>
  )
}