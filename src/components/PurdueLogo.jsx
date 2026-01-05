export default function PurdueLogo({ size = 40, className = "" }) {
  // If className contains width/height classes, don't set inline styles
  const hasSizeClasses = className.includes('w-') || className.includes('h-')
  
  return (
    <img
      src="/purdue.png"
      alt="Purdue University Logo"
      width={hasSizeClasses ? undefined : size}
      height={hasSizeClasses ? undefined : size}
      className={`object-contain flex-shrink-0 max-w-full ${className}`}
      style={hasSizeClasses ? { maxWidth: '100%' } : { width: size, height: size, maxWidth: '100%' }}
    />
  )
}

