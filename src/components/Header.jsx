import { Paintbrush } from 'lucide-react'

export default function Header() {
  return (
    <header className="w-full bg-white shadow-sm p-4">
      <div className="container mx-auto flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <Paintbrush size={28} className="text-black" />
          <h1 className="text-xl font-bold">Sneaker Painter</h1>
        </div>
        <div className="text-sm font-medium">
          <span className="hidden sm:inline">3D </span>Visualiser
        </div>
      </div>
    </header>
  )
}
