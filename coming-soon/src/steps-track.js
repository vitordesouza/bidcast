// "How it works": play the funding track once it scrolls into view.
//
// Without this script, or when the user prefers reduced motion, the track
// renders complete.

const track = document.querySelector('.track')
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

if (track && !reduceMotion && 'IntersectionObserver' in window) {
  track.classList.add('pending')

  const observer = new IntersectionObserver(
    ([entry]) => {
      if (!entry.isIntersecting) return
      observer.disconnect()
      // Let the empty state paint before transitioning away from it.
      requestAnimationFrame(() => {
        track.classList.add('run')
        track.classList.remove('pending')
      })
    },
    { threshold: 0.6 },
  )

  observer.observe(track)
}
