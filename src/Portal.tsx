import { useState } from "react";

type Role = "parent" | "student";
type View = "overview" | "results" | "attendance" | "fees" | "timetable" | "announcements";

type IconName =
  | "arrow"
  | "back"
  | "bell"
  | "book"
  | "calendar"
  | "card"
  | "check"
  | "chevron"
  | "clock"
  | "download"
  | "eye"
  | "file"
  | "grid"
  | "leaf"
  | "lock"
  | "logout"
  | "menu"
  | "trend"
  | "user"
  | "users";

function PortalIcon({ name, className = "h-5 w-5" }: { name: IconName; className?: string }) {
  const paths: Record<IconName, React.ReactNode> = {
    arrow: <><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></>,
    back: <><path d="m15 18-6-6 6-6" /><path d="M9 12h10" /></>,
    bell: <><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4" /></>,
    book: <><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" /><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2Z" /></>,
    calendar: <><path d="M8 2v4M16 2v4M3 10h18" /><rect x="3" y="4" width="18" height="18" rx="2" /></>,
    card: <><rect x="2" y="5" width="20" height="14" rx="2" /><path d="M2 10h20M6 15h4" /></>,
    check: <path d="m5 12 4 4L19 6" />,
    chevron: <path d="m9 18 6-6-6-6" />,
    clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
    download: <><path d="M12 3v12m-4-4 4 4 4-4" /><path d="M5 21h14" /></>,
    eye: <><path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12Z" /><circle cx="12" cy="12" r="2.5" /></>,
    file: <><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z" /><path d="M14 2v6h6M8 13h8M8 17h6" /></>,
    grid: <><rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" /><rect x="3" y="14" width="7" height="7" rx="1" /><rect x="14" y="14" width="7" height="7" rx="1" /></>,
    leaf: <><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 18 2 18 2c1 6-1 15-7 18Z" /><path d="M2 21c0-3 1.9-5.4 5-7" /></>,
    lock: <><rect x="4" y="10" width="16" height="11" rx="2" /><path d="M8 10V7a4 4 0 0 1 8 0v3" /></>,
    logout: <><path d="M10 17l5-5-5-5M15 12H3" /><path d="M14 3h5a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-5" /></>,
    menu: <><path d="M4 7h16M4 12h16M4 17h16" /></>,
    trend: <><path d="m3 17 6-6 4 4 8-8" /><path d="M15 7h6v6" /></>,
    user: <><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" /></>,
    users: <><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.9" /></>,
  };
  return <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>;
}

const navItems: { id: View; label: string; icon: IconName }[] = [
  { id: "overview", label: "Overview", icon: "grid" },
  { id: "results", label: "Results & reports", icon: "file" },
  { id: "attendance", label: "Attendance", icon: "calendar" },
  { id: "fees", label: "Fees & payments", icon: "card" },
  { id: "timetable", label: "Timetable", icon: "clock" },
  { id: "announcements", label: "Announcements", icon: "bell" },
];

const results = [
  { subject: "English Language", ca: 35, exam: 58, total: 93, grade: "A", remark: "Excellent" },
  { subject: "Mathematics", ca: 32, exam: 55, total: 87, grade: "A", remark: "Excellent" },
  { subject: "Basic Science", ca: 30, exam: 52, total: 82, grade: "A", remark: "Very good" },
  { subject: "Social Studies", ca: 31, exam: 48, total: 79, grade: "B", remark: "Very good" },
  { subject: "Computer Studies", ca: 36, exam: 56, total: 92, grade: "A", remark: "Excellent" },
  { subject: "French", ca: 29, exam: 45, total: 74, grade: "B", remark: "Good" },
];

const timetable = [
  { time: "8:00", mon: "Mathematics", tue: "English", wed: "Basic Science", thu: "Mathematics", fri: "Computer" },
  { time: "9:00", mon: "English", tue: "Social Studies", wed: "Mathematics", thu: "French", fri: "English" },
  { time: "10:00", mon: "Basic Science", tue: "Computer", wed: "English", thu: "Social Studies", fri: "Mathematics" },
  { time: "11:30", mon: "French", tue: "Mathematics", wed: "Civic Education", thu: "Basic Science", fri: "Creative Arts" },
  { time: "12:30", mon: "Social Studies", tue: "Creative Arts", wed: "Computer", thu: "English", fri: "P.H.E." },
];

