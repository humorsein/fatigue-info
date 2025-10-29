"use client";

import React from "react";
import {
  Activity,
  ArrowLeft,
  Apple,
  Beef,
  Fish,
  Egg,
  Milk,
  Salad,
  Wheat,
  UtensilsCrossed,
  ClipboardCheck,
  FlaskConical,
  ShieldAlert,
  ChevronRight,
  Phone,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function FrailtyErnaehrungPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white text-slate-800">
      {/* Header */}
      <header className="sticky top-0 z-40 backdrop-blur bg-white/70 border-b">
        <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2 text-slate-900 font-semibold">
            <Activity className="h-5 w-5" aria-hidden />
            <span>Frailty · Behandlung · Ernährung</span>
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
              Ernährung bei Frailty: Protein, Energie & Mikronährstoffe
            </h1>
            <p className="mt-4 text-slate-600 leading-relaxed">
              Ziel ist der Erhalt/Aufbau von Muskelmasse, Kraft und Leistungsfähigkeit.
              Wir kombinieren ausreichende Energiezufuhr, hochwertige Proteine (auf Mahlzeiten verteilt)
              und bedarfsgerechte Supplemente – abgestimmt auf Laborwerte und Verträglichkeit.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button className="rounded-2xl" asChild>
                <a href="#ziele">Zu den Ernährungszielen</a>
              </Button>
              <Button variant="secondary" className="rounded-2xl" asChild>
                <a href="#plan">Beispiel-Tagesplan</a>
              </Button>
            </div>
          </div>

          {/* Kacheln */}
          <div className="grid grid-cols-2 gap-4">
            <Card className="rounded-2xl shadow-sm">
              <CardContent className="p-5">
                <div className="flex items-center gap-2 text-slate-900 font-medium">
                  <ClipboardCheck className="h-5 w-5" /> Ziele
                </div>
                <p className="text-sm text-slate-600 mt-1">
                  1.2–1.5 g Protein/kg/Tag, 25–30 g pro Mahlzeit, ausreichende Energie.
                </p>
              </CardContent>
            </Card>
            <Card className="rounded-2xl shadow-sm">
              <CardContent className="p-5">
                <div className="flex items-center gap-2 text-slate-900 font-medium">
                  <FlaskConical className="h-5 w-5" /> Labor
                </div>
                <p className="text-sm text-slate-600 mt-1">
                  BB, Albumin, Ferritin/TSAT, B12, Vit-D, TSH – Therapie anpassen.
                </p>
              </CardContent>
            </Card>
            <Card className="rounded-2xl shadow-sm">
              <CardContent className="p-5">
                <div className="flex items-center gap-2 text-slate-900 font-medium">
                  <UtensilsCrossed className="h-5 w-5" /> Mahlzeiten
                </div>
                <p className="text-sm text-slate-600 mt-1">
                  3 proteinbetonte Hauptmahlzeiten + 1–2 Snacks, mediterrane Basis.
                </p>
              </CardContent>
            </Card>
            <Card className="rounded-2xl shadow-sm">
              <CardContent className="p-5">
                <div className="flex items-center gap-2 text-slate-900 font-medium">
                  <ShieldAlert className="h-5 w-5" /> Sicherheit
                </div>
                <p className="text-sm text-slate-600 mt-1">
                  Nierenfunktion, Medikamente, Unverträglichkeiten berücksichtigen.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Ziele */}
      <section id="ziele" className="mx-auto max-w-6xl px-4 py-10">
        <h2 className="text-2xl font-semibold text-slate-900">Konkrete Ziele</h2>
        <div className="mt-4 grid md:grid-cols-3 gap-4">
          {[
            { icon: <Apple className="h-5 w-5" />, title: "Proteinmenge", text: "1.2–1.5 g/kg/Tag (z. B. 70–90 g bei 60 kg). Bei Mangelernährung ggf. höher – ärztlich abklären." },
            { icon: <UtensilsCrossed className="h-5 w-5" />, title: "Verteilung", text: "25–30 g hochwertiges Protein pro Mahlzeit, zusätzlich 10–20 g snackbasiert." },
            { icon: <FlaskConical className="h-5 w-5" />, title: "Mikronährstoffe", text: "Vit-D (Ziel 30–50 ng/ml), B12, Eisenstatus, ggf. Omega-3; Substitution nach Labor & Leitlinie." },
          ].map((k, i) => (
            <Card key={i} className="rounded-2xl shadow-sm">
              <CardContent className="p-5">
                <div className="flex items-center gap-2 text-slate-900 font-medium">{k.icon}{k.title}</div>
                <p className="text-sm text-slate-600 mt-1">{k.text}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Proteinquellen */}
      <section className="mx-auto max-w-6xl px-4 py-10">
        <h2 className="text-2xl font-semibold text-slate-900">Hochwertige Proteinquellen</h2>
        <div className="mt-4 grid md:grid-cols-3 gap-4">
          {[
            { icon: <Beef className="h-5 w-5" />, title: "Fleisch/Geflügel", text: "Mager, gut gegart; Portionsgröße 100–150 g." },
            { icon: <Fish className="h-5 w-5" />, title: "Fisch", text: "2×/Woche; Lachs, Forelle, Makrele (Omega-3)." },
            { icon: <Egg className="h-5 w-5" />, title: "Eier", text: "1–2 pro Tag möglich (individuell, Lipide berücksichtigen)." },
            { icon: <Milk className="h-5 w-5" />, title: "Milchprodukte", text: "Quark, Joghurt, Käse; Laktose ggf. beachten." },
            { icon: <Wheat className="h-5 w-5" />, title: "Pflanzlich", text: "Tofu/Tempeh, Hülsenfrüchte, Nüsse/Saaten; Proteinqualität kombinieren." },
            { icon: <Salad className="h-5 w-5" />, title: "Beilagen smart", text: "Vollkorn, Gemüse, Olivenöl – mediterran, entzündungsarm." },
          ].map((q, i) => (
            <Card key={i} className="rounded-2xl shadow-sm">
              <CardContent className="p-5">
                <div className="flex items-center gap-2 text-slate-900 font-medium">{q.icon}{q.title}</div>
                <p className="text-sm text-slate-600 mt-1">{q.text}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Tagesplan */}
      <section id="plan" className="mx-auto max-w-6xl px-4 py-10">
        <h2 className="text-2xl font-semibold text-slate-900">Beispiel-Tagesplan (≈ 90 g Protein)</h2>
        <div className="mt-4 grid md:grid-cols-2 gap-4">
          <Card className="rounded-2xl shadow-sm">
            <CardContent className="p-5">
              <p className="font-medium text-slate-900">Frühstück</p>
              <p className="text-sm text-slate-600 mt-1">
                250 g Magerquark + Beeren + 1 EL Nüsse (≈ 35 g Protein)
              </p>
              <p className="font-medium text-slate-900 mt-3">Mittag</p>
              <p className="text-sm text-slate-600 mt-1">
                120 g Hähnchen/Tofu + Gemüse + Vollkorn (≈ 30 g)
              </p>
              <p className="font-medium text-slate-900 mt-3">Snack</p>
              <p className="text-sm text-slate-600 mt-1">
                200 g Skyr/Joghurt oder Shake (≈ 15–20 g)
              </p>
              <p className="font-medium text-slate-900 mt-3">Abend</p>
              <p className="text-sm text-slate-600 mt-1">
                2 Eier + Lachs/Thunfisch-Salat (≈ 20 g)
              </p>
            </CardContent>
          </Card>

          {/* Hinweise */}
          <Card className="rounded-2xl shadow-sm">
            <CardContent className="p-5">
              <p className="font-medium text-slate-900">Praktische Tipps</p>
              <ul className="mt-2 text-sm text-slate-700 list-disc pl-5 space-y-1">
                <li>Proteine über den Tag verteilen (Anabolismus maximieren).</li>
                <li>Bei Appetitmangel: Shakes/Suppen, Kaloriendichte erhöhen (Öl, Nüsse).</li>
                <li>Trinkmenge 1.5–2 L/Tag (falls keine Restriktion).</li>
                <li>Bei Zahnersatz/Schluckstörung: weiche, pürierbare Varianten.</li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Supplemente & Sicherheit */}
      <section className="mx-auto max-w-6xl px-4 py-10">
        <h2 className="text-2xl font-semibold text-slate-900">Supplemente & Sicherheit</h2>
        <div className="mt-4 grid md:grid-cols-2 gap-4">
          <Card className="rounded-2xl shadow-sm">
            <CardContent className="p-5">
              <p className="font-medium text-slate-900">Typische Supplemente (situativ)</p>
              <ul className="mt-2 text-sm text-slate-700 list-disc pl-5 space-y-1">
                <li>Vitamin D (Ziel 30–50 ng/ml), B12 (nach Holo-TC/B12), Eisen bei Mangel</li>
                <li>Omega-3 (EPA/DHA) bei geringer Fischzufuhr</li>
                <li>Leucin-reiche Proteine/EAAs bei niedriger Proteinzufuhr</li>
              </ul>
            </CardContent>
          </Card>
          <Card className="rounded-2xl shadow-sm">
            <CardContent className="p-5">
              <div className="flex items-center gap-2 text-slate-900 font-medium">
                <ShieldAlert className="h-5 w-5" /> Kontraindikationen/Checks
              </div>
              <ul className="mt-2 text-sm text-slate-700 list-disc pl-5 space-y-1">
                <li>Niereninsuffizienz (eGFR), Leberwerte, Herzinsuffizienz – Dosis anpassen</li>
                <li>Medikamente (z. B. Antikoagulanzien, Diuretika, Schilddrüse) beachten</li>
                <li>Allergien/Unverträglichkeiten (Laktose, Gluten, Fisch, Nüsse) berücksichtigen</li>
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
                <h2 className="text-2xl font-semibold text-slate-900">Individuelle Ernährungsberatung</h2>
                <p className="mt-2 text-slate-600">
                  Wir planen Proteinmenge, Mahlzeitenstruktur und Supplemente nach Ihren Zielen und Laborwerten.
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
              Datenschutz: Ihre Angaben werden vertraulich verarbeitet. Keine Weitergabe an Dritte.
            </p>
          </CardContent>
        </Card>
      </section>

      {/* Footer */}
      <footer className="border-t py-8">
        <div className="mx-auto max-w-6xl px-4 text-sm text-slate-500 flex flex-col md:flex-row gap-2 md:gap-6 justify-between">
          <p>© {new Date().getFullYear()} Frailty-Info · Ernährung.</p>
          <div className="flex gap-4">
            <a href="/frailty" className="hover:text-slate-700">Frailty</a>
            <a href="#ziele" className="hover:text-slate-700">Ziele</a>
            <a href="#plan" className="hover:text-slate-700">Tagesplan</a>
          </div>
        </div>
      </footer>
    </div>
  );
}