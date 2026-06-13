import PageHeader from '@/components/shared/PageHeader'
import StatCard from '@/components/ui/StatCard'
import { Card, CardHeader, CardBody } from '@/components/ui/Card'
import { OccupancyTrendChart, DepartmentRevenueChart, BookingSourceChart } from '@/components/analytics/Charts'
import { Table, THead, Th, TBody, Tr, Td } from '@/components/ui/Table'
import { kpis, propertyComparison } from '@/data/analytics'
import { formatCurrency } from '@/lib/utils'

export default function Analytics() {
  return (
    <div>
      <PageHeader eyebrow="Business" title="Analytics" />

      {/* KPI strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard accent label="Occupancy" value={`${kpis.occupancy}%`} delta={4} deltaLabel="vs last week" />
        <StatCard label="ADR" value={formatCurrency(kpis.adr)} delta={2.1} deltaLabel="vs MTD" />
        <StatCard label="RevPAR" value={formatCurrency(kpis.revpar)} delta={3.4} deltaLabel="vs MTD" />
        <StatCard label="Revenue Today" value={formatCurrency(kpis.revenueToday)} />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-3 gap-6 mb-6">
        <Card className="col-span-2">
          <CardHeader>
            <p className="text-sm font-medium text-ink">30-Day Occupancy Trend</p>
          </CardHeader>
          <CardBody>
            <OccupancyTrendChart />
          </CardBody>
        </Card>

        <Card className="col-span-1">
          <CardHeader>
            <p className="text-sm font-medium text-ink">Booking Sources</p>
          </CardHeader>
          <CardBody>
            <BookingSourceChart />
          </CardBody>
        </Card>
      </div>

      <div className="grid grid-cols-3 gap-6">
        <Card className="col-span-1">
          <CardHeader>
            <p className="text-sm font-medium text-ink">Revenue by Department</p>
          </CardHeader>
          <CardBody>
            <DepartmentRevenueChart />
          </CardBody>
        </Card>

        <Card className="col-span-2">
          <CardHeader>
            <p className="text-sm font-medium text-ink">Property Comparison</p>
          </CardHeader>
          <CardBody className="p-0">
            <Table>
              <THead>
                <tr>
                  <Th>Property</Th>
                  <Th>Rooms</Th>
                  <Th>Occupancy</Th>
                  <Th>ADR</Th>
                  <Th>RevPAR</Th>
                </tr>
              </THead>
              <TBody>
                {propertyComparison.map(p => (
                  <Tr key={p.property}>
                    <Td className="font-medium text-ink">{p.property}</Td>
                    <Td><span className="font-mono-data">{p.rooms}</span></Td>
                    <Td>
                      <div className="flex items-center gap-2">
                        <div className="w-16 h-1.5 bg-border rounded-full overflow-hidden">
                          <div className="h-full bg-gold rounded-full" style={{ width: `${p.occupancy}%` }} />
                        </div>
                        <span className="font-mono-data text-sm">{p.occupancy}%</span>
                      </div>
                    </Td>
                    <Td><span className="font-mono-data">{formatCurrency(p.adr)}</span></Td>
                    <Td><span className="font-mono-data">{formatCurrency(p.revpar)}</span></Td>
                  </Tr>
                ))}
              </TBody>
            </Table>
          </CardBody>
        </Card>
      </div>
    </div>
  )
}
