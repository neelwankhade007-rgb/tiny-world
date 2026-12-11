
import IslandScene from './components/Island'

function App() {
  return (
    <main className="relative h-screen w-screen overflow-hidden bg-[#b9dce8]">
      {/* 3D World */}
      <div className="absolute inset-0">
        <IslandScene />
      </div>

      {/* Top navigation */}
      <header className="absolute left-0 right-0 top-0 z-10 flex items-center justify-between px-8 py-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-[#304b43]">
            little worlds<span className="text-[#78a66a]">.</span>
          </h1>
          <p className="text-xs tracking-wide text-[#536e68]">
            YOUR OWN LITTLE UNIVERSE
          </p>
        </div>

        <div className="rounded-full border border-white/60 bg-white/60 px-5 py-2 text-sm text-[#304b43] backdrop-blur-md">
          Untitled Island
        </div>
      </header>

      {/* Bottom controls */}
      <div className="absolute bottom-7 left-1/2 z-10 -translate-x-1/2">
        <div className="rounded-2xl border border-white/50 bg-white/75 px-6 py-3 text-sm text-[#405c50] shadow-lg backdrop-blur-xl">
          Drag to rotate <span className="mx-3 text-gray-400">•</span>
          Scroll to zoom
        </div>
      </div>
    </main>
  )
}

export default App
