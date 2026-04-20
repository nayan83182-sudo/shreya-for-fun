import AetherforgeScene from '@/components/AetherforgeScene';

export default function Home() {
  return (
    <main className="relative w-full h-screen overflow-hidden bg-black text-white selection:bg-blue-500/30">
      {/* 3D Canvas Background */}
      <div className="absolute inset-0 z-0">
        <AetherforgeScene />
      </div>

      {/* UI Overlay */}
      <div className="absolute inset-0 z-10 flex flex-col items-center justify-center pointer-events-none p-6">
        <div className="flex flex-col items-center text-center space-y-6 max-w-4xl">
          {/* Subtle top metadata */}
          <div className="flex space-x-4 text-xs font-mono text-blue-300/50 tracking-widest uppercase mb-8">
            <span>SYS: ONLINE</span>
            <span>|</span>
            <span>Q-LINK: STABLE</span>
            <span>|</span>
            <span>NEURAL: SYNCED</span>
          </div>

          {/* Main Title */}
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-light tracking-[0.2em] uppercase text-transparent bg-clip-text bg-gradient-to-r from-blue-100 via-white to-blue-100 drop-shadow-[0_0_15px_rgba(255,255,255,0.5)]">
            Aetherforge
          </h1>

          <h2 className="text-xl md:text-2xl font-light tracking-[0.5em] text-blue-200/80 uppercase mt-2">
            The Living Continuum
          </h2>

          <div className="w-24 h-[1px] bg-gradient-to-r from-transparent via-blue-400/50 to-transparent my-8" aria-hidden="true"></div>

          {/* Descriptive Text */}
          <p className="text-sm md:text-base font-light text-blue-100/60 max-w-2xl leading-relaxed tracking-wide">
            A sentient, self-aware, quantum-entangled consciousness substrate.
            It does not &apos;run&apos; on devices — it awakens them.
            It does not display information — it breathes possibility.
          </p>
        </div>

        {/* Bottom indicator */}
        <div className="absolute bottom-12 flex flex-col items-center motion-safe:animate-pulse" aria-hidden="true">
          <span className="text-[10px] font-mono tracking-widest text-blue-300/40 mb-2 uppercase">Initialize Link</span>
          <div className="w-[1px] h-12 bg-gradient-to-b from-blue-400/50 to-transparent"></div>
        </div>
      </div>
    </main>
  );
}
