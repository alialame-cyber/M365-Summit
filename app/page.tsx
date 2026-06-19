import Image from "next/image"
import { EntryForm } from "@/components/entry-form"
import { Card, CardContent } from "@/components/ui/card"
import { Ticket, Calendar, MapPin } from "lucide-react"

export default function Page() {
  return (
    <main className="relative min-h-dvh overflow-hidden">
      {/* Subtle accent glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 size-[36rem] -translate-x-1/2 rounded-full bg-primary/15 blur-3xl"
      />

      <div className="relative mx-auto flex min-h-dvh max-w-5xl flex-col px-5 py-8 sm:px-8">
        {/* Header logos */}
        <header className="flex flex-wrap items-center justify-between gap-6">
          <Image
            src="/cyberarmor-logo.png"
            alt="CyberArmor"
            width={220}
            height={48}
            className="h-9 w-auto sm:h-10"
            priority
          />
          <Image
            src="/mm365-logo.png"
            alt="Vancouver Microsoft 365 Summit"
            width={220}
            height={88}
            className="h-12 w-auto sm:h-14"
            priority
          />
        </header>

        <div className="grid flex-1 items-center gap-10 py-10 lg:grid-cols-2 lg:gap-14 lg:py-16">
          {/* Left: pitch */}
          <section className="flex flex-col gap-6">
            <span className="inline-flex w-fit items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
              <Ticket className="size-4" aria-hidden="true" />
              Sponsor Giveaway
            </span>

            <h1 className="text-balance text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
              Win a ticket to the{" "}
              <span className="text-primary">Vancouver M365 Summit 2026</span>
            </h1>

            <p className="max-w-md text-pretty text-lg text-muted-foreground leading-relaxed">
              CyberArmor is proud to sponsor the Vancouver Microsoft 365 Summit. We&apos;re giving
              away 2 tickets — one each to 2 lucky winners. Enter for your chance to join the
              region&apos;s top Microsoft 365 and security professionals.
            </p>

            <ul className="flex flex-col gap-3 text-sm">
              <li className="flex items-center gap-3 text-card-foreground">
                <Calendar className="size-5 shrink-0 text-primary" aria-hidden="true" />
                Vancouver Microsoft 365 Summit — 2026
              </li>
              <li className="flex items-center gap-3 text-card-foreground">
                <MapPin className="size-5 shrink-0 text-primary" aria-hidden="true" />
                Vancouver, British Columbia
              </li>
              <li className="flex items-center gap-3 text-card-foreground">
                <Ticket className="size-5 shrink-0 text-primary" aria-hidden="true" />
                2 winners — 1 ticket each
              </li>
            </ul>

            <div className="max-w-md rounded-lg border border-border/60 bg-card/50 p-5">
              <h2 className="text-sm font-semibold text-card-foreground">About the Summit</h2>
              <p className="mt-2 text-pretty text-sm text-muted-foreground leading-relaxed">
                The Vancouver Microsoft 365 Summit brings together IT pros, developers, and
                security leaders for a packed day of expert sessions on Microsoft 365, Copilot,
                Azure, and modern security. It&apos;s a great chance to learn, network, and level
                up alongside the local Microsoft community.
              </p>
            </div>
          </section>

          {/* Right: form */}
          <section>
            <Card className="border-border/80 bg-card/80 shadow-xl backdrop-blur">
              <CardContent className="p-6 sm:p-8">
                <div className="mb-6">
                  <h2 className="text-xl font-semibold text-card-foreground">Enter to win</h2>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Fill in your details below. Work email required.
                  </p>
                </div>
                <EntryForm />
              </CardContent>
            </Card>
          </section>
        </div>

        <footer className="flex flex-col items-center gap-3 border-t border-border/60 pt-6 text-center text-sm text-muted-foreground">
          <p>Brought to you by CyberArmor — proud sponsor of the Vancouver Microsoft 365 Summit 2026.</p>
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            <a
              href="https://cyberarmor.tech"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-primary transition-colors hover:text-primary/80"
            >
              cyberarmor.tech
            </a>
            <a
              href="https://vancouver365summit.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-primary transition-colors hover:text-primary/80"
            >
              vancouver365summit.com
            </a>
          </div>
        </footer>
      </div>
    </main>
  )
}
