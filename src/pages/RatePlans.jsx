import PageHeader from '@/components/shared/PageHeader'
import Badge from '@/components/ui/Badge'
import { Card } from '@/components/ui/Card'
import { ratePlans } from '@/data/ratePlans'

export default function RatePlans() {
  return (
    <div>
      <PageHeader eyebrow="Business" title="Rate Plans" />
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
        {ratePlans.map(plan => (
          <Card key={plan.id} className="p-5">
            <div className="flex items-start justify-between mb-3">
              <div>
                <span className="font-mono-data text-xs text-gold font-medium">{plan.code}</span>
                <h3 className="font-display text-lg font-medium text-ink mt-0.5">{plan.name}</h3>
              </div>
              <div className="text-right">
                <span className={`font-mono-data text-sm font-semibold ${plan.modifier < 0 ? 'text-sage' : plan.modifier > 0 ? 'text-bordeaux' : 'text-ink/40'}`}>
                  {plan.modifier === 0 ? 'BAR' : `${plan.modifier > 0 ? '+' : ''}${plan.modifier}%`}
                </span>
                <p className="text-2xs text-ink/30 mt-0.5">vs BAR</p>
              </div>
            </div>
            <p className="text-sm text-ink/60 mb-4">{plan.description}</p>
            <div className="space-y-1.5">
              <div className="flex items-center gap-2">
                <span className="micro-label w-28">Meals</span>
                <Badge tone="gold">{plan.meals}</Badge>
              </div>
              <div className="flex items-center gap-2">
                <span className="micro-label w-28">Cancellation</span>
                <span className="text-xs text-ink/60">{plan.cancellation}</span>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}
