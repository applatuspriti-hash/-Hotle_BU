export default function PageHeader({ eyebrow, title, action }) {
  return (
    <div className="flex items-end justify-between mb-6">
      <div>
        {eyebrow && (
          <p className="text-2xs uppercase tracking-widest font-medium text-gold mb-1">{eyebrow}</p>
        )}
        <h1 className="font-display text-3xl font-medium text-ink leading-tight">{title}</h1>
        <span className="gold-rule" />
      </div>
      {action && <div className="pb-1">{action}</div>}
    </div>
  )
}