function Login({ onLogin, onBack }: { onLogin: (role: Role) => void; onBack: () => void }) {
  const [role, setRole] = useState<Role>("parent");
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="page-enter min-h-screen bg-[#f3f1e9] text-[#173a2d]">
      <div className="grid min-h-screen lg:grid-cols-[1.05fr_0.95fr]">
        <section data-anim="left" className="relative hidden overflow-hidden bg-[#12382c] p-12 text-white lg:flex lg:flex-col lg:justify-between">
          <div className="absolute -right-44 -top-44 h-[34rem] w-[34rem] rounded-full border border-white/10" />
          <div className="absolute -right-20 -top-20 h-[22rem] w-[22rem] rounded-full border border-white/10" />
          <button onClick={onBack} className="relative flex w-fit items-center gap-3 text-sm font-semibold text-white/70 transition hover:text-white"><PortalIcon name="back" className="h-4 w-4" /> Back to school website</button>
          <div className="relative max-w-xl">
            <div className="mb-7 grid h-14 w-14 place-items-center rounded-full border border-[#e9b949] text-[#e9b949]"><PortalIcon name="leaf" className="h-8 w-8" /></div>
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#e9b949]">Cedarfield Connect</p>
            <h1 className="mt-5 font-serif text-[4.5rem] leading-[0.94] tracking-[-0.04em]">Your school day, all in one place.</h1>
            <p className="mt-7 max-w-md leading-7 text-white/60">Stay close to every milestone—from attendance and assessments to fee records and school updates.</p>
          </div>
          <div className="relative flex items-center gap-4 border-t border-white/10 pt-7 text-xs text-white/45"><PortalIcon name="lock" className="h-4 w-4 text-[#e9b949]" /> Secure access for Cedarfield families and students</div>
        </section>

        <section data-anim="right" className="flex items-center justify-center px-5 py-12 md:px-12">
          <div className="w-full max-w-md">
            <button onClick={onBack} className="mb-10 flex items-center gap-2 text-sm font-semibold text-[#61766e] lg:hidden"><PortalIcon name="back" className="h-4 w-4" /> School website</button>
            <div className="mb-9 flex items-center gap-3 lg:hidden"><span className="grid h-11 w-11 place-items-center rounded-full bg-[#173a2d] text-[#e9b949]"><PortalIcon name="leaf" /></span><span className="font-serif text-xl">CEDARFIELD</span></div>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#9a7650]">Welcome back</p>
            <h2 className="mt-3 font-serif text-4xl">Sign in to your portal</h2>
            <p className="mt-3 text-sm leading-6 text-[#6b7d76]">Select your portal and enter your Cedarfield account details.</p>

            <div className="mt-8 grid grid-cols-2 rounded-xl bg-[#e5e5dc] p-1.5">
              {(["parent", "student"] as Role[]).map((item) => (
                <button key={item} onClick={() => setRole(item)} className={`flex items-center justify-center gap-2 rounded-lg px-4 py-3 text-sm font-bold capitalize transition ${role === item ? "bg-white text-[#173a2d] shadow-sm" : "text-[#6b7d76]"}`}>
                  <PortalIcon name={item === "parent" ? "users" : "user"} className="h-4 w-4" /> {item}
                </button>
              ))}
            </div>

            <form onSubmit={(event) => { event.preventDefault(); onLogin(role); }} className="mt-7 space-y-5">
              <label className="block"><span className="mb-2 block text-xs font-bold">Email or {role === "parent" ? "phone number" : "student ID"}</span><input required defaultValue={role === "parent" ? "amaka.okafor@example.com" : "CFA/2022/0418"} className="w-full rounded-xl border border-[#173a2d]/15 bg-white px-4 py-3.5 text-sm outline-none transition focus:border-[#173a2d] focus:ring-2 focus:ring-[#173a2d]/10" /></label>
              <label className="block"><span className="mb-2 block text-xs font-bold">Password</span><div className="relative"><input required type={showPassword ? "text" : "password"} defaultValue="cedarfield" className="w-full rounded-xl border border-[#173a2d]/15 bg-white px-4 py-3.5 pr-12 text-sm outline-none transition focus:border-[#173a2d] focus:ring-2 focus:ring-[#173a2d]/10" /><button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-4 top-1/2 -translate-y-1/2 text-[#6b7d76]" aria-label="Toggle password visibility"><PortalIcon name="eye" className="h-4 w-4" /></button></div></label>
              <div className="flex items-center justify-between text-xs"><label className="flex items-center gap-2 text-[#61766e]"><input type="checkbox" className="accent-[#173a2d]" /> Remember me</label><button type="button" className="font-bold text-[#173a2d]">Forgot password?</button></div>
              <button className="flex w-full items-center justify-center gap-3 rounded-xl bg-[#173a2d] px-5 py-4 text-sm font-bold text-white transition hover:bg-[#245543]">Sign in securely <PortalIcon name="arrow" className="h-4 w-4" /></button>
            </form>
            <p className="mt-7 text-center text-xs leading-5 text-[#7d8d87]">Demo access is pre-filled. Your information is protected and only visible to authorised users.</p>
          </div>
        </section>
      </div>
    </div>
  );
}

