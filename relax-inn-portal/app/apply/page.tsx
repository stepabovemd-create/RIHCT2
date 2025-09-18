'use client'
import React, { useMemo, useState } from 'react'
import Link from 'next/link'
import { CreditCard } from 'lucide-react'

export default function ApplyTestMode() {
  const [form, setForm] = useState({ first: '', last: '', email: '', phone: '', plan: 'weekly', checkin: '', room: '' })
  const [submitted, setSubmitted] = useState(false)
  const [code, setCode] = useState('')

  const startDate = useMemo(() => {
    const d = form.checkin ? new Date(form.checkin) : new Date()
    d.setHours(15, 0, 0, 0)
    return d
  }, [form.checkin])

  const endDate = useMemo(() => {
    const d = new Date(startDate)
    d.setDate(d.getDate() + (form.plan === 'monthly' ? 30 : 7))
    d.setHours(11, 0, 0, 0)
    return d
  }, [startDate, form.plan])

  function fmt(d: Date){
    return d.toLocaleString(undefined, { year: 'numeric', month: 'short', day: '2-digit', hour: '2-digit', minute: '2-digit' })
  }

  function handleSubmit(e: React.FormEvent){
    e.preventDefault()
    const c = Math.floor(100000 + Math.random()*900000).toString()
    setCode(c)
    setSubmitted(true)
  }

  return (
    <main className="min-h-screen bg-white text-slate-900">
      <header className="border-b border-slate-100">
        <div className="mx-auto max-w-6xl px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-2xl bg-blue-600" />
            <div>
              <p className="font-semibold tracking-tight">Relax Inn</p>
              <p className="text-xs text-slate-500">Hartford City · Extended Stay</p>
            </div>
          </div>
          <Link href="/" className="text-sm text-slate-700 hover:text-slate-900">Home</Link>
        </div>
      </header>

      <div className="bg-blue-50 border-b border-blue-100">
        <div className="mx-auto max-w-6xl px-4 py-2 text-sm text-blue-800">
          <strong>TEST MODE:</strong> Demo flow—no real charges, keys, or emails are sent.
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-4 py-10 grid lg:grid-cols-5 gap-8">
        <section className="lg:col-span-3">
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">Apply for Extended Stay</h1>
          <p className="mt-2 text-slate-600">Fill this quick form. In production, you’ll complete checkout and receive a door code by email.</p>

          <form onSubmit={handleSubmit} className="mt-6 grid gap-4">
            <div className="grid sm:grid-cols-2 gap-3">
              <Input label="First name" value={form.first} onChange={v=>setForm(s=>({...s, first:v}))} required />
              <Input label="Last name" value={form.last} onChange={v=>setForm(s=>({...s, last:v}))} required />
            </div>
            <div className="grid sm:grid-cols-2 gap-3">
              <Input type="email" label="Email" value={form.email} onChange={v=>setForm(s=>({...s, email:v}))} required />
              <Input label="Phone" value={form.phone} onChange={v=>setForm(s=>({...s, phone:v}))} required />
            </div>
            <div className="grid sm:grid-cols-2 gap-3">
              <Select label="Plan" value={form.plan} onChange={v=>setForm(s=>({...s, plan:v}))} options={[{value:'weekly',label:'Weekly'},{value:'monthly',label:'Monthly'}]} />
              <Input type="date" label="Check‑in date" value={form.checkin} onChange={v=>setForm(s=>({...s, checkin:v}))} />
            </div>
            <Input label="Room preference (optional)" value={form.room} onChange={v=>setForm(s=>({...s, room:v}))} />

            <button className="inline-flex items-center gap-2 rounded-2xl px-5 py-3 text-sm font-semibold shadow-sm border border-blue-600 text-white bg-blue-600">
              <CreditCard className="w-4 h-4"/> Simulate checkout & email code
            </button>
          </form>

          {submitted && (
            <div className="mt-8">
              <h2 className="text-xl font-semibold tracking-tight">Simulated Result</h2>
              <div className="mt-3 grid md:grid-cols-2 gap-4">
                <div className="rounded-2xl ring-1 ring-slate-200 p-4">
                  <p className="text-sm text-slate-500">Door code (demo):</p>
                  <p className="mt-1 text-3xl font-bold tracking-tight text-blue-700">{code}</p>
                  <p className="mt-3 text-sm text-slate-600">Valid <strong>{fmt(startDate)}</strong> → <strong>{fmt(endDate)}</strong></p>
                  <p className="mt-2 text-xs text-slate-500">In production, this is created through RemoteLock and emailed automatically after payment.</p>
                </div>
                <div className="rounded-2xl ring-1 ring-slate-200 p-4">
                  <p className="text-sm text-slate-500">Email preview:</p>
                  <div className="mt-2 rounded-xl p-3 bg-slate-50">
                    <p className="text-sm"><strong>Subject:</strong> Your Relax Inn door code</p>
                    <p className="text-sm mt-2">Hi {form.first || 'Guest'},</p>
                    <p className="text-sm">Thanks for your {form.plan} payment. Your door code is <strong>{code}</strong>.</p>
                    <p className="text-sm">Valid {fmt(startDate)} → {fmt(endDate)}.</p>
                    <p className="text-sm mt-2">If you need help, call the front desk.</p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </section>

        <aside className="lg:col-span-2">
          <div className="rounded-2xl ring-1 ring-slate-200 p-5">
            <h3 className="font-semibold">How the real version works</h3>
            <ol className="mt-3 space-y-2 text-sm text-slate-700 list-decimal list-inside">
              <li>Guest fills this form → we create a customer in Stripe.</li>
              <li>They complete payment (weekly/monthly). Autopay is enabled.</li>
              <li>Webhook receives success → server generates time‑boxed PIN via RemoteLock and emails it.</li>
              <li>Before renewal, the guest gets reminders; if payment fails, we allow a grace period, then disable the code.</li>
            </ol>
            <div className="mt-4 rounded-xl bg-blue-50 ring-1 ring-blue-100 p-4 text-sm text-blue-900">
              <p className="font-medium">Stripe Test Mode</p>
              <p className="mt-1">When we connect your Stripe test keys, use card <code>4242 4242 4242 4242</code> to simulate payment.</p>
            </div>
            <div className="mt-4 rounded-xl bg-slate-50 ring-1 ring-slate-200 p-4 text-sm text-slate-700">
              <p className="font-medium">Privacy</p>
              <p className="mt-1">This demo doesn’t store anything. In production we’ll keep tenant data in a secure database and never handle raw card data.</p>
            </div>
          </div>
        </aside>
      </div>

      <footer className="py-10 border-t border-slate-100">
        <div className="mx-auto max-w-6xl px-4 text-xs text-slate-500">© {new Date().getFullYear()} Relax Inn Hartford City · Demo only</div>
      </footer>
    </main>
  )
}

function Input({ label, value, onChange, type = 'text', required=false }:{ label:string, value:string, onChange:(v:string)=>void, type?:string, required?:boolean }){
  return (
    <label className="block">
      <span className="text-sm font-medium text-slate-800">{label}</span>
      <input
        type={type}
        value={value}
        required={required}
        onChange={(e)=>onChange(e.target.value)}
        className="mt-1 w-full rounded-2xl border border-slate-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-600"
      />
    </label>
  )
}

function Select({ label, value, onChange, options }:{ label:string, value:string, onChange:(v:string)=>void, options:{value:string,label:string}[] }){
  return (
    <label className="block">
      <span className="text-sm font-medium text-slate-800">{label}</span>
      <select
        value={value}
        onChange={(e)=>onChange(e.target.value)}
        className="mt-1 w-full rounded-2xl border border-slate-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-600"
      >
        {options.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
      </select>
    </label>
  )
}
