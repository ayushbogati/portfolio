import { useEffect } from 'react'

// Fixed, non-interactive backdrop: drifting blue glows and a faint grid.
// Pause the expensive blurred-layer drift while the visitor scrolls, then
// resume it when scrolling stops. The visual treatment remains unchanged.
export default function Background() {
  useEffect(() => {
    let resumeTimer
    const pauseWhileScrolling = () => {
      document.documentElement.classList.add('is-scrolling')
      window.clearTimeout(resumeTimer)
      resumeTimer = window.setTimeout(() => {
        document.documentElement.classList.remove('is-scrolling')
      }, 180)
    }

    window.addEventListener('scroll', pauseWhileScrolling, { passive: true })
    return () => {
      window.removeEventListener('scroll', pauseWhileScrolling)
      window.clearTimeout(resumeTimer)
      document.documentElement.classList.remove('is-scrolling')
    }
  }, [])

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-bg">
      <div
        className="absolute inset-0"
        style={{ background: 'linear-gradient(180deg, rgb(var(--bg)) 0%, rgb(var(--bg2)) 55%, rgb(var(--bg)) 100%)' }}
      />
      <div className="blob absolute -left-40 -top-40 h-[34rem] w-[34rem] rounded-full bg-primary/25 blur-[120px]" />
      <div className="blob blob-2 absolute -right-32 top-1/3 h-[30rem] w-[30rem] rounded-full bg-accent/20 blur-[120px]" />
      <div className="blob absolute -bottom-48 left-1/4 h-[28rem] w-[28rem] rounded-full bg-primary/15 blur-[120px]" />
      <div
        className="absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage:
            'linear-gradient(rgb(var(--fg) / 0.045) 1px, transparent 1px), linear-gradient(90deg, rgb(var(--fg) / 0.045) 1px, transparent 1px)',
          backgroundSize: '56px 56px',
          maskImage: 'radial-gradient(ellipse at 50% 20%, black 20%, transparent 75%)',
          WebkitMaskImage: 'radial-gradient(ellipse at 50% 20%, black 20%, transparent 75%)',
        }}
      />
    </div>
  )
}