function StatusPill({ children, tone = "green" }: { children: React.ReactNode; tone?: "green" | "gold" | "red" }) {
  const colors = tone === "green" ? "bg-[#e1f2e8] text-[#207047]" : tone === "gold" ? "bg-[#fbf0cf] text-[#8b6716]" : "bg-[#fbe4e1] text-[#a44336]";
  return <span className={`inline-flex rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide ${colors}`}>{children}</span>;
}

function Overview({ role }: { role: Role }) {
  return (
    <>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          ["trend", "Term average", "84.5%", "↑ 3.2% from last term", "green"],
          ["calendar", "Attendance", "96%", "52 of 54 school days", "green"],
          ["file", "Class position", "4th", "out of 32 students", "gold"],
          ["card", "Fee balance", "₦45,000", "Due 18 May 2026", "red"],
        ].map(([icon, label, value, note, tone]) => (
          <article key={label} className="rounded-2xl border border-[#173a2d]/10 bg-white p-5">
            <div className="flex items-start justify-between"><span className="grid h-10 w-10 place-items-center rounded-xl bg-[#edf0e8] text-[#173a2d]"><PortalIcon name={icon as IconName} className="h-5 w-5" /></span><span className={`h-2 w-2 rounded-full ${tone === "green" ? "bg-[#4aaa76]" : tone === "gold" ? "bg-[#e9b949]" : "bg-[#dd7669]"}`} /></div>
            <p className="mt-5 text-xs font-semibold text-[#7a8b84]">{label}</p>
            <strong className="mt-1 block font-serif text-3xl">{value}</strong>
            <p className="mt-2 text-[11px] text-[#8b9994]">{note}</p>
          </article>
        ))}
      </div>

      <div className="mt-5 grid gap-5 xl:grid-cols-[1.45fr_0.8fr]">
        <section className="rounded-2xl border border-[#173a2d]/10 bg-white p-5 md:p-6">
          <div className="flex items-center justify-between"><div><h3 className="font-serif text-xl">Academic performance</h3><p className="mt-1 text-xs text-[#80908a]">Average by subject · Second term</p></div><button className="text-xs font-bold text-[#173a2d]">View report</button></div>
          <div className="mt-7 space-y-4">
            {[["English", 93], ["Mathematics", 87], ["Basic Science", 82], ["Computer", 92], ["French", 74]].map(([subject, score]) => (
              <div key={subject}>
                <div className="mb-2 flex justify-between text-xs"><span className="font-semibold">{subject}</span><span className="font-bold">{score}%</span></div>
                <div className="h-2 overflow-hidden rounded-full bg-[#edf0e8]"><div className="h-full rounded-full bg-[#e9b949]" style={{ width: `${score}%` }} /></div>
              </div>
            ))}
          </div>
        </section>
        <section className="rounded-2xl bg-[#173a2d] p-6 text-white">
          <div className="flex items-center justify-between"><h3 className="font-serif text-xl">Today’s classes</h3><span className="text-[10px] font-bold uppercase tracking-wider text-[#e9b949]">Monday</span></div>
          <div className="mt-5 space-y-1">
            {[["08:00", "Mathematics", "Mrs. Nwankwo"], ["09:00", "English Language", "Mr. Obi"], ["10:00", "Basic Science", "Mrs. Eze"], ["11:30", "French", "Mme. Okoro"]].map(([time, subject, teacher], index) => (
              <div key={time} className={`flex items-center gap-4 rounded-xl p-3 ${index === 1 ? "bg-white/10" : ""}`}><span className="text-xs text-white/45">{time}</span><span className="h-8 w-px bg-white/15" /><div><strong className="block text-xs">{subject}</strong><span className="text-[10px] text-white/45">{teacher}</span></div>{index === 1 && <span className="ml-auto h-2 w-2 rounded-full bg-[#e9b949]" />}</div>
            ))}
          </div>
          <button className="mt-5 flex items-center gap-2 text-xs font-bold text-[#e9b949]">Full timetable <PortalIcon name="arrow" className="h-3.5 w-3.5" /></button>
        </section>
      </div>

      <section className="mt-5 rounded-2xl border border-[#173a2d]/10 bg-white p-5 md:p-6">
        <div className="flex items-center justify-between"><h3 className="font-serif text-xl">Latest announcements</h3><button className="text-xs font-bold">View all</button></div>
        <div className="mt-5 divide-y divide-[#173a2d]/10">
          {[
            ["Inter-house Sports Day", "Friday, 24 May · School sports field", "Events", "gold"],
            ["Second term report cards published", "Report cards are now available to view and download.", "Academic", "green"],
            [role === "parent" ? "Parent–teacher conference" : "Science project submission", role === "parent" ? "Booking opens Monday, 20 May." : "Projects are due on Thursday, 23 May.", role === "parent" ? "Parents" : "Class notice", "green"],
          ].map(([title, text, tag, tone]) => (
            <div key={title} className="flex items-start gap-4 py-4 first:pt-0 last:pb-0"><span className="mt-1 grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-[#edf0e8]"><PortalIcon name="bell" className="h-4 w-4" /></span><div className="min-w-0 flex-1"><div className="flex flex-wrap items-center gap-2"><h4 className="text-sm font-bold">{title}</h4><StatusPill tone={tone as "green" | "gold"}>{tag}</StatusPill></div><p className="mt-1 text-xs text-[#7a8b84]">{text}</p></div><PortalIcon name="chevron" className="mt-2 h-4 w-4 text-[#9aa7a2]" /></div>
          ))}
        </div>
      </section>
    </>
  );
}

