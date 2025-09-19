import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function Index() {
  return (
    <div>
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-cyan-100 via-white to-indigo-100" />
        <div className="container py-20 md:py-28 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full bg-accent/60 px-3 py-1 text-xs font-semibold text-accent-foreground ring-1 ring-inset ring-accent/50">
              Your mental wellness companion
            </p>
            <h1 className="mt-4 text-4xl md:text-5xl font-extrabold tracking-tight">
              Vinside: Understand, track, and improve your mental health
            </h1>
            <p className="mt-4 text-muted-foreground text-lg">
              Take clinically-backed assessments like PHQ-9, chat with a
              supportive bot, explore curated resources, and visualize your
              well-being over time.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a href="/survey">
                <Button size="lg">Start PHQ-9</Button>
              </a>
              <a href="/resources">
                <Button size="lg" variant="secondary">
                  Explore Resources
                </Button>
              </a>
            </div>
            <div className="mt-6 text-xs text-muted-foreground">
              Private by default. Your data never leaves your browser.
            </div>
          </div>
          <div className="relative">
            <div className="absolute -top-8 -left-8 h-28 w-28 rounded-full bg-cyan-200/60 blur-2xl" />
            <div className="absolute -bottom-8 -right-8 h-28 w-28 rounded-full bg-indigo-200/60 blur-2xl" />
            <div className="relative grid gap-4">
              <Card className="shadow-lg">
                <CardContent className="p-6">
                  <div className="text-sm font-semibold text-muted-foreground">
                    Assessment
                  </div>
                  <div className="mt-1 text-xl font-bold">PHQ-9 Survey</div>
                  <div className="mt-2 h-2 w-full rounded-full bg-secondary" />
                  <div className="mt-3 text-sm text-muted-foreground">
                    Track your mood with a 9-question checklist
                  </div>
                </CardContent>
              </Card>
              <div className="grid grid-cols-2 gap-4">
                <Card className="shadow-md">
                  <CardContent className="p-5">
                    <div className="text-sm font-semibold text-muted-foreground">
                      Chat
                    </div>
                    <div className="mt-1 font-bold">Supportive Bot</div>
                    <div className="mt-2 h-10 w-full rounded-md bg-gradient-to-r from-cyan-400/30 to-indigo-400/30" />
                  </CardContent>
                </Card>
                <Card className="shadow-md">
                  <CardContent className="p-5">
                    <div className="text-sm font-semibold text-muted-foreground">
                      Dashboard
                    </div>
                    <div className="mt-1 font-bold">Progress</div>
                    <div className="mt-2 h-10 w-full rounded-md bg-gradient-to-r from-indigo-400/30 to-cyan-400/30" />
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="container py-16">
        <div className="grid md:grid-cols-3 gap-6">
          <Feature
            title="Evidence-based"
            desc="Built around the clinically-validated PHQ-9 questionnaire."
          />
          <Feature
            title="Gentle support"
            desc="A simple chat to help you reflect and feel heard."
          />
          <Feature
            title="Clarity over time"
            desc="Charts and trends to visualize your well-being journey."
          />
        </div>
      </section>
    </div>
  );
}

function Feature({ title, desc }: { title: string; desc: string }) {
  return (
    <Card className="bg-card/60">
      <CardContent className="p-6">
        <div className="h-10 w-10 rounded-md bg-gradient-to-br from-cyan-500 to-indigo-500" />
        <h3 className="mt-4 text-lg font-semibold">{title}</h3>
        <p className="mt-1 text-muted-foreground">{desc}</p>
      </CardContent>
    </Card>
  );
}
