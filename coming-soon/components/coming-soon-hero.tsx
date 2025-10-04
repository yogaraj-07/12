"use client"

export function ComingSoonHero() {
  return (
    <div className="relative flex min-h-screen flex-col bg-black px-8 py-8 text-white lg:px-16">
      {/* Logo */}
      <div className="mb-auto">
        <h2 className="text-xl font-light tracking-widest">KÉVYOR</h2>
      </div>

      {/* Main content */}
      <div className="grid flex-1 items-center gap-12 lg:grid-cols-2">
        {/* Left side - Main text */}
        <div className="space-y-8">
          <h1 className="font-sans text-6xl font-light leading-tight tracking-tight md:text-7xl lg:text-8xl">
            KÉVYOR is
            <br />
            coming.
          </h1>

          <p className="max-w-md border border-white px-6 py-4 text-sm leading-relaxed tracking-wide">
            Skin redefined through precision minimalism.
            <br />
            Built to perform. Designed to endure.
          </p>

          {/* Bottom cards */}
          <div className="flex flex-col gap-4 pt-8 sm:flex-row">
            <div className="flex items-center justify-between border border-white px-6 py-4 transition-colors hover:bg-white hover:text-black">
              <span className="mr-8">→</span>
              <span className="text-sm tracking-widest">KÉVYOR</span>
            </div>
            <div className="flex items-center justify-between border border-white px-6 py-4 transition-colors hover:bg-white hover:text-black">
              <span className="mr-8">→</span>
              <span className="text-sm tracking-widest">KÉVYOR</span>
            </div>
          </div>
        </div>

        {/* Right side - Circular text */}
        <div className="relative flex items-center justify-center">
          <div className="relative h-[400px] w-[400px] lg:h-[500px] lg:w-[500px]">
            <svg viewBox="0 0 500 500" className="h-full w-full">
              <defs>
                <path id="circlePath" d="M 250, 250 m -200, 0 a 200,200 0 1,1 400,0 a 200,200 0 1,1 -400,0" />
              </defs>
              <text className="fill-white text-[42px] font-light tracking-[0.3em]">
                <textPath href="#circlePath" startOffset="0%">
                  COMING SOON COMING SOON COMING SOON
                </textPath>
              </text>
            </svg>
          </div>
        </div>
      </div>
    </div>
  )
}
