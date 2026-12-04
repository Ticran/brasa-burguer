export default function SectionHeading({ title, intro, align = 'left', tone = 'dark', className = '' }) {
  const alignCls = align === 'center' ? 'mx-auto text-center items-center' : 'items-start'
  return (
    <div className={`flex max-w-3xl flex-col gap-5 ${alignCls} ${className}`}>
      <h2
        className={`font-display text-5xl leading-[0.9] font-black uppercase sm:text-6xl lg:text-7xl ${tone === 'light' ? 'text-hollin' : 'text-crema'}`}
      >
        {title}
      </h2>
      {intro && (
        <p className={`max-w-xl text-lg leading-relaxed ${tone === 'light' ? 'text-hollin/70' : 'text-crema/65'}`}>{intro}</p>
      )}
    </div>
  )
}
