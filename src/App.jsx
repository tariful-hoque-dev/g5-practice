import { wings, rollCall } from './lib/wings'
import { members } from './lib/members'

const built = new Date(__BUILD_TIME__).toLocaleString('bn-BD', { timeZone: 'Asia/Dhaka' })

export default function App() {
  return (
    <main className="mx-auto max-w-3xl px-5 py-10">
      <p className="text-sm font-semibold tracking-wide text-emerald-800">YSSE INNOVATION 1.0 · অনুশীলন</p>
      <h1 className="mt-2 text-4xl font-bold leading-tight">Group 5 প্র্যাকটিস ডিপ্লয়</h1>
      <p className="mt-3 text-lg text-stone-700">
        এই পাতাটি শুধু Git, Pull Request আর Vercel auto deploy অনুশীলনের জন্য। এটি আমাদের হ্যাকাথন প্রকল্প নয়।
      </p>

      <section className="mt-8 rounded-2xl border-2 border-stone-900 bg-white p-5">
        <h2 className="text-xl font-bold">পাঁচটি উইং</h2>
        <ul className="mt-3 divide-y divide-stone-200">
          {wings.map((w) => (
            <li key={w.id} className="py-3">
              <p className="font-semibold">{w.name}</p>
              <p className="text-stone-600">{w.task}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-6 rounded-2xl bg-emerald-900 p-5 text-emerald-50">
        <h2 className="text-xl font-bold">অনুশীলনে যোগ দিয়েছেন</h2>
        <p className="mt-1 text-emerald-200">{rollCall(members)}</p>
        <ul className="mt-3 flex flex-wrap gap-2">
          {members.map((m) => (
            <li key={m} className="rounded-full bg-emerald-50 px-3 py-1 text-sm font-semibold text-emerald-900">{m}</li>
          ))}
        </ul>
      </section>

      <p className="mt-8 text-sm text-stone-500">সর্বশেষ ডিপ্লয়: {built}</p>
    </main>
  )
}