function Results() {
  return (
    <section className="overflow-hidden rounded-2xl border border-[#173a2d]/10 bg-white">
      <div className="flex flex-col justify-between gap-4 border-b border-[#173a2d]/10 p-5 sm:flex-row sm:items-center md:p-6">
        <div><h3 className="font-serif text-xl">Second term result</h3><p className="mt-1 text-xs text-[#7a8b84]">2025/2026 academic session · JSS 2 Cedar</p></div>
        <button className="flex w-fit items-center gap-2 rounded-lg border border-[#173a2d]/15 px-4 py-2.5 text-xs font-bold"><PortalIcon name="download" className="h-4 w-4" /> Download report card</button>
      </div>
      <div className="grid grid-cols-3 gap-px bg-[#173a2d]/10">
        {[["84.5%", "Term average"], ["4th", "Class position"], ["Passed", "Overall status"]].map(([value, label]) => <div key={label} className="bg-[#f8f7f2] p-4 text-center md:p-6"><strong className="font-serif text-2xl md:text-3xl">{value}</strong><p className="mt-1 text-[10px] text-[#7a8b84] md:text-xs">{label}</p></div>)}
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[650px] text-left text-xs">
          <thead className="bg-[#f1f2ec] text-[10px] uppercase tracking-wider text-[#74857e]"><tr><th className="px-6 py-4">Subject</th><th>CA / 40</th><th>Exam / 60</th><th>Total</th><th>Grade</th><th>Remark</th></tr></thead>
          <tbody className="divide-y divide-[#173a2d]/8">{results.map((result) => <tr key={result.subject} className="hover:bg-[#faf9f5]"><td className="px-6 py-4 font-bold">{result.subject}</td><td>{result.ca}</td><td>{result.exam}</td><td className="font-bold">{result.total}</td><td><span className="grid h-7 w-7 place-items-center rounded-full bg-[#e1f2e8] font-bold text-[#207047]">{result.grade}</span></td><td className="text-[#74857e]">{result.remark}</td></tr>)}</tbody>
        </table>
      </div>
    </section>
  );
}

