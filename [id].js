import { doc, getDoc } from 'firebase/firestore'
import { db } from '../../lib/firebase'

export default function BlogPost({ post }){
  if(!post) return <div>Loading...</div>
  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-3xl font-bold">{post.title}</h1>
      {post.image && <img src={post.image} className="mt-4 rounded" />}
      <div className="mt-4" dangerouslySetInnerHTML={{__html: post.content}} />
    </div>
  )
}

export async function getServerSideProps(ctx){
  const id = ctx.params.id
  const snap = await getDoc(doc(db,'posts',id))
  if(!snap.exists()) return { notFound: true }
  return { props: { post: JSON.parse(JSON.stringify(snap.data())) } }
}