import { useEffect, useRef, useState, type FormEvent } from "react";

/** Optional: paste a form-service URL (e.g. Formspree) to receive applications by email/dashboard.
 *  While empty, submitting opens a pre-filled email to ADMISSIONS_EMAIL instead. */
const FORM_ENDPOINT = "";
const ADMISSIONS_EMAIL = "hello@cedarfield.edu.ng";

const classes: Record<string, string[]> = {
  nursery: ["Nursery 1", "Nursery 2", "Reception"],
  primary: ["Primary 1", "Primary 2", "Primary 3", "Primary 4", "Primary 5", "Primary 6"],
  secondary: ["JSS 1", "JSS 2", "JSS 3", "SS 1", "SS 2", "SS 3"],
};
const field = "mt-1.5 w-full rounded-xl border border-[#173a2d]/20 bg-white px-4 py-3 text-base outline-none transition focus:border-[#173a2d] focus:ring-2 focus:ring-[#e9b949]/60 sm:text-sm";

const categories = [
  {
    key: "nursery", number: "01", label: "Nursery", age: "Ages 2–5",
    blurb: "A play-based start for our youngest learners.",
    documents: ["Child’s birth certificate (copy)", "Immunisation / health record", "4 recent passport photographs", "Parent or guardian’s valid ID", "Emergency contact and pick-up person details"],
    expect: "A gentle, friendly play session with our early years team. There is no written test.",
    entry: "Children should be at least 2 years old by the start of term.",
  },
  {
    key: "primary", number: "02", label: "Primary", age: "Ages 5–11",
    blurb: "Strong foundations in literacy, numeracy and character.",
    documents: ["Child’s birth certificate (copy)", "Last two terms’ report cards from the previous school", "Transfer or leaving letter (for returning-from-school applicants)", "Immunisation / health record", "4 recent passport photographs", "Parent or guardian’s valid ID"],
    expect: "A short, relaxed assessment in English and Mathematics, plus a brief chat with the class teacher.",
    entry: "Children should be at least 5 years old to join Primary 1. Older applicants join by assessment.",
  },
  {
    key: "secondary", number: "03", label: "Secondary", age: "Ages 11–17",
    blurb: "Rigorous academics and leadership for the years ahead.",
    documents: ["Child’s birth certificate (copy)", "Primary school leaving certificate or last two terms’ reports", "Transfer or leaving letter from the previous school", "Medical report and immunisation record", "4 recent passport photographs", "Parent or guardian’s valid ID"],
    expect: "An entrance assessment covering English, Mathematics and general reasoning, followed by a short interview.",
    entry: "Students typically join in JSS 1 at around age 11. Other entry points depend on available places.",
  },
];

const steps = ["Choose your child’s stage and review the requirements", "Contact admissions or book a school tour", "Submit your documents and attend the assessment", "Receive your admission decision and complete enrolment"];

