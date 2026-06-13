import { useState } from 'react'
import PageHeader from '@/components/shared/PageHeader'
import { Tabs } from '@/components/ui/Tabs'
import { Card, CardHeader, CardBody, CardFooter } from '@/components/ui/Card'
import Button from '@/components/ui/Button'
import { FormField, Input, Textarea } from '@/components/ui/FormField'
import Avatar from '@/components/ui/Avatar'
import { hotels } from '@/data/hotels'

const TABS = [
  { value: 'profile', label: 'Profile' },
  { value: 'property', label: 'Property' },
  { value: 'collection', label: 'Collection' },
]

export default function Settings() {
  const [tab, setTab] = useState('profile')

  return (
    <div>
      <PageHeader eyebrow="System" title="Settings" />
      <Tabs tabs={TABS} active={tab} onChange={setTab} className="mb-6" />

      {tab === 'profile' && (
        <Card className="max-w-xl">
          <CardHeader>
            <p className="text-sm font-medium text-ink">User Profile</p>
          </CardHeader>
          <CardBody className="space-y-4">
            <div className="flex items-center gap-4">
              <Avatar firstName="Elena" lastName="Tavares" size="lg" />
              <div>
                <p className="font-medium text-ink">Elena Tavares</p>
                <p className="text-sm text-ink/50">General Manager · Lumière Sal</p>
              </div>
            </div>
            <FormField label="Full Name"><Input defaultValue="Elena Tavares" /></FormField>
            <FormField label="Email"><Input type="email" defaultValue="e.tavares@lumierecollection.cv" /></FormField>
            <FormField label="Phone"><Input defaultValue="+238 991 0001" /></FormField>
            <FormField label="Role"><Input defaultValue="General Manager" disabled /></FormField>
          </CardBody>
          <CardFooter className="flex justify-end">
            <Button variant="gold">Save Changes</Button>
          </CardFooter>
        </Card>
      )}

      {tab === 'property' && (
        <Card className="max-w-xl">
          <CardHeader>
            <p className="text-sm font-medium text-ink">Property Settings — Lumière Sal</p>
          </CardHeader>
          <CardBody className="space-y-4">
            <FormField label="Check-in Time"><Input defaultValue="15:00" /></FormField>
            <FormField label="Check-out Time"><Input defaultValue="12:00" /></FormField>
            <FormField label="Late Checkout (until)"><Input defaultValue="14:00" /></FormField>
            <FormField label="Cancellation Policy">
              <Textarea rows={3} defaultValue="72 hours prior to arrival for full refund. Within 72 hours: 1-night penalty." />
            </FormField>
            <FormField label="Default Currency"><Input defaultValue="EUR" /></FormField>
          </CardBody>
          <CardFooter className="flex justify-end">
            <Button variant="gold">Save Changes</Button>
          </CardFooter>
        </Card>
      )}

      {tab === 'collection' && (
        <div className="space-y-4 max-w-2xl">
          {hotels.map(h => (
            <Card key={h.id} className="p-5">
              <div className="flex items-start justify-between">
                <div>
                  <p className="font-display text-lg font-medium text-ink">{h.name}</p>
                  <p className="text-sm text-ink/50">{h.address}</p>
                </div>
                <span className="text-xs font-mono-data text-gold">{h.id}</span>
              </div>
              <div className="mt-3 grid grid-cols-3 gap-4 text-sm">
                <div>
                  <p className="micro-label">Rooms</p>
                  <p className="font-mono-data mt-0.5">{h.totalRooms}</p>
                </div>
                <div>
                  <p className="micro-label">Check-in</p>
                  <p className="font-mono-data mt-0.5">{h.checkIn}</p>
                </div>
                <div>
                  <p className="micro-label">Check-out</p>
                  <p className="font-mono-data mt-0.5">{h.checkOut}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
