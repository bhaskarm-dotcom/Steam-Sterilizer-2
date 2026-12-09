import { imageProps } from '../../utils/image'

/** Optimised responsive image. Always supply meaningful alt text ('' only for decorative images). */
export default function Picture({ name, alt, sizes, className = '', priority = false, eager = false, ...rest }) {
  const p = imageProps(name, sizes)
  if (!p) return null
  return (
    <img
      {...p}
      alt={alt}
      className={className}
      loading={priority || eager ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : eager ? 'auto' : 'low'}
      decoding={priority ? 'sync' : 'async'}
      {...rest}
    />
  )
}