export default function Apply() {
  const [selected, setSelected] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const [done, setDone] = useState<Record<string, boolean>>({});
  const panel = useRef<HTMLDivElement>(null);
  const cat = categories.find((c) => c.key === selected);

  const choose = (key: string) => {
    setSelected(key);
    setDone({});
    setTimeout(() => panel.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 80);
  };

  return (
    <main className="px-5 pb-24 pt-40 md:px-10 md:pb-32 md:pt-48">
      <div className="mx-auto max-w-[1240px]">
        <div data-anim="left" className="max-w-3xl">
          <p className="eyebrow">Admissions 2026/27</p>
          <h1 className="section-title mt-5">Begin your journey. <em>Choose a stage.</em></h1>
          <p className="mt-6 text-lg leading-8 text-[#476258]">Select the stage your child is applying for and we’ll show you exactly what to prepare.</p>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {categories.map((c, i) => (
            <div key={c.key} data-anim={i === 0 ? "left" : i === 2 ? "right" : "up"}>
              <button onClick={() => choose(c.key)} aria-pressed={selected === c.key}
                className={`h-full w-full rounded-[1.75rem] border bg-white p-7 text-left transition duration-300 hover:-translate-y-1 hover:border-[#173a2d] hover:shadow-xl md:p-8 ${selected === c.key ? "border-[#e9b949] ring-2 ring-[#e9b949] shadow-xl" : "border-[#173a2d]/15"}`}>
                <div className="flex items-center justify-between text-xs font-bold"><span className="text-[#9a7650]">{c.number}</span><span className="rounded-full border border-[#173a2d]/20 px-3 py-1 uppercase tracking-widest">{c.age}</span></div>
                <h2 className="mt-14 font-serif text-4xl">{c.label}</h2>
                <p className="mt-3 text-sm leading-6 text-[#61766e]">{c.blurb}</p>
                <span className="mt-8 inline-flex items-center gap-2 text-sm font-bold">{selected === c.key ? "Viewing requirements ✓" : "View requirements →"}</span>
              </button>
            </div>
          ))}
        </div>

        <div ref={panel} className="scroll-mt-32">
          {cat && (
            <div key={cat.key} className="slide-in-right mt-10 grid gap-8 rounded-[2rem] bg-[#e8eadf] p-6 md:p-12 lg:grid-cols-[1.1fr_0.9fr]">
              <div>
                <p className="eyebrow">{cat.label} · {cat.age}</p>
                <h3 className="mt-3 font-serif text-3xl md:text-4xl">What you’ll need to apply</h3>
                <p className="mt-3 text-sm leading-6 text-[#526a61]">{cat.entry}</p>
                <ul className="mt-6 space-y-3">
                  {cat.documents.map((d) => (
                    <li key={d}>
                      <button onClick={() => setDone({ ...done, [d]: !done[d] })} className="flex w-full items-start gap-3 rounded-xl bg-white p-4 text-left text-sm transition hover:shadow-md" aria-pressed={!!done[d]}>
                        <span className={`mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full border text-[11px] ${done[d] ? "border-[#173a2d] bg-[#173a2d] text-white" : "border-[#173a2d]/30"}`}>{done[d] ? "✓" : ""}</span>
                        <span className={done[d] ? "text-[#173a2d]/50 line-through" : ""}>{d}</span>
                      </button>
                    </li>
                  ))}
                </ul>
                <p className="mt-4 text-xs text-[#61766e]">Tap an item to tick it off as you prepare it.</p>
              </div>
              <div className="space-y-5">
                <div className="rounded-2xl bg-[#173a2d] p-6 text-white">
                  <h4 className="font-serif text-xl">What to expect</h4>
                  <p className="mt-3 text-sm leading-6 text-white/70">{cat.expect}</p>
                </div>
                <div className="rounded-2xl bg-white p-6">
                  <h4 className="font-serif text-xl">How it works</h4>
                  <ol className="mt-4 space-y-3">
                    {steps.map((s, i) => (<li key={s} className="flex gap-3 text-sm leading-6"><span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[#e9b949] text-xs font-bold">{i + 1}</span>{s}</li>))}
                  </ol>
                </div>
                <button onClick={() => setOpen(true)} className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#e9b949] px-6 py-4 text-sm font-bold text-[#173a2d] transition hover:bg-[#f4cb63]">Continue to application →</button>
              </div>
            </div>
          )}
        </div>
      </div>
      {cat && open && <ApplicationModal key={cat.key} label={cat.label} stage={cat.key} age={cat.age} onClose={() => setOpen(false)} />}
    </main>
  );
}

const Field = ({ name, label: l, type = "text", required = true, placeholder }: { name: string; label: string; type?: string; required?: boolean; placeholder?: string }) => (
  <label className="block text-sm font-semibold">{l}{required && <span className="text-[#9a7650]"> *</span>}
    <input name={name} type={type} required={required} placeholder={placeholder} className={field} />
  </label>
);

function ApplicationModal({ label, stage, age, onClose }: { label: string; stage: string; age: string; onClose: () => void }) {
  const [status, setStatus] = useState<"form" | "sending" | "done" | "error">("form");

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => { window.removeEventListener("keydown", onKey); document.body.style.overflow = prev; };
  }, [onClose]);

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget).entries()) as Record<string, string>;
    if (!FORM_ENDPOINT) {
      const body = Object.entries(data).map(([k, v]) => `${k}: ${v}`).join("\n");
      window.location.href = `mailto:${ADMISSIONS_EMAIL}?subject=${encodeURIComponent(`${label} application: ${data["Child's full name"]}`)}&body=${encodeURIComponent(body)}`;
      setStatus("done");
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch(FORM_ENDPOINT, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(data) });
      setStatus(res.ok ? "done" : "error");
    } catch { setStatus("error"); }
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-end justify-center bg-[#0b241c]/70 backdrop-blur-sm sm:items-center sm:p-6" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div role="dialog" aria-modal="true" aria-label={`${label} application form`} className="modal-in flex max-h-[94dvh] w-full max-w-2xl flex-col overflow-hidden rounded-t-[2rem] bg-[#f7f4ec] shadow-2xl sm:max-h-[90dvh] sm:rounded-[2rem]">
        <div className="flex items-start justify-between gap-4 border-b border-[#173a2d]/10 px-6 py-5 md:px-8">
          <div><p className="eyebrow">{label} · {age}</p><h3 className="mt-1 font-serif text-2xl md:text-3xl">Application form</h3></div>
          <button onClick={onClose} aria-label="Close form" className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-[#173a2d]/20 text-lg transition hover:bg-[#173a2d] hover:text-white">✕</button>
        </div>

        {status === "done" ? (
          <div className="overflow-y-auto px-6 py-14 text-center md:px-8">
            <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-[#173a2d] text-2xl text-[#e9b949]">✓</div>
            <h4 className="mt-6 font-serif text-3xl">{FORM_ENDPOINT ? "Application received" : "Almost done"}</h4>
            <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-[#526a61]">{FORM_ENDPOINT ? "Thank you. Our admissions team will contact you shortly with the next steps." : "Your email app has opened with your details filled in. Press send to complete your application."}</p>
            <button onClick={onClose} className="mt-8 rounded-full bg-[#e9b949] px-8 py-4 text-sm font-bold text-[#173a2d]">Close</button>
          </div>
        ) : (
          <form onSubmit={submit} className="space-y-8 overflow-y-auto px-6 py-6 md:px-8">
            <fieldset className="space-y-4">
              <legend className="font-serif text-xl">Child’s details</legend>
              <input type="hidden" name="Stage" value={label} />
              <Field name="Child's full name" label="Full name" />
              <div className="grid gap-4 sm:grid-cols-2">
                <Field name="Date of birth" label="Date of birth" type="date" />
                <label className="block text-sm font-semibold">Gender <span className="text-[#9a7650]">*</span>
                  <select name="Gender" required defaultValue="" className={field}><option value="" disabled>Select</option><option>Female</option><option>Male</option></select>
                </label>
              </div>
              <label className="block text-sm font-semibold">Class applying for <span className="text-[#9a7650]">*</span>
                <select name="Class applying for" required defaultValue="" className={field}><option value="" disabled>Select class</option>{classes[stage].map((c) => <option key={c}>{c}</option>)}</select>
              </label>
              <Field name="Previous school" label="Previous school (if any)" required={false} />
            </fieldset>

            <fieldset className="space-y-4">
              <legend className="font-serif text-xl">Parent or guardian</legend>
              <Field name="Parent/guardian name" label="Full name" />
              <div className="grid gap-4 sm:grid-cols-2">
                <Field name="Relationship" label="Relationship to child" placeholder="e.g. Mother" />
                <Field name="Phone" label="Phone number" type="tel" placeholder="+234…" />
              </div>
              <Field name="Email" label="Email address" type="email" />
              <Field name="Home address" label="Home address" />
            </fieldset>

            <fieldset className="space-y-4">
              <legend className="font-serif text-xl">Anything else?</legend>
              <label className="block text-sm font-semibold">Health, learning or other needs we should know about
                <textarea name="Additional notes" rows={3} className={field} />
              </label>
              <label className="flex items-start gap-3 text-sm leading-6"><input type="checkbox" required className="mt-1.5 h-4 w-4 accent-[#173a2d]" />I confirm the information provided is correct and agree to be contacted by the school about this application.</label>
            </fieldset>

            {status === "error" && <p role="alert" className="rounded-xl bg-red-50 p-4 text-sm text-red-700">Something went wrong sending your application. Please check your connection and try again.</p>}
            <div className="sticky bottom-0 -mx-6 border-t border-[#173a2d]/10 bg-[#f7f4ec] px-6 py-4 md:-mx-8 md:px-8">
              <button disabled={status === "sending"} className="w-full rounded-full bg-[#e9b949] px-6 py-4 text-sm font-bold text-[#173a2d] transition hover:bg-[#f4cb63] disabled:opacity-60">{status === "sending" ? "Sending…" : "Submit application"}</button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
