# Group 5 Practice Deploy

**লাইভ লিংক:** https://g5-practice.vercel.app

YSSE INNOVATION 1.0 (Inter-Wing Hackathon 2026) এর জন্য Group 5-এর **অনুশীলন রিপো**।
এখানে আমরা শুধু Git, Pull Request, GitHub Actions আর Vercel auto deploy অনুশীলন করি।
**এটি হ্যাকাথনের প্রকল্প নয়।** আসল প্রকল্পের রিপো অফিসিয়াল সমস্যা প্রকাশের পর (২৩ ডিসেম্বর রাত ১১টা) নতুন করে খোলা হবে।

## প্রযুক্তি

React + Vite, Tailwind CSS v4, Vitest, GitHub Actions, Vercel.

## নিজের কম্পিউটারে চালানো

```bash
git clone https://github.com/tariful-hoque-dev/g5-practice.git
cd g5-practice
npm install
npm run dev      # http://localhost:5173
npm test         # Vitest
```

## অনুশীলন: নিজের নাম যোগ করে Pull Request দিন

১. রিপোর মালিক আপনাকে Collaborator হিসেবে যোগ করবেন; ইমেইলে আসা invitation গ্রহণ করুন।
২. নিজের ব্রাঞ্চ খুলুন:

```bash
git checkout -b add/your-name
```

৩. `src/lib/members.js` ফাইলে তালিকার শেষে নিজের নাম এক লাইনে যোগ করুন।
৪. সেভ করে পাঠান:

```bash
git add src/lib/members.js
git commit -m "feat: add <your name> to practice roll call"
git push -u origin add/your-name
```

৫. GitHub-এ **Compare & pull request** → **Create pull request**।
৬. সবুজ টিক (GitHub Actions টেস্ট) আসার পর একজন রিভিউ করে **Merge** করবেন।
৭. merge-এর ১–২ মিনিট পর লাইভ লিংকে আপনার নাম দেখা যাবে, আর নিচের "সর্বশেষ ডিপ্লয়" সময় বদলে যাবে।

একই ফাইলে একসাথে কয়েকজন লিখলে **merge conflict** হতে পারে। এটাও অনুশীলনের অংশ: `git pull origin main` করে conflict ঠিক করে আবার push করুন।

## নিয়ম

- `.env` ফাইল, API key বা পাসওয়ার্ড কখনো commit করবেন না। উদাহরণের জন্য `.env.example` আছে।
- `main` ব্রাঞ্চে সরাসরি push নয়; সবসময় ব্রাঞ্চ + Pull Request।
- Commit বার্তা ছোট ও স্পষ্ট: `feat:`, `fix:`, `docs:`।
