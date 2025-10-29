"use client";

import React from "react";
import {
  Activity,
  ArrowLeft,
  Leaf,
  Droplets,
  Wind,
  Sun,
  Clock,
  Brain,
  Heart,
  Flower2,
  ShieldAlert,
  ChevronRight,
  Phone,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function FrailtyKomplementaerPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white text-slate-800">
      {/* Header */}
      <header className="sticky top-0 z-40 backdrop-blur bg-white/70 border-b">
        <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2 text-slate-900 font-semibold">
            <Activity className="h-5 w-5" aria-hidden />
            <span>Frailty · Behandlung · Komplementärmedizin</span>
          </div>
          <Button variant="secondary" className="rounded-2xl" asChild>
            <a href="/frailty"><ArrowLeft className="h-4 w-4 mr-1" /> Zur Frailty-Seite</a>
          </Button>
        </div>
      </header>

      {/* Hero */}
      <section className="mx-auto max-w-6xl px-4 pt-10 pb-8 md:pt-16 md:pb-14">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h1 className="text-3xl md:text-4xl font-semibold tracking-tight text-slate-900">
              Komplementäre Ansätze zur Regeneration und Resilienz
            </h1>
            <p className="mt-4 text-slate-600 leading-relaxed">
              Komplementärmedizin unterstützt das Behandlungskonzept bei Frailty über körperlich-mentale
              Balance, vegetative Regulation und entzündungshemmende Effekte.  
              Sie wirkt ergänzend zu Training, Ernährung und medizinischer Therapie.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button className="rounded-2xl" asChild>
                <a href="#verfahren">Verfahren</a>
              </Button>
              <Button variant="secondary" className="rounded-2xl" asChild>
                <a href="#hinweise">Sicherheit & Hinweise</a>
              </Button>
            </div>
          </div>

          {/* Symbol Cards */}
          <div className="grid grid-cols-2 gap-4">
            {[
              { icon: <Droplets className="h-5 w-5" />, title: "Balneologie", text: "Thermal- und Heilbäder fördern Kreislauf, Muskeltonus und vegetative Balance." },
              { icon: <Wind className="h-5 w-5" />, title: "Climatotherapie", text: "Dosierte Reizexposition an See oder Hochgebirge stärkt Anpassungsfähigkeit." },
              { icon: <Clock className="h-5 w-5" />, title: "Chronotherapie", text: "Regelmäßige Schlaf- und Lichtzeiten stabilisieren circadiane Rhythmen." },
              { icon: <Flower2 className="h-5 w-5" />, title: "Mind-Body", text: "Atem-, Achtsamkeits- und Entspannungsverfahren senken Stress- und Schmerzlevel." },
            ].map((k, i) => (
              <Card key={i} className="rounded-2xl shadow-sm">
                <CardContent className="p-5">
                  <div className="flex items-center gap-2 text-slate-900 font-medium">{k.icon}{k.title}</div>
                  <p className="text-sm text-slate-600 mt-1">{k.text}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Verfahren */}
      <section id="verfahren" className="mx-auto max-w-6xl px-4 py-10">
        <h2 className="text-2xl font-semibold text-slate-900">Komplementärmedizinische Verfahren</h2>
        <div className="mt-4 grid md:grid-cols-2 gap-4">
          {/* Balneologie */}
          <Card className="rounded-2xl shadow-sm">
            <CardContent className="p-5">
              <div className="flex items-center gap-2 text-slate-900 font-medium">
                <Droplets className="h-5 w-5" /> Balneologie
              </div>
              <p className="text-sm text-slate-600 mt-1">
                Anwendungen mit Thermalwasser, CO₂- oder Solebädern verbessern die
                periphere Durchblutung, Gelenkbeweglichkeit und Muskelentspannung.
                <br />Empfohlen: 2–3 Bäder/Woche (34–36 °C, 15–20 min). 
              </p>
            </CardContent>
          </Card>

          {/* Climatotherapie */}
          <Card className="rounded-2xl shadow-sm">
            <CardContent className="p-5">
              <div className="flex items-center gap-2 text-slate-900 font-medium">
                <Wind className="h-5 w-5" /> Climatotherapie
              </div>
              <p className="text-sm text-slate-600 mt-1">
                Luft- und Temperaturreize aktivieren thermoregulatorische Reflexe,
                stabilisieren Kreislauf und stärken Immunkompetenz.  
                <br />Kuraufenthalte oder ambulante Reiztherapie in Reha-Kliniken sinnvoll.
              </p>
            </CardContent>
          </Card>

          {/* Chronotherapie */}
          <Card className="rounded-2xl shadow-sm">
            <CardContent className="p-5">
              <div className="flex items-center gap-2 text-slate-900 font-medium">
                <Clock className="h-5 w-5" /> Chronotherapie
              </div>
              <p className="text-sm text-slate-600 mt-1">
                Zirkadiane Synchronisation (feste Schlafenszeiten, Lichttherapie 2 000–10 000 Lux am Morgen)
                verbessert Schlafqualität, Stimmung und Leistungsfähigkeit.
              </p>
            </CardContent>
          </Card>

          {/* Mind-Body */}
          <Card className="rounded-2xl shadow-sm">
            <CardContent className="p-5">
              <div className="flex items-center gap-2 text-slate-900 font-medium">
                <Flower2 className="h-5 w-5" /> Mind-Body-Therapien
              </div>
              <p className="text-sm text-slate-600 mt-1">
                Yoga, Atemübungen, PMR, Qi-Gong oder Achtsamkeitstraining reduzieren Cortisol und verbessern
                HRV, Schmerz- und Fatigue-Wahrnehmung.  
                <br />Regelmäßig 10–30 min/Tag empfohlen.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Sicherheit & Hinweise */}
      <section id="hinweise" className="mx-auto max-w-6xl px-4 py-10">
        <h2 className="text-2xl font-semibold text-slate-900">Sicherheit & ärztliche Hinweise</h2>
        <div className="mt-4 grid md:grid-cols-2 gap-4">
          {/* Sicherheit */}
          <Card className="rounded-2xl shadow-sm">
            <CardContent className="p-5">
              <div className="flex items-center gap-2 font-medium text-slate-900">
                <ShieldAlert className="h-5 w-5" /> Kontraindikationen
              </div>
              <ul className="mt-2 text-sm text-slate-700 list-disc pl-5 space-y-1">
                <li>Akute Infekte, Fieber, offene Wunden (Balneologie)</li>
                <li>Instabile Herz- oder Kreislaufverhältnisse (Climatotherapie)</li>
                <li>Unbehandelte Schlafapnoe, bipolare Phasen (Chronotherapie)</li>
                <li>Psychotische Zustände (Achtsamkeitstraining vermeiden)</li>
              </ul>
            </CardContent>
          </Card>

          {/* Hinweise */}
          <Card className="rounded-2xl shadow-sm">
            <CardContent className="p-5">
              <p className="font-medium text-slate-900">Empfehlungen zur Umsetzung</p>
              <ul className="mt-2 text-sm text-slate-700 list-disc pl-5 space-y-1">
                <li>Kombination mit Training & Ernährung erhöht Nachhaltigkeit.</li>
                <li>Regelmäßigkeit entscheidender als Intensität (3–5×/W).</li>
                <li>Subjektives Wohlbefinden und Schlafqualität dokumentieren.</li>
                <li>Schrittweise Einführung bei eingeschränkter Belastbarkeit.</li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-6xl px-4 py-12">
        <Card className="rounded-2xl shadow-sm">
          <CardContent className="p-6 md:p-8">
            <div className="flex flex-col md:flex-row items-start md:items-center gap-4 md:gap-6">
              <div className="flex-1">
                <h2 className="text-2xl font-semibold text-slate-900">
                  Komplementärmedizinische Beratung vereinbaren
                </h2>
                <p className="mt-2 text-slate-600">
                  Wir integrieren bewährte Natur-, Reiz- und Entspannungsverfahren in Ihr individuelles
                  Frailty-Behandlungsprogramm.
                </p>
              </div>
              <div className="flex gap-3">
                <Button className="rounded-2xl" asChild>
                  <a href="tel:+491234567890"><Phone className="h-4 w-4 mr-1" /> Anrufen</a>
                </Button>
                <Button variant="secondary" className="rounded-2xl" asChild>
                  <a href="#">Online anfragen <ChevronRight className="h-4 w-4 ml-1" /></a>
                </Button>
              </div>
            </div>
            <p className="mt-3 text-xs text-slate-500">
              Datenschutz: Ihre Angaben werden vertraulich behandelt. Keine Weitergabe an Dritte.
            </p>
          </CardContent>
        </Card>
      </section>

      {/* Footer */}
      <footer className="border-t py-8">
        <div className="mx-auto max-w-6xl px-4 text-sm text-slate-500 flex flex-col md:flex-row gap-2 md:gap-6 justify-between">
          <p>© {new Date().getFullYear()} Frailty-Info · Komplementärmedizin.</p>
          <div className="flex gap-4">
            <a href="/frailty" className="hover:text-slate-700">Frailty</a>
            <a href="#verfahren" className="hover:text-slate-700">Verfahren</a>
            <a href="#hinweise" className="hover:text-slate-700">Sicherheit</a>
          </div>
        </div>
      </footer>
    </div>
  );
}