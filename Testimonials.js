import { useEffect, useState } from 'react'
import { collection, getDocs } from 'firebase/firestore'
import { db } from '../lib/firebase'

export default function Testimonials(){
  const [items,setItems] = useState([])
  useEffect(()=>{
    async function load(){
      const s = await getDocs(collection(db,'testimonials'))
      setItems(s.docs.map(d=>({id:d.id, ...d.data()})))
    }
    load()
  },[])

  return (
    <section className="mt-12">
      <h3 className="text-2xl font-bold text-center">Our Testimonials</h3>
      <div className="grid md:grid-cols-2 gap-6 mt-6">
        {items.map(t=> (
          <div key={t.id} className="card">
            <h4 className="font-bold">{t.name}</h4>
            <p className="text-sm mt-2">{t.message}</p>
          </div>
        ))}
      </div>
    </section>
  )
}