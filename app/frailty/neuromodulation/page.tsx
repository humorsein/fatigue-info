"use client";

import React from "react";
import {
  Activity,
  ArrowLeft,
  Brain,
  Zap,
  Radio,
  Headphones,
  ShieldAlert,
  FlaskConical,
  ClipboardCheck,
  ChevronRight,
  Phone,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";

export default function FrailtyNeuromodulationPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white text-slate-800">
      {/* Header */}
      <header className="sticky top-0 z-40 backdrop-blur bg-white/70 border-b">
        <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2 text-slate-900 font-semibold">
            <Activity className="h-5 w-5" aria-hidden />
            <span>Frailty · Behandlung · Neuromodulation</span>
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
              Neuromodulation: peripher & zentral – Funktionen gezielt unterstützen
            </h1>
            <p className="mt-4 text-slate-600 leading-relaxed">
              Nicht-invasive Verfahren können Kreislaufregulation, Schmerz, Aufmerksamkeit und Schlaf
              beeinflussen. Wir setzen sie nur eingebettet in ein Gesamtprogramm (Training, Ernährung, Schlaf) ein.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button asChild className="rounded-2xl"><a href="#peripher">Peripher (tVNS/TENS)</a></Button>
              <Button asChild variant="secondary" className="rounded-2xl"><a href="#zentral">Zentral (tDCS/rTMS)</a></Button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <Card className="rounded-2xl shadow-sm">
              <CardContent className="p-5">
                <div className="flex items-center gap-2 font-medium text-slate-900">
                  <ClipboardCheck className="h-5 w-5" /> Messbar
                </div>
                <p className="text-sm text-slate-600 mt-1">Vor/Nach: HRV, Schlaf, Aufmerksamkeit, Schmerzskalen.</p>
              </CardContent>
            </Card>
            <Card className="rounded-2xl shadow-sm">
              <CardContent className="p-5">
                <div className="flex items-center gap-2 font-medium text-slate-900">
                  <FlaskConical className="h-5 w-5" /> Sicher
                </div>
                <p className="text-sm text-slate-600 mt-1">Kontraindikationen prüfen, Parameter schrittweise steigern.</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Peripher */}
      <section id="peripher" className="mx-auto max-w-6xl px-4 py-10">
        <h2 className="text-2xl font-semibold text-slate-900">Periphere Neuromodulation</h2>
        <div className="mt-4 grid md:grid-cols-2 gap-4">
          <Card className="rounded-2xl shadow-sm">
            <CardContent className="p-5">
              <div className="flex items-center gap-2 font-medium text-slate-900">
                <Headphones className="h-5 w-5" /> tVNS (transkutane Vagusnerv-Stimulation)
              </div>
              <ul className="mt-2 text-sm text-slate-700 list-disc pl-5 space-y-1">
                <li><strong>Ziele:</strong> vegetative Balance, HRV↑, Stress/Schmerz↓, Schlafqualität↑</li>
                <li><strong>Elektrode:</strong> Cymba/Tragus auriculae</li>
                <li><strong>Start-Protokoll:</strong> 20–30 min/Tag, 20–25 Hz, Pulsbreite 200–300 µs, Intensität sensibel aber schmerzfrei</li>
                <li><strong>Monitoring:</strong> HR/HRV, Schlaf, Verträglichkeit</li>
              </ul>
            </CardContent>
          </Card>
          <Card className="rounded-2xl shadow-sm">
            <CardContent className="p-5">
              <div className="flex items-center gap-2 font-medium text-slate-900">
                <Zap className="h-5 w-5" /> TENS / periphere Nerven
              </div>
              <ul className="mt-2 text-sm text-slate-700 list-disc pl-5 space-y-1">
                <li><strong>Ziele:</strong> Analgesie, Muskelaktivierung (situativ), Gang-/Haltungsübungen begleiten</li>
                <li><strong>Typisch:</strong> 80–100 Hz (analgetisch) oder 2–10 Hz (endorphinerg), 20–30 min, 3–5×/W</li>
                <li><strong>Platzierung:</strong> schmerzbezogen/myotomal</li>
                <li><strong>Hinweis:</strong> Hautcheck, Reizdosis graduell anpassen</li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Zentral */}
      <section id="zentral" className="mx-auto max-w-6xl px-4 py-10">
        <h2 className="text-2xl font-semibold text-slate-900">Zentrale Neuromodulation</h2>
        <div className="mt-4 grid md:grid-cols-2 gap-4">
          <Card className="rounded-2xl shadow-sm">
            <CardContent className="p-5">
              <div className="flex items-center gap-2 font-medium text-slate-900">
                <Radio className="h-5 w-5" /> tDCS (transkranielle Gleichstromstimulation)
              </div>
              <ul className="mt-2 text-sm text-slate-700 list-disc pl-5 space-y-1">
                <li><strong>Ziele:</strong> Aufmerksamkeit/Exekutivfunktionen, Fatigue-Symptome, Schmerzmodulation</li>
                <li><strong>Montage (Beispiel):</strong> anodal F3 (DLPFC) – kathodal contralateral supraorbital</li>
                <li><strong>Dosis:</strong> 1–2 mA, 20 min, 10–15 Sitzungen (2–5/W)</li>
                <li><strong>Monitoring:</strong> Kopfsensationen, Haut, kognitive Scores</li>
              </ul>
            </CardContent>
          </Card>
          <Card className="rounded-2xl shadow-sm">
            <CardContent className="p-5">
              <div className="flex items-center gap-2 font-medium text-slate-900">
                <Brain className="h-5 w-5" /> rTMS (repetitive Magnetstimulation)
              </div>
              <ul className="mt-2 text-sm text-slate-700 list-disc pl-5 space-y-1">
                <li><strong>Ziele:</strong> Kortex-Erregbarkeit modulieren (z. B. DLPFC)</li>
                <li><strong>Protokolle:</strong> 10 Hz (exzitatorisch) DLPFC oder iTBS; Kurs 20–30 Sitzungen</li>
                <li><strong>Voraussetzung:</strong> Indikationsprüfung, Sicherheitscheck (Anfallsrisiko, Implantate)</li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Sicherheit */}
      <section className="mx-auto max-w-6xl px-4 py-10">
        <h2 className="text-2xl font-semibold text-slate-900">Sicherheit · Red Flags</h2>
        <div className="mt-4 grid md:grid-cols-2 gap-4">
          <Card className="rounded-2xl shadow-sm">
            <CardContent className="p-5">
              <div className="flex items-center gap-2 font-medium text-slate-900">
                <ShieldAlert className="h-5 w-5" /> Kontraindikationen (Auswahl)
              </div>
              <ul className="mt-2 text-sm text-slate-700 list-disc pl-5 space-y-1">
                <li>Implantierte elektronische Geräte (je nach Verfahren/Gerät prüfen)</li>
                <li>Unklare Synkopen/Anfallsleiden (rTMS: Anfallsrisiko beachten)</li>
                <li>Unbehandelte Hautläsionen an Stimulationsorten</li>
                <li>Schwangerschaft: individuelle Risiko-Nutzen-Abwägung</li>
              </ul>
            </CardContent>
          </Card>
          <Card className="rounded-2xl shadow-sm">
            <CardContent className="p-5">
              <p className="font-medium text-slate-900">Dokumentation & Verlauf</p>
              <ul className="mt-2 text-sm text-slate-700 list-disc pl-5 space-y-1">
                <li>Baseline/Verlauf: HRV, Schlaf, Aufmerksamkeit/Exekutiv, Schmerzskalen</li>
                <li>Verträglichkeit: Haut, Kopfsensationen, Kopfschmerz</li>
                <li>Parameter/Elektrodenlage protokollieren</li>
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
                <h2 className="text-2xl font-semibold text-slate-900">Neuromodulation – Eignung prüfen</h2>
                <p className="mt-2 text-slate-600">Wir klären Indikation, Sicherheit und Integration in dein Programm.</p>
              </div>
              <div className="flex gap-3">
                <Button className="rounded-2xl" asChild><a href="tel:+491234567890"><Phone className="h-4 w-4 mr-1" /> Anrufen</a></Button>
                <Button variant="secondary" className="rounded-2xl" asChild><a href="#">Online anfragen <ChevronRight className="h-4 w-4 ml-1" /></a></Button>
              </div>
            </div>
            <p className="mt-3 text-xs text-slate-500">Datenschutz: vertraulich, keine Weitergabe.</p>
          </CardContent>
        </Card>
      </section>

      {/* Footer */}
      <footer className="border-t py-8">
        <div className="mx-auto max-w-6xl px-4 text-sm text-slate-500 flex flex-col md:flex-row gap-2 md:gap-6 justify-between">
          <p>© {new Date().getFullYear()} Frailty-Info · Neuromodulation.</p>
          <div className="flex gap-4">
            <a href="/frailty" className="hover:text-slate-700">Frailty</a>
            <a href="#peripher" className="hover:text-slate-700">Peripher</a>
            <a href="#zentral" className="hover:text-slate-700">Zentral</a>
          </div>
        </div>
      </footer>
    </div>
  );
}