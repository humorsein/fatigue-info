"use client";

import React from "react";
import {
  Activity,
  ArrowLeft,
  Brain,
  BookOpen,
  ClipboardCheck,
  ListChecks,
  Timer,
  Focus,
  Lightbulb,
  ChevronRight,
  Phone,
  ShieldAlert,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";

export default function FrailtyNeuroPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white text-slate-800">
      {/* Header */}
      <header className="sticky top-0 z-40 backdrop-blur bg-white/70 border-b">
        <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2 text-slate-900 font-semibold">
            <Activity className="h-5 w-5" aria-hidden />
            <span>Frailty · Behandlung · Neurokognitiv</span>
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
              Aufmerksamkeit, Exekutivfunktionen & Alltagsstrategien stärken
            </h1>
            <p className="mt-4 text-slate-600 leading-relaxed">
              Neurokognitives Training kombiniert **Aufmerksamkeits- und Exekutivübungen** mit
              **alltagsnahen Strategien** (Planung, Pacing, Gedächtnisstützen). Ziel sind
              spürbare Verbesserungen bei Dual-Task, Tagesstruktur und Selbstständigkeit.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button className="rounded-2xl" asChild><a href="#assessment">Assessments</a></Button>
              <Button variant="secondary" className="rounded-2xl" asChild><a href="#plan">8–12-Wochen-Plan</a></Button>
            </div>
          </div>

          {/* Feature Cards */}
          <div className="grid grid-cols-2 gap-4">
            <Card className="rounded-2xl shadow-sm">
              <CardContent className="p-5">
                <div className="flex items-center gap-2 font-medium text-slate-900">
                  <ClipboardCheck className="h-5 w-5" /> Messbar
                </div>
                <p className="text-sm text-slate-600 mt-1">
                  MoCA, TMT A/B, DSST; Zielmarker alle 4–8 Wochen prüfen.
                </p>
              </CardContent>
            </Card>
            <Card className="rounded-2xl shadow-sm">
              <CardContent className="p-5">
                <div className="flex items-center gap-2 font-medium text-slate-900">
                  <Brain className="h-5 w-5" /> Exekutiv
                </div>
                <p className="text-sm text-slate-600 mt-1">
                  Set-Shifting, Arbeitsgedächtnis, Inhibition – alltagsnah üben.
                </p>
              </CardContent>
            </Card>
            <Card className="rounded-2xl shadow-sm">
              <CardContent className="p-5">
                <div className="flex items-center gap-2 font-medium text-slate-900">
                  <ListChecks className="h-5 w-5" /> Strategien
                </div>
                <p className="text-sm text-slate-600 mt-1">
                  Checklisten, Kalender, Cues, Energiemanagement (Pacing).
                </p>
              </CardContent>
            </Card>
            <Card className="rounded-2xl shadow-sm">
              <CardContent className="p-5">
                <div className="flex items-center gap-2 font-medium text-slate-900">
                  <Lightbulb className="h-5 w-5" /> Transfer
                </div>
                <p className="text-sm text-slate-600 mt-1">
                  Umsetzung in Haushalt, Wege, Termine, Medikamente.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Assessments */}
      <section id="assessment" className="mx-auto max-w-6xl px-4 py-10">
        <h2 className="text-2xl font-semibold text-slate-900">Assessments & Zielmarker</h2>
        <div className="mt-4 grid md:grid-cols-3 gap-4">
          {[
            { icon: <BookOpen className="h-5 w-5" />, title: "MoCA", text: "Baseline & Verlauf; Ziel: Stabilisierung/Verbesserung um 1–2 Punkte (situativ)." },
            { icon: <Timer className="h-5 w-5" />, title: "TMT A/B", text: "Aufmerksamkeit/Set-Shifting; Ziel: Zeit ↓, Fehler ↓." },
            { icon: <ListChecks className="h-5 w-5" />, title: "DSST/Coding", text: "Verarbeitungsgeschwindigkeit; Ziel: korrekte Items ↑." },
            { icon: <Focus className="h-5 w-5" />, title: "Dual-Task", text: "Gehen+Zählen o. Wortlisten; Ziel: weniger Abbrüche/Fehler." },
            { icon: <ClipboardCheck className="h-5 w-5" />, title: "IADL-Funktionen", text: "Telefon, Medikamente, Wegplanung; Ziel: mehr Eigenständigkeit." },
            { icon: <Lightbulb className="h-5 w-5" />, title: "Patientenziele", text: "SMART (z. B. 2 Erledigungen/Tag ohne Überforderung)." },
          ].map((k, i) => (
            <Card key={i} className="rounded-2xl shadow-sm">
              <CardContent className="p-5">
                <div className="flex items-center gap-2 font-medium text-slate-900">{k.icon}{k.title}</div>
                <p className="text-sm text-slate-600 mt-1">{k.text}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Plan 8–12 Wochen */}
      <section id="plan" className="mx-auto max-w-6xl px-4 py-10">
        <h2 className="text-2xl font-semibold text-slate-900">8–12-Wochen-Plan (2×/W geführt · 3–5×/W kurz zuhause)</h2>
        <div className="mt-4 grid lg:grid-cols-3 gap-4">
          {/* Phase 1 */}
          <Card className="rounded-2xl shadow-sm">
            <CardContent className="p-5">
              <div className="flex items-center gap-2 font-medium text-slate-900">
                <Timer className="h-5 w-5" /> Woche 1–4: Basis & Struktur
              </div>
              <ul className="mt-2 text-sm text-slate-700 list-disc pl-5 space-y-1">
                <li>Aufmerksamkeit: fokussierte 5-Min-Blöcke (z. B. visuelle Suche, simple N-back).</li>
                <li>Exekutiv: einfache Set-Shifts (Zahlen↔Buchstaben), Stop-Go-Übungen.</li>
                <li>Strategien: Tagesplan, Checklisten, Timer, Pausen (Pacing).</li>
                <li>Transfer: 1 alltagsnahe Aufgabe/Tag (kurz, messbar).</li>
              </ul>
            </CardContent>
          </Card>
          {/* Phase 2 */}
          <Card className="rounded-2xl shadow-sm">
            <CardContent className="p-5">
              <div className="flex items-center gap-2 font-medium text-slate-900">
                <Timer className="h-5 w-5" /> Woche 5–8: Aufbau & Dual-Task
              </div>
              <ul className="mt-2 text-sm text-slate-700 list-disc pl-5 space-y-1">
                <li>Arbeitsgedächtnis: N-back 1→2, Wortlisten rückwärts, mentale Rotation.</li>
                <li>Dual-Task: Gehen + zählen/Alternieren (sicherer Rahmen).</li>
                <li>Planung: Wochenkalender, Termine priorisieren, „Top-3 Aufgaben“/Tag.</li>
                <li>Transfer: Einkauf mit Liste, Telefonat planen & durchführen.</li>
              </ul>
            </CardContent>
          </Card>
          {/* Phase 3 */}
          <Card className="rounded-2xl shadow-sm">
            <CardContent className="p-5">
              <div className="flex items-center gap-2 font-medium text-slate-900">
                <Timer className="h-5 w-5" /> Woche 9–12: Festigung & Alltag
              </div>
              <ul className="mt-2 text-sm text-slate-700 list-disc pl-5 space-y-1">
                <li>Exekutiv: komplexere Shifts (A-1-B-2-…); Inhibition mit Störreizen.</li>
                <li>Dual-Task: längere Sequenzen, Ablenkung dosiert zulassen.</li>
                <li>Selbstmanagement: Energiemonitoring (RPE 4–6), Pausen vor Erschöpfung.</li>
                <li>Transfer: Wegeplanung mit Umstieg, Medikamenten-Reminder eigenständig.</li>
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
                <ShieldAlert className="h-5 w-5" /> Abbruchkriterien
              </div>
              <ul className="mt-2 text-sm text-slate-700 list-disc pl-5 space-y-1">
                <li>Akute Verschlechterung von Bewusstsein, Orientierung, Sprache, Sehen.</li>
                <li>Neu aufgetretene fokale Ausfälle, Synkope, starker Schwindel.</li>
                <li>Anhaltende Überforderung (&gt;24 h) → Intensität/Komplexität reduzieren.</li>
              </ul>
            </CardContent>
          </Card>
          <Card className="rounded-2xl shadow-sm">
            <CardContent className="p-5">
              <p className="font-medium text-slate-900">Monitoring & Anpassung</p>
              <ul className="mt-2 text-sm text-slate-700 list-disc pl-5 space-y-1">
                <li>Assessments alle 4–8 Wochen (MoCA, TMT, DSST, Dual-Task).</li>
                <li>Hausübungen 10–20 min, 3–5×/W; Pausen vor Erschöpfung.</li>
                <li>Strategietreue: Kalender/Listen täglich nutzen, wöchentlich reflektieren.</li>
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
                <h2 className="text-2xl font-semibold text-slate-900">Neurokognitives Programm starten</h2>
                <p className="mt-2 text-slate-600">
                  Wir verbinden Training, Strategien und alltagsnahe Ziele – messbar und verträglich.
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
          <p>© {new Date().getFullYear()} Frailty-Info · Neurokognitiv.</p>
          <div className="flex gap-4">
            <a href="/frailty" className="hover:text-slate-700">Frailty</a>
            <a href="#assessment" className="hover:text-slate-700">Assessments</a>
            <a href="#plan" className="hover:text-slate-700">Plan</a>
          </div>
        </div>
      </footer>
    </div>
  );
}