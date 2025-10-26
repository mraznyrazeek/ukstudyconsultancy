// app/privacy/page.tsx
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy | Genesis Education Consultancy",
  description:
    "How Genesis Education Consultancy collects, uses and protects your personal information under UK GDPR.",
};

const UPDATED = "18 Oct 2025";

export default function PrivacyPage() {
  return (
    <main className="relative min-h-screen bg-slate-50">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-24 -left-24 h-72 w-72 rounded-full bg-gradient-to-br from-blue-500/25 to-indigo-500/25 blur-3xl" />
        <div className="absolute -bottom-24 -right-24 h-80 w-80 rounded-full bg-cyan-400/20 blur-3xl" />
      </div>

      <section className="relative border-b border-slate-200/70 bg-white/70 backdrop-blur-sm">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-12">
          <div className="flex items-start justify-between gap-6">
            <div>
              <p className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-blue-50 to-indigo-50 px-3 py-1 text-[11px] font-medium text-blue-700 ring-1 ring-blue-200/60">
                <span className="h-1.5 w-1.5 rounded-full bg-blue-600" />
                UK GDPR aligned
              </p>
              <h1 className="mt-3 text-4xl font-semibold tracking-tight text-slate-900">
                Privacy{" "}
                <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                  Policy
                </span>
              </h1>
              <p className="mt-2 max-w-2xl text-sm text-slate-600">
                We treat your information with care while helping you research, apply and enrol at UK universities.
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
              <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-slate-500">
                On this page
              </p>
              <ul className="space-y-1.5 text-sm">
                {[
                  ["who-we-are", "Who we are"],
                  ["data-we-collect", "What data we collect"],
                  ["collection", "How we collect it"],
                  ["lawful-bases", "Why we use your data"],
                  ["sharing", "Who we share it with"],
                  ["transfers", "International transfers"],
                  ["retention", "How long we keep it"],
                  ["rights", "Your rights"],
                  ["security", "Security"],
                  ["children", "Children"],
                  ["cookies", "Cookies"],
                  ["changes", "Changes"],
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

          <div className="space-y-8">
            <Card id="who-we-are" title="Who we are">
              <p>
                <strong>Genesis Education Consultancy</strong> (“we”, “us”, “our”) provides student advisory services to help applicants research, apply and enrol at UK universities. We are the <strong>data controller</strong> under the UK GDPR and Data Protection Act 2018.
              </p>

              <div className="mt-5 grid items-stretch gap-3 sm:grid-cols-3">
                <Badge label="Address">
                  Suite 2.01, Uxbridge House, 460 Uxbridge Road, Hayes, London UB4 0SD, United Kingdom
                </Badge>

                <Badge label="Email">
                  <a
                    href="mailto:genesiseduconsultltd@gmail.com"
                    className="underline underline-offset-2 break-all"
                  >
                    genesiseduconsultltd@gmail.com
                  </a>
                </Badge>

                <Badge label="Phone">
                  <a href="tel:+447586985000" className="underline underline-offset-2 break-all">
                    +44 75 8698 5000
                  </a>
                </Badge>
              </div>
            </Card>

            <Card id="data-we-collect" title="What data we collect">
              <List>
                <li><strong>Contact:</strong> name, email, phone/WhatsApp.</li>
                <li><strong>Academic profile:</strong> study level, course interests, grades, English test scores.</li>
                <li><strong>Application materials:</strong> CV, SOP/Personal Statement, references, CAS documents.</li>
                <li><strong>Immigration (if applicable):</strong> passport details, UKVI/visa history, credibility interview notes.</li>
                <li><strong>Marketing preferences</strong> and communication logs.</li>
                <li><strong>Website data:</strong> cookies, IP, device and usage info (see Cookies).</li>
              </List>
            </Card>

            <Card id="collection" title="How we collect it">
              <List>
                <li>Website forms (e.g., “Book a free consultation”).</li>
                <li>Messaging apps/calls you initiate and advisory sessions.</li>
              </List>
            </Card>

            <Card id="lawful-bases" title="Why we use your data (lawful bases)">
              <List>
                <li>Respond to enquiries and provide consultations (<em>consent / legitimate interests</em>).</li>
                <li>Advise on courses and prepare applications (<em>contract / legitimate interests</em>).</li>
                <li>Submit or support applications with UK universities we <strong>recruit for</strong> (<em>consent / legitimate interests</em>).</li>
                <li>Prepare visa applications and meet UKVI requirements (<em>contract / legal obligation</em>).</li>
                <li>Improve services and prevent abuse (<em>legitimate interests</em>).</li>
                <li>Marketing only if you opt in (<em>consent</em>).</li>
              </List>
            </Card>

            <Card id="sharing" title="Who we share it with">
              <p className="mb-3">We share only what’s necessary, when relevant to your case:</p>
              <List>
                <li>UK universities we <strong>recruit for</strong> (we do not claim collaboration/contract/tie-ups).</li>
                <li>English test providers, credential evaluators, scholarship bodies (if required).</li>
                <li>UKVI or authorised immigration partners (if you ask us to support a visa application).</li>
              </List>
              <Callout>We do <strong>not</strong> sell your data.</Callout>
            </Card>

            <Card id="transfers" title="International transfers">
              <p>
                Where recipients are outside the UK, we use UK-approved Standard Contractual Clauses or other safeguards to protect your information.
              </p>
            </Card>

            <Card id="retention" title="How long we keep it">
              <List>
                <li>Enquiries that don’t proceed: up to <strong>24 months</strong>.</li>
                <li>Clients / visa support: typically up to <strong>6 years</strong> for legal/record-keeping.</li>
              </List>
            </Card>

            <Card id="rights" title="Your rights">
              <p>
                You can access, correct, delete, restrict or object to processing, and withdraw consent at any time. You may also request data portability. Contact{" "}
                <a className="underline underline-offset-2 break-all" href="mailto:genesiseduconsultltd@gmail.com">genesiseduconsultltd@gmail.com</a>.
              </p>
            </Card>

            <Card id="security" title="Security">
              <p>We use appropriate technical and organisational measures (encryption in transit, access controls, least-privilege, staff confidentiality).</p>
            </Card>

            <Card id="children" title="Children">
              <p>Our services are intended for individuals aged <strong>16+</strong>. Where needed, we will seek parental/guardian consent.</p>
            </Card>

            <Card id="cookies" title="Cookies">
              <p>
                We use essential cookies for site functionality and (with consent) analytics to improve performance.
                Manage preferences via <em>Cookie settings</em> in the footer. See{" "}
                <Link href="/cookies" className="underline underline-offset-2">Cookies</Link> for details.
              </p>
            </Card>

            <Card id="changes" title="Changes">
              <p>We may update this policy and post the new date at the top. Where appropriate, we’ll notify you of material changes.</p>
            </Card>

            <Card id="contact" title="Contact">
              <p>
                Genesis Education Consultancy — Suite 2.01, Uxbridge House, 460 Uxbridge Road, Hayes, London UB4 0SD, United Kingdom
                <br />
                Email:{" "}
                <a className="underline underline-offset-2 break-all" href="mailto:genesiseduconsultltd@gmail.com">
                  genesiseduconsultltd@gmail.com
                </a>{" "}
                · Phone:{" "}
                <a className="underline underline-offset-2 break-all" href="tel:+447586985000">
                  +44 75 8698 5000
                </a>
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

function Badge({
  label,
  children,
  className = "",
}: {
  label: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`h-full rounded-xl border border-slate-200 bg-white/70 px-3 py-2 shadow-sm backdrop-blur ${className}`}
    >
      <div className="text-[11px] uppercase tracking-wide text-slate-500">{label}</div>
      <div className="mt-0.5 text-slate-900 break-words [overflow-wrap:anywhere]">
        {children}
      </div>
    </div>
  );
}

function List({ children }: { children: React.ReactNode }) {
  return <ul className="list-disc pl-5 space-y-1.5">{children}</ul>;
}

function Callout({ children }: { children: React.ReactNode }) {
  return (
    <div className="mt-4 rounded-xl border border-blue-200 bg-blue-50/70 px-3 py-2 text-[14px] text-blue-900">
      {children}
    </div>
  );
}
