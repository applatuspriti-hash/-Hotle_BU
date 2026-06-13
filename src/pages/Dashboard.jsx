import StatCard from '@/components/ui/StatCard'
import { Card, CardHeader, CardBody } from '@/components/ui/Card'
import PageHeader from '@/components/shared/PageHeader'
import ArrivalsList from '@/components/dashboard/ArrivalsList'
import RoomStatusSummary from '@/components/dashboard/RoomStatusSummary'
import RevenueSparkline from '@/components/dashboard/RevenueSparkline'
import { kpis } from '@/data/analytics'
import { hkTasks } from '@/data/housekeeping'
import { maintenanceTickets } from '@/data/maintenance'
import { formatCurrency } from '@/lib/utils'

export default function Dashboard() {
  const openHK = hkTasks.filter(t => t.status !== 'completed' && t.status !== 'inspected').length
  const openMX = maintenanceTickets.filter(t => t.status !== 'resolved' && t.status !== 'closed').length

  return (
    <div>
      <PageHeader eyebrow="Lumière Sal — Grand Residence" title="Today's Overview" />

      {/* KPI strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard accent label="Occupancy" value={`${kpis.occupancy}%`} delta={4} deltaLabel="vs last week" />
        <StatCard label="ADR" value={formatCurrency(kpis.adr)} delta={2.1} deltaLabel="vs MTD" />
        <StatCard label="RevPAR" value={formatCurrency(kpis.revpar)} delta={3.4} deltaLabel="vs MTD" />
        <StatCard label="Revenue Today" value={formatCurrency(kpis.revenueToday)} />
      </div>

      {/* Second row */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        <StatCard label="Arrivals" value={kpis.arrivals} />
        <StatCard label="Departures" value={kpis.departures} />
        <StatCard label="In-House" value={kpis.inHouse} />
      </div>

      {/* Main grid */}
      <div className="grid grid-cols-3 gap-6">
        {/* Arrivals & departures */}
        <Card className="col-span-1">
          <CardHeader>
            <p className="text-sm font-medium text-ink">Arrivals & Departures</p>
            <p className="text-xs text-ink/40">Today · 13 Jun 2026</p>
          </CardHeader>
          <CardBody className="py-0 px-4">
            <ArrivalsList />
          </CardBody>
        </Card>

        {/* Room status */}
        <Card className="col-span-1">
          <CardHeader>
            <p className="text-sm font-medium text-ink">Room Status</p>
            <p className="text-xs text-ink/40">22 rooms total</p>
          </CardHeader>
          <CardBody>
            <RoomStatusSummary />
          </CardBody>
        </Card>

        {/* Right column */}
        <div className="col-span-1 flex flex-col gap-4">
          {/* Revenue sparkline */}
          <Card>
            <CardHeader>
              <p className="text-sm font-medium text-ink">Weekly Revenue</p>
            </CardHeader>
            <CardBody className="px-3 py-3">
              <RevenueSparkline />
            </CardBody>
          </Card>

          {/* Alerts */}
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
    </div>
  )
}
