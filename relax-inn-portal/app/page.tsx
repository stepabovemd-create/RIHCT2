import Link from 'next/link'

export default function Home() {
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
          <Link href="/apply" className="inline-flex items-center gap-2 rounded-2xl px-4 py-2 text-sm font-semibold shadow-sm border border-blue-600 text-white bg-blue-600">
            Apply / Pay
          </Link>
        </div>
      </header>

      <section className="mx-auto max-w-6xl px-4 py-16">
        <h1 className="text-4xl font-extrabold tracking-tight">Simple, affordable stays in <span className="text-blue-700">Hartford City</span></h1>
        <p className="mt-4 text-lg text-slate-600 max-w-2xl">
          Clean rooms, fair rates, weekly and monthly options. This demo includes a test Apply flow and a Stripe webhook endpoint.
        </p>
        <div className="mt-6">
          <Link href="/apply" className="inline-flex items-center gap-2 rounded-2xl px-6 py-3 text-base font-semibold shadow-sm border border-blue-600 text-white bg-blue-600">
            Go to Apply (Test Mode)
          </Link>
        </div>
      </section>
    </main>
  )
}