function Attendance() {
  const days = Array.from({ length: 31 }, (_, index) => index + 1);
  return (
    <div className="grid gap-5 xl:grid-cols-[1.4fr_0.7fr]">
      <section className="rounded-2xl border border-[#173a2d]/10 bg-white p-5 md:p-6">
        <div className="flex items-center justify-between"><div><h3 className="font-serif text-xl">Attendance calendar</h3><p className="mt-1 text-xs text-[#7a8b84]">May 2026</p></div><div className="flex gap-2"><button className="grid h-8 w-8 place-items-center rounded-lg border border-[#173a2d]/10">‹</button><button className="grid h-8 w-8 place-items-center rounded-lg border border-[#173a2d]/10">›</button></div></div>
        <div className="mt-6 grid grid-cols-7 gap-2 text-center">
          {["S", "M", "T", "W", "T", "F", "S"].map((day, index) => <span key={`${day}-${index}`} className="py-2 text-[10px] font-bold text-[#8a9993]">{day}</span>)}
          {Array.from({ length: 5 }).map((_, index) => <span key={`blank-${index}`} />)}
          {days.map((day) => {
            const absent = day === 15;
            const late = day === 8 || day === 21;
            const weekend = day % 7 === 4 || day % 7 === 5;
            return <span key={day} className={`grid aspect-square place-items-center rounded-lg text-xs font-semibold ${absent ? "bg-[#fbe4e1] text-[#a44336]" : late ? "bg-[#fbf0cf] text-[#8b6716]" : weekend ? "text-[#b8c0bd]" : "bg-[#e7f2e9] text-[#28724d]"}`}>{day}</span>;
          })}
        </div>
        <div className="mt-6 flex flex-wrap gap-5 border-t border-[#173a2d]/10 pt-5 text-[10px] text-[#73847d]">{[["bg-[#70b68b]", "Present"], ["bg-[#e9b949]", "Late"], ["bg-[#dd7669]", "Absent"], ["bg-[#d8ddda]", "No school"]].map(([color, label]) => <span key={label} className="flex items-center gap-2"><i className={`h-2 w-2 rounded-full ${color}`} />{label}</span>)}</div>
      </section>
      <div className="space-y-5">
        <section className="rounded-2xl bg-[#173a2d] p-6 text-white"><p className="text-xs text-white/55">Attendance rate</p><strong className="mt-2 block font-serif text-5xl">96%</strong><div className="mt-5 h-2 overflow-hidden rounded-full bg-white/10"><div className="h-full w-[96%] rounded-full bg-[#e9b949]" /></div><p className="mt-3 text-[11px] text-white/45">Excellent attendance this term</p></section>
        <section className="rounded-2xl border border-[#173a2d]/10 bg-white p-6"><h3 className="font-serif text-lg">Term summary</h3><div className="mt-5 space-y-4">{[["Days present", "52"], ["Days absent", "1"], ["Late arrivals", "2"], ["School days", "54"]].map(([label, value]) => <div key={label} className="flex justify-between border-b border-[#173a2d]/8 pb-3 text-xs last:border-0"><span className="text-[#74857e]">{label}</span><strong>{value}</strong></div>)}</div></section>
      </div>
    </div>
  );
}

