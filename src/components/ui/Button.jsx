const base =
  'group relative inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all duration-300 ease-out focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-llama active:scale-[0.97] disabled:pointer-events-none disabled:opacity-40'

const variants = {
  primary:
    'bg-brasa text-crema hover:bg-llama hover:text-hollin hover:-translate-y-0.5',
  cream: 'bg-crema text-hollin hover:bg-llama hover:-translate-y-0.5',
  outline: 'border border-crema/25 text-crema hover:border-llama hover:text-llama',
  dark: 'bg-hollin text-crema hover:bg-brasa',
}

const sizes = {
  sm: 'h-10 px-4 text-sm',
  md: 'h-12 px-6 text-[15px]',
  lg: 'h-14 px-8 text-base',
}

export default function Button({ as, href, variant = 'primary', size = 'md', className = '', children, ...props }) {
  const classes = `${base} ${variants[variant]} ${sizes[size]} ${className}`
  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {children}
      </a>
    )
  }
  const Tag = as ?? 'button'
  return (
    <Tag className={classes} type={Tag === 'button' ? props.type ?? 'button' : undefined} {...props}>
      {children}
    </Tag>
  )
}
