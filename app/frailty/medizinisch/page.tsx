"use client";

import React from "react";
import {
  Activity,
  ArrowLeft,
  Stethoscope,
  Pill,
  HeartPulse,
  FlaskConical,
  Thermometer,
  Bandage,
  ShieldAlert,
  ChevronRight,
  Phone,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";

export default function FrailtyMedizinischPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white text-slate-800">
      {/* Header */}
      <header className="sticky top-0 z-40 backdrop-blur bg-white/70 border-b">
        <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2 text-slate-900 font-semibold">
            <Activity className="h-5 w-5" aria-hidden />
            <span>Frailty · Behandlung · Medizinisch</span>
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
              Medizinische Basis: Risiken senken, Funktion sichern
            </h1>
            <p className="mt-4 text-slate-600 leading-relaxed">
              Wir beginnen mit einem strukturierten Medikamenten- und Risiko-Check (Orthostase, Sarkopenie,
              Multimorbidität). Ziel ist es, Stürze, Delir und Hospitalisierungen zu vermeiden und die
              körperliche Leistungsfähigkeit zu stabilisieren.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button className="rounded-2xl" asChild>
                <a href="#abklaerung">Zu Abklärung & Monitoring</a>
              </Button>
              <Button variant="secondary" className="rounded-2xl" asChild>
                <a href="#therapie">Therapiebausteine</a>
              </Button>
            </div>
          </div>

          {/* KPI Cards */}
          <div className="grid grid-cols-2 gap-4">
            <Card className="rounded-2xl shadow-sm">
              <CardContent className="p-5">
                <div className="flex items-center gap-2 text-slate-900 font-medium">
                  <Pill className="h-5 w-5" /> Polypharmazie
                </div>
                <p className="text-sm text-slate-600 mt-1">
                  Deprescribing nach Risiko/Nutzen, Anticholinergika & Sedativa reduzieren.
                </p>
              </CardContent>
            </Card>
            <Card className="rounded-2xl shadow-sm">
              <CardContent className="p-5">
                <div className="flex items-center gap-2 text-slate-900 font-medium">
                  <HeartPulse className="h-5 w-5" /> Orthostase
                </div>
                <p className="text-sm text-slate-600 mt-1">
                  Blutdruck-/Puls-Lagewechseltest, Flüssigkeit/Salz, Kompression, Medikation prüfen.
                </p>
              </CardContent>
            </Card>
            <Card className="rounded-2xl shadow-sm">
              <CardContent className="p-5">
                <div className="flex items-center gap-2 text-slate-900 font-medium">
                  <FlaskConical className="h-5 w-5" /> Labor
                </div>
                <p className="text-sm text-slate-600 mt-1">
                  BB, Albumin, Ferritin/TSAT, B12, Vit-D, TSH, eGFR – Therapie steuern.
                </p>
              </CardContent>
            </Card>
            <Card className="rounded-2xl shadow-sm">
              <CardContent className="p-5">
                <div className="flex items-center gap-2 text-slate-900 font-medium">
                  <Bandage className="h-5 w-5" /> Sarkopenie
                </div>
                <p className="text-sm text-slate-600 mt-1">
                  Grip-Strength, SPPB, Gangtempo; Training + Protein gezielt erhöhen.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Abklärung & Monitoring */}
      <section id="abklaerung" className="mx-auto max-w-6xl px-4 py-10">
        <h2 className="text-2xl font-semibold text-slate-900">Abklärung & Monitoring</h2>
        <div className="mt-4 grid md:grid-cols-2 gap-4">
          <Card className="rounded-2xl shadow-sm">
            <CardContent className="p-5">
              <p className="font-medium text-slate-900">Basismodule</p>
              <ul className="mt-2 text-sm text-slate-700 list-disc pl-5 space-y-1">
                <li>Medikationsreview (Interaktionen, Anticholinergika-Bürde, Sedativa, Hypotonie-Treiber)</li>
                <li>Orthostase-Test (RR/Puls liegend–stehend), Sturzrisiko-Screening</li>
                <li>Sarkopenie-Screening: Grip-Strength, SPPB, 4-m-Gang, Chair-Rise</li>
                <li>Labor: Blutbild, CRP, Albumin, Ferritin/TSAT, B12, Vitamin D, TSH, eGFR</li>
              </ul>
            </CardContent>
          </Card>

          <Card className="rounded-2xl shadow-sm">
            <CardContent className="p-5">
              <p className="font-medium text-slate-900">Weiterführend (situativ)</p>
              <ul className="mt-2 text-sm text-slate-700 list-disc pl-5 space-y-1">
                <li>EKG/24h-RR, HRV, Echo (bei kardialen Zeichen)</li>
                <li>Neurokognitive Tests (MoCA), Delir-/Depressionsscreening</li>
                <li>Dx-Bildgebung bei fokalen Defiziten/Red Flags</li>
                <li>Ernährungsassessment (BMI, Gewichtsverlauf, MNA-SF)</li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Therapiebausteine */}
      <section id="therapie" className="mx-auto max-w-6xl px-4 py-10">
        <h2 className="text-2xl font-semibold text-slate-900">Therapiebausteine (medizinisch)</h2>
        <div className="mt-4 grid md:grid-cols-3 gap-4">
          {[
            {
              icon: <Pill className="h-5 w-5" />,
              title: "Medikationsreview",
              text:
                "Deprescribing-Plan (BZD/Z-Drugs, starke Anticholinergika), Dosen prüfen, Tageszeiten optimieren.",
            },
            {
              icon: <HeartPulse className="h-5 w-5" />,
              title: "Orthostase-Management",
              text:
                "Flüssigkeit 1.5–2 L/d (falls erlaubt), Salz moderat, Kompressionsstrümpfe, langsames Aufstehen; Medikation anpassen.",
            },
            {
              icon: <Bandage className="h-5 w-5" />,
              title: "Sarkopenie",
              text:
                "Krafttraining Beine 2–3×/W, Protein 1.2–1.5 g/kg/d; Vitamin D/B12 nach Labor.",
            },
            {
              icon: <Thermometer className="h-5 w-5" />,
              title: "Schmerz/Spastik",
              text:
                "Paracetamol, ggf. NSAR kurz; bei neuropathisch z. B. niedrig-dos. Duloxetin/Gapabentinoide (individuell, Risiko/Nutzen).",
            },
            {
              icon: <FlaskConical className="h-5 w-5" />,
              title: "Schlaf",
              text:
                "Schlafhygiene, Chronotherapie, ggf. Melatonin; Sedativa vermeiden/reduzieren.",
            },
            {
              icon: <Stethoscope className="h-5 w-5" />,
              title: "Komorbiditäten",
              text:
                "Anämie, Hypothyreose, Mangelernährung, Depression behandeln; Gleichgewicht mit Trainingszielen halten.",
            },
          ].map((b, i) => (
            <Card key={i} className="rounded-2xl shadow-sm">
              <CardContent className="p-5">
                <div className="flex items-center gap-2 text-slate-900 font-medium">
                  {b.icon}
                  {b.title}
                </div>
                <p className="text-sm text-slate-600 mt-1">{b.text}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* FAQ */}
        <Accordion type="single" collapsible className="mt-4">
          <AccordionItem value="faq1">
            <AccordionTrigger className="text-left">Welche Medikamente sind häufig problematisch?</AccordionTrigger>
            <AccordionContent className="text-sm text-slate-700">
              Benzodiazepine/Z-Drugs, starke Anticholinergika, Opiate (Sturz/Delir-Risiko), blutdrucksenkende Kombinationen bei Orthostase.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="faq2">
            <AccordionTrigger className="text-left">Wie häufig kontrollieren?</AccordionTrigger>
            <AccordionContent className="text-sm text-slate-700">
              Initial alle 4–8 Wochen: SPPB, Gangtempo, Chair-Rise, RR/Orthostase, Labor nach Bedarf; danach in längeren Intervallen.
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </section>

      {/* Sicherheit */}
      <section className="mx-auto max-w-6xl px-4 py-10">
        <h2 className="text-2xl font-semibold text-slate-900">Sicherheit · Red Flags</h2>
        <div className="mt-4 grid md:grid-cols-2 gap-4">
          <Card className="rounded-2xl shadow-sm">
            <CardContent className="p-5">
              <div className="flex items-center gap-2 text-slate-900 font-medium">
                <ShieldAlert className="h-5 w-5" /> Sofortige Abklärung
              </div>
              <ul className="mt-2 text-sm text-slate-700 list-disc pl-5 space-y-1">
                <li>Synkope, Brustschmerz, akute Dyspnoe, neue fokale neurologische Defizite</li>
                <li>Delir, Sturz mit Kopfverletzung, rasche Verschlechterung</li>
                <li>RR &lt;90/60 oder &gt;180/100 mmHg mit Beschwerden</li>
              </ul>
            </CardContent>
          </Card>

          <Card className="rounded-2xl shadow-sm">
            <CardContent className="p-5">
              <p className="font-medium text-slate-900">Dokumentation & Verlauf</p>
              <ul className="mt-2 text-sm text-slate-700 list-disc pl-5 space-y-1">
                <li>SPPB, 4-m-Gang, Chair-Rise, Grip: Baseline und alle 4–8 Wochen</li>
                <li>Medikationsliste (Indikation, Dosis, Nebenwirkungen) laufend aktualisieren</li>
                <li>Sturzereignisse & Symptome (Orthostase, Schwindel, Delirzeichen) tracken</li>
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
                <h2 className="text-2xl font-semibold text-slate-900">Medizinische Abstimmung vereinbaren</h2>
                <p className="mt-2 text-slate-600">
                  Wir priorisieren Risiken, optimieren die Medikation und koppeln an Training & Ernährung.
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
          <p>© {new Date().getFullYear()} Frailty-Info · Medizinisch.</p>
          <div className="flex gap-4">
            <a href="/frailty" className="hover:text-slate-700">Frailty</a>
            <a href="#abklaerung" className="hover:text-slate-700">Abklärung</a>
            <a href="#therapie" className="hover:text-slate-700">Therapie</a>
          </div>
        </div>
      </footer>
    </div>
  );
}