function Fees() {
  return (
    <>
      <div className="grid gap-4 md:grid-cols-3">
        {[["Total fees", "₦385,000", "Second term"], ["Amount paid", "₦340,000", "88% paid"], ["Outstanding", "₦45,000", "Due 18 May"]].map(([label, value, note], index) => <div key={label} className={`rounded-2xl p-6 ${index === 2 ? "bg-[#e9b949]" : index === 1 ? "bg-[#173a2d] text-white" : "border border-[#173a2d]/10 bg-white"}`}><p className={`text-xs ${index === 1 ? "text-white/50" : "text-[#71827b]"}`}>{label}</p><strong className="mt-2 block font-serif text-3xl">{value}</strong><p className={`mt-3 text-[11px] ${index === 1 ? "text-white/45" : "text-[#71827b]"}`}>{note}</p></div>)}
      </div>
      <section className="mt-5 overflow-hidden rounded-2xl border border-[#173a2d]/10 bg-white">
        <div className="flex items-center justify-between p-6"><div><h3 className="font-serif text-xl">Payment history</h3><p className="mt-1 text-xs text-[#7a8b84]">Receipts and account activity</p></div><button className="rounded-lg bg-[#173a2d] px-4 py-2.5 text-xs font-bold text-white">Record payment</button></div>
        <div className="overflow-x-auto"><table className="w-full min-w-[620px] text-left text-xs"><thead className="bg-[#f1f2ec] text-[10px] uppercase tracking-wider text-[#74857e]"><tr><th className="px-6 py-4">Description</th><th>Date</th><th>Method</th><th>Amount</th><th>Status</th><th /></tr></thead><tbody className="divide-y divide-[#173a2d]/8">
          {[["Tuition fee · Instalment 2", "04 Apr 2026", "Bank transfer", "₦150,000"], ["Tuition fee · Instalment 1", "12 Jan 2026", "Card payment", "₦150,000"], ["Books & learning materials", "10 Jan 2026", "Bank transfer", "₦40,000"]].map((item) => <tr key={item[0]}><td className="px-6 py-5 font-bold">{item[0]}</td><td className="text-[#74857e]">{item[1]}</td><td>{item[2]}</td><td className="font-bold">{item[3]}</td><td><StatusPill>Paid</StatusPill></td><td><button aria-label="Download receipt"><PortalIcon name="download" className="h-4 w-4 text-[#74857e]" /></button></td></tr>)}
        </tbody></table></div>
      </section>
    </>
  );
}

function Timetable() {
  return (
    <section className="overflow-hidden rounded-2xl border border-[#173a2d]/10 bg-white">
      <div className="flex items-center justify-between p-6"><div><h3 className="font-serif text-xl">Weekly timetable</h3><p className="mt-1 text-xs text-[#7a8b84]">JSS 2 Cedar · Second term</p></div><button className="flex items-center gap-2 rounded-lg border border-[#173a2d]/15 px-3 py-2 text-xs font-bold"><PortalIcon name="download" className="h-4 w-4" /> Export</button></div>
      <div className="overflow-x-auto"><table className="w-full min-w-[800px] table-fixed text-left text-xs"><thead className="bg-[#173a2d] text-white"><tr><th className="w-24 px-5 py-4">Time</th>{["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"].map((day) => <th key={day} className="p-4">{day}</th>)}</tr></thead><tbody className="divide-y divide-[#173a2d]/8">{timetable.map((row, index) => <tr key={row.time} className={index === 2 ? "border-b-8 border-[#f3f1e9]" : ""}><td className="px-5 py-5 font-bold text-[#9a7650]">{row.time}</td>{[row.mon, row.tue, row.wed, row.thu, row.fri].map((subject, i) => <td key={`${subject}-${i}`} className="p-3"><div className={`rounded-lg p-3 font-semibold ${i === 0 ? "bg-[#e7f2e9]" : i === 1 ? "bg-[#fbf0cf]" : "bg-[#edf0e8]"}`}>{subject}<span className="mt-1 block text-[9px] font-normal text-[#7a8b84]">Room {12 + i}</span></div></td>)}</tr>)}</tbody></table></div>
    </section>
  );
}

