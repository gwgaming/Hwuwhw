import Header from '../components/Header'
import Footer from '../components/Footer'
import HeroSteps from '../components/HeroSteps'
import Features from '../components/Features'
import Stats from '../components/Stats'
import Testimonials from '../components/Testimonials'
import BlogCard from '../components/BlogCard'
import { useEffect, useState } from 'react'
import { db } from '../lib/firebase'
import { collection, query, orderBy, getDocs } from 'firebase/firestore'

export default function Home(){
  const [posts, setPosts] = useState([])
  useEffect(()=>{
    async function load(){
      const q = query(collection(db,'posts'), orderBy('createdAt','desc'))
      const snap = await getDocs(q)
      setPosts(snap.docs.map(d=>({id:d.id, ...d.data()})))
    }
    load()
  },[])

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <HeroSteps />
        <div className="max-w-6xl mx-auto px-6 py-16">
          <Features />
          <Stats />
          <Testimonials />

          <section id="blog" className="mt-12">
            <h2 className="text-3xl font-bold text-center">Our Blog</h2>
            <div className="grid md:grid-cols-2 gap-6 mt-6">
              {posts.map(p=> <BlogCard key={p.id} post={p} />)}
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  )
}