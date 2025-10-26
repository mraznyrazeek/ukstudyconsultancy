
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Terms of Service | Genesis Education Consultancy",
  description:
    "Terms governing the use of our website and student advisory services.",
};

const UPDATED = "18 Oct 2025";

export default function TermsPage() {
  return (
    <main className="relative min-h-screen bg-slate-50">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-28 right-1/3 h-72 w-72 rounded-full bg-gradient-to-br from-indigo-500/25 to-blue-500/25 blur-3xl" />
        <div className="absolute -bottom-24 left-1/4 h-80 w-80 rounded-full bg-cyan-400/20 blur-3xl" />
      </div>

      <section className="relative border-b border-slate-200/70 bg-white/70 backdrop-blur-sm">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-12">
          <div className="flex items-start justify-between gap-6">
            <div>
              <p className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-blue-50 to-indigo-50 px-3 py-1 text-[11px] font-medium text-blue-700 ring-1 ring-blue-200/60">
                Transparent & student-first
              </p>
              <h1 className="mt-3 text-4xl font-semibold tracking-tight text-slate-900">
                Terms of <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">Service</span>
              </h1>
              <p className="mt-2 max-w-2xl text-sm text-slate-600">
                Understand how you can use this website and how we provide our advisory services.
              </p>
            </div>
            <span className="inline-flex items-center rounded-full border border-slate-200 bg-white/70 px-3 py-1 text-xs text-slate-700 shadow-sm">
              Last updated: {UPDATED}
            </span>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="relative mx-auto max-w-6xl px-4 sm:px-6 py-10">
        <div className="grid gap-8 lg:grid-cols-[270px,1fr]">
          <aside className="lg:sticky lg:top-24 self-start">
            <nav
              aria-label="On this page"
              className="rounded-2xl border border-slate-200 bg-white/80 p-4 shadow-sm backdrop-blur"
            >
              <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-slate-500">On this page</p>
              <ul className="space-y-1.5 text-sm">
                {[
                  ["about", "1. About us"],
                  ["services", "2. Our services"],
                  ["noguarantees", "3. No guarantees"],
                  ["responsibilities", "4. Your responsibilities"],
                  ["fees", "5. Fees"],
                  ["communications", "6. Communications & consent"],
                  ["website", "7. Website use"],
                  ["termination", "10. Termination"],
                  ["dataprotection", "11. Data protection"],
                  ["law", "12. Governing law"],
                  ["contact", "Contact"],
                ].map(([id, label]) => (
                  <li key={id}>
                    <a
                      href={`#${id}`}
                      className="group flex items-center gap-2 rounded-md px-2 py-1.5 text-slate-700 hover:bg-slate-50 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400/60"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-slate-300 group-hover:bg-blue-500" />
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </aside>

          {/* Main */}
          <div className="space-y-8">
            <Card id="about" title="1. About us">
              <p>
                Genesis Education Consultancy (“we”, “us”) provides advisory and recruitment services to prospective students seeking admission to UK universities.
              </p>
            </Card>

            <Card id="services" title="2. Our services">
              <p>
                We offer course matching, application planning, SOP/CV editing, scholarship guidance, <strong>CAS &amp; credibility interview prep</strong>, and <strong>UKVI visa support</strong> on request. We <strong>recruit for a range of UK universities</strong>; we do not represent that we have collaborations/contracts/tie-ups unless explicitly stated by the university.
              </p>
            </Card>

            <Card id="noguarantees" title="3. No guarantees">
              <p>Admission decisions, scholarships, CAS and visa outcomes are made by universities and authorities. We cannot guarantee offers, CAS or visas.</p>
            </Card>

            <Card id="responsibilities" title="4. Your responsibilities">
              <List>
                <li>Provide accurate, complete and lawful information and documents.</li>
                <li>Notify us promptly of any changes relevant to your case.</li>
                <li>Follow timelines and deadlines set by universities/UKVI.</li>
                <li>Ensure you meet eligibility and financial requirements.</li>
              </List>
            </Card>

            <Card id="fees" title="5. Fees">
              <p>
                Consultations are free. Any payable services or disbursements (e.g., couriering) will be shared in writing before you commit. University application fees, tests, visa and IHS fees are your responsibility.
              </p>
            </Card>

            <Card id="communications" title="6. Communications & consent">
              <p>
                By submitting our forms, you authorise us to contact you about your enquiry by email, phone or messaging. We may also send marketing communications; you can opt out anytime.
              </p>
            </Card>

            <Card id="website" title="7. Website use">
              <p>Content is for general information. Don’t misuse the site. Third-party links are provided for convenience; we’re not responsible for their content.</p>
            </Card>

            <Card id="termination" title="8. Termination">
              <p>We may decline/stop services if information is false, incomplete or unlawful, or if cooperation ceases. You may stop using our services at any time.</p>
            </Card>

            <Card id="dataprotection" title="9. Data protection">
              <p>
                We handle personal data as described in our{" "}
                <Link href="/privacy" className="underline underline-offset-2">Privacy Policy</Link>, which forms part of these Terms.
              </p>
            </Card>

            <Card id="law" title="10. Governing law">
              <p>These Terms are governed by the laws of England and Wales. Courts of England and Wales have exclusive jurisdiction.</p>
            </Card>

            <Card id="contact" title="Contact">
              <p>
                Email: <a className="underline underline-offset-2" href="mailto:genesiseduconsultltd@gmail.com">genesiseduconsultltd@gmail.com</a> · Phone: <a className="underline underline-offset-2" href="tel:+447586985000">+44 75 8698 5000</a>
              </p>
            </Card>
          </div>
        </div>
      </section>
    </main>
  );
}


function Card({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      className="scroll-mt-28 rounded-2xl border border-slate-200/80 bg-white/80 p-6 shadow-[0_12px_30px_-20px_rgba(2,6,23,0.4)] backdrop-blur"
    >
      <h2 className="text-xl font-semibold text-slate-900">{title}</h2>
      <div className="mt-3 text-[15px] leading-7 text-slate-700">{children}</div>
    </section>
  );
}

function List({ children }: { children: React.ReactNode }) {
  return <ul className="list-disc pl-5 space-y-1.5">{children}</ul>;
}
