import Link from 'next/link'
export default function BlogCard({post}){
  return (
    <article className="bg-white rounded-lg shadow p-6">
      {post.image && <img src={post.image} className="w-full h-48 object-cover rounded" />}
      <h4 className="font-bold text-xl mt-4">{post.title}</h4>
      <p className="text-sm mt-2">{post.excerpt}</p>
      <a href={'/blog/'+post.id} className="btn-orange mt-4 inline-block">Read More</a>
    </article>
  )
}