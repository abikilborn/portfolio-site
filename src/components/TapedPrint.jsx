import ZoomImage from '@/components/ZoomImage'

export const tapeColors = {
  yellow: 'bg-[#ffc740]/90',
  pink: 'bg-[#ff9278]/90',
  blue: 'bg-brand-600/85',
}

export function Tape({ tapeColor = 'yellow', className = '' }) {
  return <span aria-hidden="true" className={`absolute -top-3.5 h-7 w-23 -rotate-3 ${tapeColors[tapeColor]} ${className}`} />
}

export function HandNote({ children, className = '' }) {
  return <p className={`font-[family-name:var(--font-hand)] leading-[1.05] ${className}`}>{children}</p>
}

// A tilted photo print that straightens on hover.
// imageRatio crops tall screenshots from the top. canEnlarge opens it full size.
export default function TapedPrint({ imageSrc, altText, tiltAngle = 0, tapeColor, captionText, imageRatio, canEnlarge = false, className = '' }) {
  return (
    <figure className={`taped-print bg-white p-2 sm:p-2.5 ${className}`} style={{ '--tilt-angle': `${tiltAngle}deg` }}>
      {canEnlarge
        ? <ZoomImage img={{ src: imageSrc, alt: altText }} />
        : <img src={imageSrc} alt={altText} className="block w-full h-auto object-cover object-top" style={{ aspectRatio: imageRatio }} />}
      {captionText && (
        <figcaption className="font-[family-name:var(--font-hand)] text-[1.6rem] leading-[1.05] text-stone-900 px-1 pt-2.5 pb-0.5">{captionText}</figcaption>
      )}
      {tapeColor && <Tape tapeColor={tapeColor} className="left-[36%]" />}
    </figure>
  )
}
