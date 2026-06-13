import { useState } from 'react'
import { Moon } from 'lucide-react'
import StatCard from '@/components/ui/StatCard'
import { Card, CardHeader, CardBody } from '@/components/ui/Card'
import Modal from '@/components/ui/Modal'
import PageHeader from '@/components/shared/PageHeader'
import ArrivalsList from '@/components/dashboard/ArrivalsList'
import RoomStatusSummary from '@/components/dashboard/RoomStatusSummary'
import RevenueSparkline from '@/components/dashboard/RevenueSparkline'
import Button from '@/components/ui/Button'
import { useData } from '@/context/DataContext'
import { formatCurrency } from '@/lib/utils'

export default function Dashboard() {
  const { liveKpis, hkTasks, tickets, runNightAudit, propertySettings, rooms } = useData()
  const [auditResult, setAuditResult] = useState(null)

  const openHK = hkTasks.filter(t => t.status !== 'completed' && t.status !== 'inspected').length
  const openMX = tickets.filter(t => t.status !== 'resolved' && t.status !== 'closed').length

  function handleNightAudit() {
    const summary = runNightAudit()
    setAuditResult(summary)
  }

  return (
    <div>
      <PageHeader
        eyebrow={propertySettings.propertyName}
        title="Today's Overview"
        action={
          <Button variant="outline" size="sm" onClick={handleNightAudit}>
            <Moon size={13} /> Night Audit
          </Button>
        }
      />

      {/* KPI strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard accent label="Occupancy"     value={`${liveKpis.occupancy}%`}          delta={4}   deltaLabel="vs last week" />
        <StatCard       label="ADR"            value={formatCurrency(liveKpis.adr)}       delta={2.1} deltaLabel="vs MTD" />
        <StatCard       label="RevPAR"         value={formatCurrency(liveKpis.revpar)}    delta={3.4} deltaLabel="vs MTD" />
        <StatCard       label="Revenue Today"  value={formatCurrency(liveKpis.revenueToday)} />
      </div>

      {/* Second row */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        <StatCard label="Arrivals"   value={liveKpis.arrivals} />
        <StatCard label="Departures" value={liveKpis.departures} />
        <StatCard label="In-House"   value={liveKpis.inHouse} />
      </div>

      {/* Main grid */}
      <div className="grid grid-cols-3 gap-6">
        <Card className="col-span-1">
          <CardHeader>
            <p className="text-sm font-medium text-ink">Arrivals & Departures</p>
            <p className="text-xs text-ink/40">Today · 13 Jun 2026</p>
          </CardHeader>
          <CardBody className="py-0 px-4">
            <ArrivalsList />
          </CardBody>
        </Card>

        <Card className="col-span-1">
          <CardHeader>
            <p className="text-sm font-medium text-ink">Room Status</p>
            <p className="text-xs text-ink/40">{rooms.length} rooms total</p>
          </CardHeader>
          <CardBody>
            <RoomStatusSummary />
          </CardBody>
        </Card>

        <div className="col-span-1 flex flex-col gap-4">
          <Card>
            <CardHeader>
              <p className="text-sm font-medium text-ink">Weekly Revenue</p>
            </CardHeader>
            <CardBody className="px-3 py-3">
              <RevenueSparkline />
            </CardBody>
          </Card>

          <Card>
            <CardHeader>
              <p className="text-sm font-medium text-ink">Open Tasks</p>
            </CardHeader>
            <CardBody className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-ink/60">Housekeeping</span>
                <span className={`font-mono-data text-sm font-medium ${openHK > 3 ? 'text-bordeaux' : 'text-sage'}`}>{openHK} open</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-ink/60">Maintenance</span>
                <span className={`font-mono-data text-sm font-medium ${openMX > 2 ? 'text-bordeaux' : 'text-sage'}`}>{openMX} open</span>
              </div>
            </CardBody>
          </Card>
        </div>
      </div>

      {/* Night audit result modal */}
      <Modal open={!!auditResult} onClose={() => setAuditResult(null)} title="Night Audit Complete" size="sm">
        {auditResult && (
          <div className="p-6 space-y-4">
            <p className="text-sm text-ink/60">End-of-day processing complete for <span className="font-medium text-ink">13 Jun 2026</span>.</p>
            <div className="space-y-2">
              {[
                ['Room charges posted',  auditResult.roomChargesPosted],
                ['No-shows processed',   auditResult.noShowsProcessed],
                ['Total revenue posted', formatCurrency(auditResult.totalPosted)],
              ].map(([label, val]) => (
                <div key={label} className="flex justify-between text-sm py-2 border-b border-border last:border-0">
                  <span className="text-ink/50">{label}</span>
                  <span className="font-mono-data font-medium text-ink">{val}</span>
                </div>
              ))}
            </div>
            <div className="flex justify-end pt-2">
              <Button variant="gold" onClick={() => setAuditResult(null)}>Done</Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  )
}
