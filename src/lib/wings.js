/** The five wings of Group 5 and what each one practises this week. */
export const wings = [
  { id: 'tri', name: 'Tech Research & Innovation', task: 'Google Docs-এ উৎসের তালিকা, GitHub Issue লেখা' },
  { id: 'sae', name: 'Software & App Engineering', task: 'Supabase টেবিল + RLS অনুশীলন' },
  { id: 'web', name: 'Web Development & CMS', task: 'React + Tailwind দিয়ে একটি কার্ড বানানো' },
  { id: 'ops', name: 'AI Automation & DevOps', task: 'Vercel auto deploy ও GitHub Actions' },
  { id: 'aic', name: 'AI Integration & Cyber Security', task: 'Gemini Edge Function ও টেস্টিং' },
]

/**
 * Turn a list of names into a short practice roll call, e.g. "৩ জন যোগ দিয়েছেন".
 * @param {string[]} names
 */
export function rollCall(names) {
  const clean = [...new Set(names.map((n) => n.trim()).filter(Boolean))]
  const bn = String(clean.length).replace(/\d/g, (d) => '০১২৩৪৫৬৭৮৯'[d])
  return `${bn} জন যোগ দিয়েছেন`
}
