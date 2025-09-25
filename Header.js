import Link from 'next/link'
export default function Header(){
  return (
    <header className="bg-gray-600 text-white">
      <div className="max-w-6xl mx-auto flex items-center justify-between p-4">
        <div className="flex items-center gap-3">
          <div className="bg-orange-500 p-2 rounded">🛋️</div>
          <div>
            <div className="font-bold">Raza</div>
            <div className="text-xs">Sofa Repair</div>
          </div>
        </div>
        <nav className="space-x-4 text-sm">
          <Link href="#">Home</Link>
          <Link href="#services">Services</Link>
          <Link href="#gallery">Gallery</Link>
          <Link href="#blog">Blog</Link>
          <Link href="#contact">Contact</Link>
        </nav>
      </div>
    </header>
  )
}