import { api } from '@/services/api'
console.log('Cek API Config:', {
  baseURL: api.defaults.baseURL,
  timeout: api.defaults.timeout,
  contentType: api.defaults.headers['Content-Type'],
})


export default function App() {
  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <div className="w-full max-w-lg rounded-2xl border border-line-card bg-white p-6 shadow-auth">
        <span className="inline-block rounded-full bg-brand-soft px-3 py-1 text-xs font-semibold text-brand">
          Tahap 1 Selesai
        </span>

        <h1 className="mt-3 text-xl font-bold text-ink-heading">
          Human Digital Twin Frontend
        </h1>
        <p className="mt-1 text-muted">
          Vite, React, React Router, alias @/, font Arimo, dan Design Tokens Tailwind sudah berjalan dengan baik.
        </p>

        <div className="mt-5 flex flex-wrap gap-2">
          <span className="rounded-full bg-success-soft px-3 py-1 text-xs font-semibold text-success-text">
            Good Stock / Taken
          </span>
          <span className="rounded-full bg-warning-soft px-3 py-1 text-xs font-semibold text-warning-text">
            Warning / Pending
          </span>
          <span className="rounded-full bg-danger-soft px-3 py-1 text-xs font-semibold text-danger-text">
            Low Stock / Missed
          </span>
        </div>
      </div>
    </div>
  )
}