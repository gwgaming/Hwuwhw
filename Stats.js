import { useEffect, useState } from 'react'
import { doc, getDoc } from 'firebase/firestore'
import { db } from '../lib/firebase'

export default function Stats(){
  const [data,setData] = useState({sofaDone:3562, happyClients:1054, activeMember:400, awards:67})
  useEffect(()=>{
    async function load(){
      try{
        const d = await getDoc(doc(db,'settings','main'))
        if(d.exists()) setData(d.data())
      }catch(e){ console.log(e) }
    }
    load()
  },[])

  return (
    <section className="bg-[#123546] text-white py-12 mt-12">
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
        <div><div className="text-4xl font-bold">{data.sofaDone}</div><div>Sofa Done</div></div>
        <div><div className="text-4xl font-bold">{data.happyClients}</div><div>Happy Clients</div></div>
        <div><div className="text-4xl font-bold">{data.activeMember}</div><div>Active Member</div></div>
        <div><div className="text-4xl font-bold">{data.awards}</div><div>Won Award</div></div>
      </div>
    </section>
  )
}