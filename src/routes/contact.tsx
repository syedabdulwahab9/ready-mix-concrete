import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, MapPin } from "lucide-react";
import fleet from "@/assets/fleet.jpg";
import { PageHero, Eyebrow } from "@/components/site/PageHero";
import { contact, locationUrl, mailHref, mixDesign, mixGrades, pageHead, supplyTerms, telHref } from "@/lib/site";

export const Route = createFileRoute("/contact")({
  head: () => pageHead("Contact Us", "Contact Shree Rama Ready Mix Concrete for quotes, grade advice and delivery scheduling. Find our plant on Google Maps."),
  component: Contact,
});

const checklist = ["Concrete grade (e.g. M20, M25)", "Approximate quantity in cubic metres", "Site location and access details", "Preferred pour date and time", "Whether a concrete pump is needed"];

const label = "flex items-center gap-3 font-display text-lg font-bold tracking-tight text-primary";
const value = "grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 font-display text-xl font-semibold text-primary transition-colors hover:text-accent md:text-2xl";

function Contact() {
  return (
    <>
      <PageHero eyebrow="Contact Us" title="Let's plan your next pour." text="Reach out for a quote, grade advice or to schedule a delivery." image={fleet} />
      <section className="container-x grid gap-10 py-16 md:py-20 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
        <div>
          <Eyebrow>Talk to us</Eyebrow>
          <h2 className="mt-4 text-[clamp(1.75rem,4vw,2.5rem)] font-bold leading-tight tracking-tight text-primary">Call or write to our sales team.</h2>
          <p className="mt-4 max-w-md leading-[1.75] text-muted-foreground">Tap a number to call us straight away, or tap the email address to write to us. We reply with a quote, grade advice or a delivery time.</p>
        </div>
        <dl className="divide-y divide-border border-y border-border">
          <div className="grid gap-4 py-7 sm:grid-cols-[11rem_1fr]">
            <dt className={label}><span className="h-5 w-0.5 bg-accent" />Call us</dt>
            <dd className="grid gap-3">
              {contact.phones.map((p) => (
                <a key={p} href={telHref(p)} aria-label={`Call ${p}`} className={`${value} group`}>
                  <span className="whitespace-nowrap">{p}</span>
                  <span className="btn btn-sm btn-dark shrink-0">Call <ArrowRight className="size-3.5" /></span>
                </a>
              ))}
            </dd>
          </div>
          <div className="grid gap-4 py-7 sm:grid-cols-[11rem_1fr]">
            <dt className={label}><span className="h-5 w-0.5 bg-accent" />Email us</dt>
            <dd>
              <a href={mailHref} aria-label={`Email ${contact.email}`} className={`${value} group`}>
                <span className="min-w-0 break-all">{contact.email}</span>
                <span className="btn btn-sm btn-outline shrink-0">Email <ArrowRight className="size-3.5" /></span>
              </a>
            </dd>
          </div>
          <div className="grid gap-4 py-7 sm:grid-cols-[11rem_1fr]">
            <dt className={label}><span className="h-5 w-0.5 bg-accent" />Working hours</dt>
            <dd className="text-lg text-foreground">{contact.hours}</dd>
          </div>
        </dl>
      </section>
      <section className="container-x grid gap-5 lg:grid-cols-2">
        <div className="rounded-[2.5rem] bg-gradient-brand p-10 text-primary-foreground md:p-14">
          <MapPin className="size-10 text-accent" />
          <h2 className="mt-4 text-3xl font-bold">Visit our plant</h2>
          <p className="mt-3 opacity-85">Open our location in Google Maps for directions to the Shree Rama batching plant.</p>
          <a href={locationUrl} target="_blank" rel="noopener noreferrer" className="btn btn-accent mt-8">Open in Google Maps <ArrowUpRight className="size-4" /></a>
        </div>
        <div className="card-soft p-10 md:p-14">
          <Eyebrow>For a fast quote</Eyebrow>
          <h2 className="mt-4 text-3xl font-bold text-primary">Keep these details ready</h2>
          <ul className="mt-6 grid gap-3">
            {checklist.map((c, i) => <li key={c} className="flex items-center gap-4"><span className="grid size-8 shrink-0 place-items-center rounded-full bg-primary text-sm font-bold text-primary-foreground">{i + 1}</span>{c}</li>)}
          </ul>
        </div>
      </section>
      <section className="container-x mt-16 grid gap-10 md:mt-20 lg:grid-cols-[1.6fr_1fr] lg:gap-14">
        <div className="min-w-0">
          <Eyebrow>What goes into your quote</Eyebrow>
          <h2 className="mt-4 text-3xl font-bold text-primary">Our mix for each grade</h2>
          <p className="mt-3 max-w-xl leading-[1.75] text-muted-foreground">Every quotation states the exact mix we supply. Quantities are in kilograms for one cubic metre of concrete.</p>
          <div className="mt-6 overflow-x-auto rounded-2xl border border-border">
            <table className="w-full min-w-[34rem] text-left text-sm">
              <thead className="bg-primary text-primary-foreground">
                <tr>
                  <th scope="col" className="px-4 py-3 font-semibold">Material</th>
                  {mixGrades.map((g) => <th key={g} scope="col" className="px-3 py-3 text-right font-semibold">{g}</th>)}
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {mixDesign.map((row) => (
                  <tr key={row.material} className="odd:bg-muted/40">
                    <th scope="row" className="px-4 py-3 font-medium text-primary">{row.material}</th>
                    {row.values.map((v, i) => <td key={mixGrades[i]} className="px-3 py-3 text-right tabular-nums">{v}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <div className="card-soft self-start p-10">
          <Eyebrow>Good to know</Eyebrow>
          <h2 className="mt-4 text-2xl font-bold text-primary">Supply terms</h2>
          <ul className="mt-6 grid gap-4">
            {supplyTerms.map((t) => <li key={t} className="flex gap-3 leading-relaxed"><span className="mt-2 size-2 shrink-0 rounded-full bg-accent" />{t}</li>)}
          </ul>
        </div>
      </section>
    </>
  );
}
