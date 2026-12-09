import Picture from './Picture'

/** Infinite logo marquee (React Bits "Logo Loop"). CSS transform only; pauses on hover/focus; static grid for reduced motion. */
export default function LogoLoop({ logos }) {
  const list = (dup) => (
    <ul className={`flex shrink-0 ${dup ? 'logo-dup' : ''}`} aria-hidden={dup || undefined}>
      {logos.map((c) => (
        <li key={c.image} className="mr-4 w-40 sm:w-48 h-24 sm:h-28 shrink-0 bg-white border border-line grid place-items-center p-4">
          <span className="block w-full h-14 sm:h-16"><Picture name={c.image} alt={dup ? '' : c.name} sizes="192px" className="w-full h-full object-contain" /></span>
        </li>
      ))}
    </ul>
  )
  return (
    <div>
      <div className={`logo-loop overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_7%,#000_93%,transparent)] `}>
        <div className="logo-track">{list(false)}{list(true)}</div>
      </div>
    </div>
  )
}
