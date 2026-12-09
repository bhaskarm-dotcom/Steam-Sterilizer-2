import { useEffect, useState } from 'react'

/**
 * prefers-reduced-motion that is SSR/hydration-safe: the first render always reports `false` (same as the pre-rendered HTML),
 * then the real preference is applied right after mount. (motion's own hook reads the preference during the first client
 * render, which makes the client markup differ from the server markup and breaks hydration.)
 */
export default function useReducedMotion() {
  const [reduce, setReduce] = useState(false)
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setReduce(mq.matches)
    update()
    mq.addEventListener('change', update)
    return () => mq.removeEventListener('change', update)
  }, [])
  return reduce
}