function Announcements() {
  return (
    <div className="grid gap-5 lg:grid-cols-[1fr_280px]">
      <section className="space-y-3">
        {[
          ["Inter-house Sports Day", "The annual Inter-house Sports Day holds on Friday, 24 May at the school sports field. Students should arrive in their house colours by 7:30am.", "Events", "Today", "gold"],
          ["Second term report cards published", "Report cards for the second term are now available. Parents and students can view and download them from the Results page.", "Academic", "Yesterday", "green"],
          ["Parent–teacher conference", "Bookings for this term’s parent–teacher conference open on Monday, 20 May. Available time slots will appear in your portal.", "Parents", "14 May", "green"],
          ["Mid-term break reminder", "School will close for the mid-term break from Thursday, 30 May and resume on Monday, 3 June.", "General", "12 May", "gold"],
        ].map(([title, text, tag, date, tone], index) => <article key={title} className="rounded-2xl border border-[#173a2d]/10 bg-white p-5 md:p-6"><div className="flex items-start gap-4"><span className={`mt-1 grid h-10 w-10 shrink-0 place-items-center rounded-xl ${index === 0 ? "bg-[#fbf0cf] text-[#8b6716]" : "bg-[#edf0e8]"}`}><PortalIcon name="bell" className="h-5 w-5" /></span><div><div className="flex flex-wrap items-center gap-2"><StatusPill tone={tone as "green" | "gold"}>{tag}</StatusPill><span className="text-[10px] text-[#899791]">{date}</span></div><h3 className="mt-3 font-serif text-xl">{title}</h3><p className="mt-2 text-xs leading-6 text-[#70817a]">{text}</p></div></div></article>)}
      </section>
      <aside className="h-fit rounded-2xl bg-[#173a2d] p-6 text-white"><h3 className="font-serif text-xl">Stay informed</h3><p className="mt-3 text-xs leading-5 text-white/55">Official school notices are always published here. Check back regularly for updates.</p><div className="mt-6 border-t border-white/10 pt-5"><p className="text-[10px] font-bold uppercase tracking-wider text-[#e9b949]">This month</p><strong className="mt-2 block font-serif text-3xl">4</strong><span className="text-[11px] text-white/45">New announcements</span></div></aside>
    </div>
  );
}

