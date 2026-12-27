import { useState } from 'react'
import { Play, ArrowLeft } from 'lucide-react'
import ModuleHeader from '../components/ModuleHeader'
import { videos, videoCategories } from '../data/videos'

export default function VideosPage() {
  const [category, setCategory] = useState('All')
  const [active, setActive] = useState(null)

  const filtered = videos.filter(
    v => category === 'All' || v.category === category
  )

  /* =====================================================
     ACTIVE VIDEO
     ===================================================== */

  if (active) {
    return (
      <main className="mx-auto max-w-5xl px-5 py-10 lg:px-8">

        <button
          onClick={() => setActive(null)}
          className="inline-flex items-center gap-2 text-sm text-muted hover:text-ink"
        >
          <ArrowLeft size={16} />
          Back to videos
        </button>


        <div className="mt-7 overflow-hidden rounded-2xl border border-line bg-white shadow-soft">

          {/* VIDEO PLAYER */}

          <div className="aspect-video bg-black">

            {active.src ? (
              <video
                key={active.src}
                className="h-full w-full object-contain"
                controls
                autoPlay
                playsInline
              >
                <source
                  src={active.src}
                  type="video/mp4"
                />

                Your browser does not support video playback.
              </video>
            ) : (
              <div
                className={`grid h-full place-items-center ${active.visual}`}
              >
                <div className="text-center">

                  <span className="text-5xl">
                    ◌
                  </span>

                  <p className="mt-4 font-medium">
                    Video unavailable
                  </p>

                </div>
              </div>
            )}

          </div>


          {/* VIDEO INFORMATION */}

          <div className="p-6">

            <p className="text-sm font-medium text-[#668a77]">
              {active.category} · {active.duration}
            </p>

            <h1 className="mt-2 text-2xl font-semibold">
              {active.title}
            </h1>

            <p className="mt-2 text-muted">
              {active.description}
            </p>

          </div>

        </div>

      </main>
    )
  }


  /* =====================================================
     VIDEO LIST
     ===================================================== */

  return (
    <main className="mx-auto max-w-6xl px-5 py-10 lg:px-8">

      <ModuleHeader
        title="Refresh your mind."
        description="Take a short visual break."
      />


      {/* CATEGORIES */}

      <div className="flex flex-wrap gap-2">

        {videoCategories.map(c => (

          <button
            key={c}
            onClick={() => setCategory(c)}
            className={`rounded-full px-4 py-2 text-sm ${
              category === c
                ? 'bg-ink text-white'
                : 'border border-line bg-white text-muted hover:bg-mint'
            }`}
          >
            {c}
          </button>

        ))}

      </div>


      {/* VIDEO CARDS */}

      <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">

        {filtered.map(v => (

          <article
            key={v.id}
            className="overflow-hidden rounded-2xl border border-line bg-white shadow-soft"
          >

            {/* VIDEO THUMBNAIL */}

            <div
              className={`relative grid h-36 place-items-center text-4xl ${
                v.visual || 'bg-sky'
              }`}
            >

              <span>
                ◌
              </span>


              {/* PLAY BUTTON */}

              <button
                onClick={() => setActive(v)}
                aria-label={`Play ${v.title}`}
                className="absolute grid h-11 w-11 place-items-center rounded-full bg-white text-ink shadow-soft transition hover:scale-105"
              >

                <Play size={18} />

              </button>

            </div>


            {/* CARD CONTENT */}

            <div className="p-5">

              <p className="text-xs font-medium text-[#668a77]">
                {v.category} · {v.duration}
              </p>


              <h2 className="mt-2 font-semibold">
                {v.title}
              </h2>


              <p className="mt-2 text-sm leading-6 text-muted">
                {v.description}
              </p>

            </div>

          </article>

        ))}

      </div>

    </main>
  )
}