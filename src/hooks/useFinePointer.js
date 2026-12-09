import { useEffect, useState } from 'react'
import useReducedMotion from './useReducedMotion'

/** True only for hover-capable mouse/trackpad users who have not asked for reduced motion (touch ignores hover effects). */
export default function useFinePointer() {
  const reduce = useReducedMotion()
  const [fine, setFine] = useState(false)
  useEffect(() => {
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)')
    const update = () => setFine(mq.matches)
    update()
    mq.addEventListener('change', update)
    return () => mq.removeEventListener('change', update)
  }, [])
  return fine && !reduce
}
