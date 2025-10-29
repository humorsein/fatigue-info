"use client";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <main className="min-h-[60vh] bg-gradient-to-b from-slate-50 to-white">
      <section className="mx-auto max-w-5xl px-4 py-16">
        <h1 className="text-3xl md:text-4xl font-semibold text-slate-900">
          Patienten-Infos
        </h1>
        <p className="mt-3 text-slate-600">
          Wählen Sie ein Thema:
        </p>

        <div className="mt-6 grid sm:grid-cols-2 gap-4">
          <Card className="rounded-2xl shadow-sm">
            <CardContent className="p-6">
              <h2 className="text-xl font-semibold text-slate-900">Fatigue</h2>
              <p className="text-sm text-slate-600 mt-1">
                Symptome, Abklärung, Behandlung – kompakt erklärt.
              </p>
              <div className="mt-4">
                <Button asChild className="rounded-2xl"><a href="/fatigue">Zur Fatigue-Seite</a></Button>
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-2xl shadow-sm">
            <CardContent className="p-6">
              <h2 className="text-xl font-semibold text-slate-900">Frailty</h2>
              <p className="text-sm text-slate-600 mt-1">
                Gebrechlichkeit früh erkennen & gezielt verbessern.
              </p>
              <div className="mt-4">
                <Button asChild variant="secondary" className="rounded-2xl"><a href="/frailty">Zur Frailty-Seite</a></Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </main>
  );
}