function Dashboard({ role, onLogout }: { role: Role; onLogout: () => void }) {
  const [view, setView] = useState<View>("overview");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [child, setChild] = useState("Chidera");
  const titles: Record<View, [string, string]> = {
    overview: ["Good morning, Amaka", role === "parent" ? `Here’s what’s happening with ${child} today.` : "Here’s what’s happening at school today."],
    results: ["Results & report cards", "Review published academic results and performance."],
    attendance: ["Attendance", "A clear view of presence, absence and late arrivals."],
    fees: ["Fees & payments", "Track balances, payments and official receipts."],
    timetable: ["Class timetable", "The current weekly schedule for JSS 2 Cedar."],
    announcements: ["School announcements", "Important news and notices from Cedarfield Academy."],
  };

  const renderView = () => {
    if (view === "results") return <Results />;
    if (view === "attendance") return <Attendance />;
    if (view === "fees") return <Fees />;
    if (view === "timetable") return <Timetable />;
    if (view === "announcements") return <Announcements />;
    return <Overview role={role} />;
  };

  return (
    <div className="page-enter min-h-screen bg-[#f3f1e9] text-[#173a2d]">
      <aside className={`fixed inset-y-0 left-0 z-40 flex w-[270px] flex-col bg-[#12382c] p-5 text-white transition-transform lg:translate-x-0 ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}`}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3"><span className="grid h-10 w-10 place-items-center rounded-full border border-[#e9b949] text-[#e9b949]"><PortalIcon name="leaf" className="h-6 w-6" /></span><div><span className="block font-serif tracking-wide">CEDARFIELD</span><span className="block text-[7px] font-bold tracking-[.3em] text-[#e9b949]">CONNECT</span></div></div>
          <button onClick={() => setSidebarOpen(false)} className="lg:hidden">×</button>
        </div>
        {role === "parent" && <div className="mt-8">
          <p className="mb-2 px-1 text-[9px] font-bold uppercase tracking-[.16em] text-white/35">Viewing child</p>
          <button onClick={() => setChild(child === "Chidera" ? "Somto" : "Chidera")} className="flex w-full items-center gap-3 rounded-xl bg-white/10 p-3 text-left">
            <img src={child === "Chidera" ? "https://images.unsplash.com/photo-1503919545889-aef636e10ad4?auto=format&fit=crop&w=120&q=80" : "https://images.unsplash.com/photo-1594736797933-d0501ba2fe65?auto=format&fit=crop&w=120&q=80"} alt="" className="h-9 w-9 rounded-lg object-cover" />
            <span className="min-w-0 flex-1"><strong className="block text-xs">{child} Okafor</strong><span className="text-[9px] text-white/45">{child === "Chidera" ? "JSS 2 Cedar" : "Primary 4 Oak"}</span></span><span className="text-xs text-white/50">⌄</span>
          </button>
        </div>}
        <nav className={`${role === "student" ? "mt-10" : "mt-6"} space-y-1`}>
          {navItems.map((item) => <button key={item.id} onClick={() => { setView(item.id); setSidebarOpen(false); }} className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-xs font-semibold transition ${view === item.id ? "bg-[#e9b949] text-[#173a2d]" : "text-white/60 hover:bg-white/5 hover:text-white"}`}><PortalIcon name={item.icon} className="h-[18px] w-[18px]" />{item.label}{item.id === "announcements" && <span className={`ml-auto grid h-5 w-5 place-items-center rounded-full text-[9px] ${view === item.id ? "bg-[#173a2d] text-white" : "bg-[#e9b949] text-[#173a2d]"}`}>4</span>}</button>)}
        </nav>
        <div className="mt-auto border-t border-white/10 pt-4">
          <button className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-xs font-semibold text-white/55 hover:text-white"><PortalIcon name="user" className="h-[18px] w-[18px]" /> Account settings</button>
          <button onClick={onLogout} className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-xs font-semibold text-white/55 hover:text-white"><PortalIcon name="logout" className="h-[18px] w-[18px]" /> Sign out</button>
        </div>
      </aside>
      {sidebarOpen && <button aria-label="Close menu" className="fixed inset-0 z-30 bg-black/30 lg:hidden" onClick={() => setSidebarOpen(false)} />}

      <div className="lg:pl-[270px]">
        <header className="sticky top-0 z-20 flex h-[72px] items-center justify-between border-b border-[#173a2d]/10 bg-[#f3f1e9]/90 px-5 backdrop-blur-md md:px-8">
          <button onClick={() => setSidebarOpen(true)} className="grid h-10 w-10 place-items-center rounded-xl border border-[#173a2d]/10 lg:hidden"><PortalIcon name="menu" /></button>
          <div className="ml-auto flex items-center gap-3">
            <button className="relative grid h-10 w-10 place-items-center rounded-full bg-white"><PortalIcon name="bell" className="h-[18px] w-[18px]" /><span className="absolute right-2 top-2 h-2 w-2 rounded-full border-2 border-white bg-[#dd7669]" /></button>
            <span className="hidden h-8 w-px bg-[#173a2d]/10 sm:block" />
            <div className="hidden text-right sm:block"><strong className="block text-xs">{role === "parent" ? "Amaka Okafor" : "Chidera Okafor"}</strong><span className="text-[9px] font-semibold capitalize text-[#7a8b84]">{role} account</span></div>
            <div className="grid h-10 w-10 place-items-center rounded-full bg-[#d6bfa7] text-xs font-bold">{role === "parent" ? "AO" : "CO"}</div>
          </div>
        </header>

        <main className="mx-auto max-w-[1400px] p-5 md:p-8">
          <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div><p className="text-[10px] font-bold uppercase tracking-[.18em] text-[#9a7650]">{role === "parent" ? "Parent portal" : "Student portal"} · Monday, 18 May</p><h1 className="mt-2 font-serif text-3xl md:text-4xl">{view === "overview" && role === "student" ? "Good morning, Chidera" : titles[view][0]}</h1><p className="mt-2 text-xs text-[#71827b] md:text-sm">{titles[view][1]}</p></div>
            {view !== "overview" && <button onClick={() => setView("overview")} className="flex w-fit items-center gap-2 text-xs font-bold"><PortalIcon name="back" className="h-4 w-4" /> Back to overview</button>}
          </div>
          {renderView()}
        </main>
      </div>
    </div>
  );
}

export default function Portal({ onBack }: { onBack: () => void }) {
  const [role, setRole] = useState<Role | null>(null);
  if (!role) return <Login onLogin={setRole} onBack={onBack} />;
  return <Dashboard role={role} onLogout={() => setRole(null)} />;
}
