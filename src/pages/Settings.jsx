import { useState, useEffect } from 'react'
import PageHeader from '@/components/shared/PageHeader'
import { Tabs } from '@/components/ui/Tabs'
import { Card, CardHeader, CardBody, CardFooter } from '@/components/ui/Card'
import Button from '@/components/ui/Button'
import { FormField, Input, Textarea, Select } from '@/components/ui/FormField'
import Avatar from '@/components/ui/Avatar'
import { useData } from '@/context/DataContext'
import { useAuth } from '@/context/AuthContext'
import { hotels } from '@/data/hotels'

const TABS = [
  { value: 'profile',  label: 'Profile' },
  { value: 'property', label: 'Property' },
  { value: 'collection', label: 'Collection' },
  { value: 'audit',    label: 'Audit Log' },
]

const CURRENCIES = ['EUR', 'USD', 'GBP', 'CVE', 'CHF']

export default function Settings() {
  const { propertySettings, updatePropertySettings, auditLog } = useData()
  const { user } = useAuth()
  const [tab, setTab] = useState('profile')

  const [propForm, setPropForm] = useState(propertySettings)
  const [propSaved, setPropSaved] = useState(false)

  useEffect(() => { setPropForm(propertySettings) }, [propertySettings])

  function setProp(k) { return e => setPropForm(f => ({ ...f, [k]: e.target.value })) }

  function saveProperty() {
    updatePropertySettings(propForm)
    setPropSaved(true)
    setTimeout(() => setPropSaved(false), 2000)
  }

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
              <Avatar firstName={user?.name?.split(' ')[0]} lastName={user?.name?.split(' ')[1]} size="lg" />
              <div>
                <p className="font-medium text-ink">{user?.name}</p>
                <p className="text-sm text-ink/50">{user?.role} · {user?.property}</p>
              </div>
            </div>
            <FormField label="Full Name"><Input defaultValue={user?.name} /></FormField>
            <FormField label="Email"><Input type="email" defaultValue={user?.email} /></FormField>
            <FormField label="Role"><Input defaultValue={user?.role} disabled /></FormField>
          </CardBody>
          <CardFooter className="flex justify-end">
            <Button variant="gold">Save Changes</Button>
          </CardFooter>
        </Card>
      )}

      {tab === 'property' && (
        <Card className="max-w-xl">
          <CardHeader>
            <p className="text-sm font-medium text-ink">Property Settings</p>
          </CardHeader>
          <CardBody className="space-y-4">
            <FormField label="Property Name">
              <Input value={propForm.propertyName} onChange={setProp('propertyName')} />
            </FormField>
            <div className="grid grid-cols-2 gap-4">
              <FormField label="Check-in Time">
                <Input type="time" value={propForm.checkInTime} onChange={setProp('checkInTime')} />
              </FormField>
              <FormField label="Check-out Time">
                <Input type="time" value={propForm.checkOutTime} onChange={setProp('checkOutTime')} />
              </FormField>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <FormField label="Late Checkout (until)">
                <Input type="time" value={propForm.lateCheckoutTime} onChange={setProp('lateCheckoutTime')} />
              </FormField>
              <FormField label="Tax Rate (%)">
                <Input type="number" min="0" max="100" step="0.1"
                  value={propForm.taxRate} onChange={setProp('taxRate')} />
              </FormField>
            </div>
            <FormField label="Default Currency">
              <Select value={propForm.currency} onChange={setProp('currency')}>
                {CURRENCIES.map(c => <option key={c} value={c}>{c}</option>)}
              </Select>
            </FormField>
            <FormField label="Cancellation Policy">
              <Textarea rows={3} value={propForm.cancellationPolicy} onChange={setProp('cancellationPolicy')} />
            </FormField>
          </CardBody>
          <CardFooter className="flex justify-end gap-3">
            {propSaved && <span className="text-sm text-sage font-medium">Saved</span>}
            <Button variant="gold" onClick={saveProperty}>Save Changes</Button>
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
                <div><p className="micro-label">Rooms</p><p className="font-mono-data mt-0.5">{h.totalRooms}</p></div>
                <div><p className="micro-label">Check-in</p><p className="font-mono-data mt-0.5">{h.checkIn}</p></div>
                <div><p className="micro-label">Check-out</p><p className="font-mono-data mt-0.5">{h.checkOut}</p></div>
              </div>
            </Card>
          ))}
        </div>
      )}

      {tab === 'audit' && (
        <div className="max-w-2xl space-y-2">
          {auditLog.length === 0 && (
            <p className="text-sm text-ink/40 py-8 text-center">No audit events yet.</p>
          )}
          {auditLog.map(entry => (
            <div key={entry.id} className="flex items-start gap-3 p-3 bg-white border border-border rounded-lg">
              <span className="font-mono-data text-xs text-ink/30 mt-0.5 shrink-0">
                {new Date(entry.timestamp).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
              </span>
              <div>
                <span className="text-xs font-medium text-brand">{entry.action}</span>
                <p className="text-sm text-ink/70">{entry.description}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
