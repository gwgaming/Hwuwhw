import { useEffect, useState } from 'react'
import { auth, db, storage } from '../../lib/firebase'
import { onAuthStateChanged, signOut } from 'firebase/auth'
import { collection, addDoc, getDocs, doc, updateDoc, deleteDoc, query, orderBy, serverTimestamp } from 'firebase/firestore'
import { ref as sref, uploadBytes, getDownloadURL, deleteObject } from 'firebase/storage'
import { useRouter } from 'next/router'

export default function Dashboard(){
  const router = useRouter()
  const [user, setUser] = useState(null)
  const [tab, setTab] = useState('posts')

  useEffect(()=>{
    const unsub = onAuthStateChanged(auth, u=>{
      if(!u) router.push('/admin/login')
      else setUser(u)
    })
    return ()=>unsub()
  },[])

  const [posts, setPosts] = useState([])
  const [title,setTitle]=useState('')
  const [excerpt,setExcerpt]=useState('')
  const [content,setContent]=useState('')
  const [file,setFile]=useState(null)

  useEffect(()=>{ loadPosts(); loadGallery(); loadTestimonials(); loadSettings(); },[])
  async function loadPosts(){
    const q = query(collection(db,'posts'), orderBy('createdAt','desc'))
    const snap = await getDocs(q)
    setPosts(snap.docs.map(d=>({id:d.id, ...d.data()})))
  }

  async function handleAddPost(e){
    e.preventDefault()
    try{
      let imageUrl = ''
      if(file){
        const storageRef = sref(storage, `posts/${Date.now()}_${file.name}`)
        await uploadBytes(storageRef, file)
        imageUrl = await getDownloadURL(storageRef)
      }
      await addDoc(collection(db,'posts'), {
        title, excerpt, content, image: imageUrl, createdAt: serverTimestamp()
      })
      setTitle(''); setExcerpt(''); setContent(''); setFile(null)
      loadPosts()
    }catch(err){ console.log(err) }
  }

  async function handleDeletePost(p){
    try{
      await deleteDoc(doc(db,'posts',p.id))
      loadPosts()
    }catch(e){ console.log(e) }
  }

  const [gallery, setGallery] = useState([])
  const [gfile, setGfile] = useState(null)
  async function loadGallery(){
    const snap = await getDocs(collection(db,'gallery'))
    setGallery(snap.docs.map(d=>({id:d.id, ...d.data()})))
  }
  async function handleAddGallery(e){
    e.preventDefault()
    try{
      if(!gfile) return
      const storageRef = sref(storage, `gallery/${Date.now()}_${gfile.name}`)
      await uploadBytes(storageRef, gfile)
      const url = await getDownloadURL(storageRef)
      await addDoc(collection(db,'gallery'),{image:url, createdAt: serverTimestamp()})
      setGfile(null); loadGallery()
    }catch(e){ console.log(e) }
  }
  async function handleDeleteGallery(item){
    try{
      await deleteDoc(doc(db,'gallery',item.id))
      loadGallery()
    }catch(e){ console.log(e) }
  }

  const [testimonials, setTestimonials] = useState([])
  const [tname,setTname]=useState('')
  const [tmsg,setTmsg]=useState('')
  async function loadTestimonials(){ const snap = await getDocs(collection(db,'testimonials')); setTestimonials(snap.docs.map(d=>({id:d.id, ...d.data()}))) }
  async function addTestimonial(e){ e.preventDefault(); await addDoc(collection(db,'testimonials'),{name:tname,message:tmsg, createdAt: serverTimestamp()}); setTname(''); setTmsg(''); loadTestimonials() }

  const [settings, setSettings] = useState({sofaDone:3562, happyClients:1054, activeMember:400, awards:67})
  async function loadSettings(){
    try{
      const docRef = doc(db,'settings','main')
      const snap = await (await import('firebase/firestore')).getDoc(docRef)
      if(snap.exists()) setSettings(snap.data())
    }catch(e){ console.log(e) }
  }
  async function updateSettings(e){
    e.preventDefault()
    try{
      await updateDoc(doc(db,'settings','main'), settings)
    }catch(err){
      // create if not exists
      await addDoc(collection(db,'settings'), settings)
    }
    alert('Saved')
  }

  const logout = async ()=>{ await signOut(auth); router.push('/admin/login') }

  if(!user) return <div>Loading...</div>

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="max-w-6xl mx-auto p-6">
        <div className="flex justify-between items-center">
          <h2 className="text-xl font-bold">Admin Dashboard</h2>
          <div className="space-x-2">
            <button onClick={()=>setTab('posts')} className="px-3 py-1 bg-white rounded">Posts</button>
            <button onClick={()=>setTab('gallery')} className="px-3 py-1 bg-white rounded">Gallery</button>
            <button onClick={()=>setTab('testimonials')} className="px-3 py-1 bg-white rounded">Testimonials</button>
            <button onClick={()=>setTab('settings')} className="px-3 py-1 bg-white rounded">Settings</button>
            <button onClick={logout} className="px-3 py-1 bg-red-500 text-white rounded">Logout</button>
          </div>
        </div>

        <div className="mt-6">

          {tab==='posts' && (
            <div>
              <h3 className="font-bold">Add Post</h3>
              <form onSubmit={handleAddPost} className="bg-white p-4 rounded mt-2 shadow">
                <input className="border p-2 w-full mt-2" placeholder="Title" value={title} onChange={e=>setTitle(e.target.value)} />
                <input className="border p-2 w-full mt-2" placeholder="Excerpt" value={excerpt} onChange={e=>setExcerpt(e.target.value)} />
                <textarea className="border p-2 w-full mt-2" placeholder="Content" value={content} onChange={e=>setContent(e.target.value)} />
                <input type="file" className="mt-2" onChange={e=>setFile(e.target.files[0])} />
                <button className="btn-orange mt-2">Add Post</button>
              </form>

              <div className="mt-6">
                <h4 className="font-bold">Existing Posts</h4>
                <div className="grid md:grid-cols-2 gap-4 mt-2">
                  {posts.map(p=> (
                    <div key={p.id} className="p-3 bg-white rounded shadow">
                      {p.image && <img src={p.image} className="h-36 w-full object-cover rounded" />}
                      <h4 className="font-bold mt-2">{p.title}</h4>
                      <p className="text-sm">{p.excerpt}</p>
                      <div className="flex gap-2 mt-2">
                        <button onClick={()=>navigator.clipboard.writeText(JSON.stringify(p))} className="px-3 py-1 bg-gray-200 rounded">Copy</button>
                        <button onClick={()=>handleDeletePost(p)} className="px-3 py-1 bg-red-500 text-white rounded">Delete</button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {tab==='gallery' && (
            <div>
              <h3 className="font-bold">Upload Gallery Image</h3>
              <form onSubmit={handleAddGallery} className="bg-white p-4 rounded mt-2 shadow">
                <input type="file" onChange={e=>setGfile(e.target.files[0])} />
                <button className="btn-orange mt-2">Upload</button>
              </form>
              <div className="grid md:grid-cols-4 gap-4 mt-4">
                {gallery.map(g=> (
                  <div key={g.id} className="bg-white p-2 rounded shadow">
                    <img src={g.image} className="h-32 w-full object-cover rounded" />
                    <button onClick={()=>handleDeleteGallery(g)} className="w-full mt-2 bg-red-500 text-white rounded p-2">Delete</button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab==='testimonials' && (
            <div>
              <h3 className="font-bold">Add Testimonial</h3>
              <form onSubmit={addTestimonial} className="bg-white p-4 rounded mt-2 shadow">
                <input className="border p-2 w-full mt-2" placeholder="Name" value={tname} onChange={e=>setTname(e.target.value)} />
                <textarea className="border p-2 w-full mt-2" placeholder="Message" value={tmsg} onChange={e=>setTmsg(e.target.value)} />
                <button className="btn-orange mt-2">Add</button>
              </form>

              <div className="mt-4 grid md:grid-cols-2 gap-3">
                {testimonials.map(t=> (
                  <div key={t.id} className="bg-white p-3 rounded shadow">
                    <h4 className="font-bold">{t.name}</h4>
                    <p className="text-sm">{t.message}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab==='settings' && (
            <div>
              <h3 className="font-bold">Site Settings (Stats)</h3>
              <form onSubmit={updateSettings} className="bg-white p-4 rounded mt-2 shadow">
                <div className="grid md:grid-cols-2 gap-3">
                  <input className="border p-2" value={settings.sofaDone||0} onChange={e=>setSettings({...settings, sofaDone: Number(e.target.value)})} />
                  <input className="border p-2" value={settings.happyClients||0} onChange={e=>setSettings({...settings, happyClients: Number(e.target.value)})} />
                  <input className="border p-2" value={settings.activeMember||0} onChange={e=>setSettings({...settings, activeMember: Number(e.target.value)})} />
                  <input className="border p-2" value={settings.awards||0} onChange={e=>setSettings({...settings, awards: Number(e.target.value)})} />
                </div>
                <button className="btn-orange mt-4">Save Settings</button>
              </form>
            </div>
          )}

        </div>
      </div>
    </div>
  )
}