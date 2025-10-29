"use client";

import React from "react";
import {
  Activity,
  ArrowLeft,
  BadgeCheck,
  BarChart3,
  ChevronRight,
  Dumbbell,
  HeartPulse,
  ShieldAlert,
  Timer,
  Phone,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";

export default function FrailtyTrainingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white text-slate-800">
      {/* Header */}
      <header className="sticky top-0 z-40 backdrop-blur bg-white/70 border-b">
        <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2 text-slate-900 font-semibold">
            <Activity className="h-5 w-5" aria-hidden />
            <span>Frailty · Behandlung · Training</span>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="secondary" className="rounded-2xl" asChild>
              <a href="/frailty"><ArrowLeft className="h-4 w-4 mr-1" /> Zur Frailty-Seite</a>
            </Button>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="mx-auto max-w-6xl px-4 pt-10 pb-8 md:pt-16 md:pb-14">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h1 className="text-3xl md:text-4xl font-semibold tracking-tight text-slate-900">
              Sicher stärker werden: progressives Kraft- & Balancetraining
            </h1>
            <p className="mt-4 text-slate-600 leading-relaxed">
              Das Programm kombiniert Bein-Kraft, Balance und Ausdauer – angepasst an Ihre Belastbarkeit.
              Wir arbeiten mit klaren Messpunkten (SPPB, 4-m-Gang, Chair-Rise, Grip). Ziel: Sturzrisiko senken,
              Alltagsfähigkeiten verbessern, Selbstvertrauen stärken.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button className="rounded-2xl" asChild>
                <a href="#plan">Zum 12-Wochen-Plan</a>
              </Button>
              <Button variant="secondary" className="rounded-2xl" asChild>
                <a href="#sicherheit">Sicherheit & Red Flags</a>
              </Button>
            </div>
          </div>

          {/* KPI Cards */}
          <div className="grid grid-cols-2 gap-4">
            <Card className="rounded-2xl shadow-sm">
              <CardContent className="p-5">
                <div className="flex items-center gap-2 text-slate-900 font-medium">
                  <BarChart3 className="h-5 w-5" /> Messbar
                </div>
                <p className="text-sm text-slate-600 mt-1">
                  SPPB, 4-m-Gangtempo, Chair-Rise-Zeit, Griffkraft – Baseline & alle 4–8 Wo.
                </p>
              </CardContent>
            </Card>
            <Card className="rounded-2xl shadow-sm">
              <CardContent className="p-5">
                <div className="flex items-center gap-2 text-slate-900 font-medium">
                  <Dumbbell className="h-5 w-5" /> Progressiv
                </div>
                <p className="text-sm text-slate-600 mt-1">
                  Last, Wiederholungen, Standniveau und Gehzeit systematisch steigern.
                </p>
              </CardContent>
            </Card>
            <Card className="rounded-2xl shadow-sm">
              <CardContent className="p-5">
                <div className="flex items-center gap-2 text-slate-900 font-medium">
                  <HeartPulse className="h-5 w-5" /> Verträglich
                </div>
                <p className="text-sm text-slate-600 mt-1">
                  RPE 4–6/10, Atem-/Pausensteuerung, Orthostase-Check, Tagesformprinzip.
                </p>
              </CardContent>
            </Card>
            <Card className="rounded-2xl shadow-sm">
              <CardContent className="p-5">
                <div className="flex items-center gap-2 text-slate-900 font-medium">
                  <BadgeCheck className="h-5 w-5" /> Alltag
                </div>
                <p className="text-sm text-slate-600 mt-1">
                  Übungsübertrag: Aufstehen, Treppen, Tragen, Dual-Task für Sicherheit.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Assessments */}
      <section className="mx-auto max-w-6xl px-4 py-10">
        <h2 className="text-2xl font-semibold text-slate-900">Assessments & Zielmarker</h2>
        <div className="mt-4 grid md:grid-cols-3 gap-4">
          {[
            { title: "SPPB", text: "0–12 Punkte (≤8 kritisch). Ziel: +1–2 Punkte in 12 Wo." },
            { title: "4-m-Gangtempo", text: "Kritisch ≤0.8 m/s. Ziel: +0.1–0.2 m/s." },
            { title: "Chair-Rise (5x)", text: "Zeit ↓ um 2–4 s. Technik & Standbreite beachten." },
            { title: "Grip-Strength", text: "Alters-/geschlechtsabh. Normen; Ziel: spürbare Zunahme." },
            { title: "TUG", text: "Ziel: schneller & sicherer, ggf. ohne Hilfsmittel." },
            { title: "Sturzangst", text: "FES-I ↓; Dual-Task-Fähigkeit ↑." },
          ].map((kpi, i) => (
            <Card key={i} className="rounded-2xl shadow-sm">
              <CardContent className="p-5">
                <p className="font-medium text-slate-900">{kpi.title}</p>
                <p className="text-sm text-slate-600 mt-1">{kpi.text}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* 12-Wochen-Plan */}
      <section id="plan" className="mx-auto max-w-6xl px-4 py-10">
        <h2 className="text-2xl font-semibold text-slate-900">12-Wochen-Trainingsplan</h2>
        <p className="mt-2 text-slate-600">
          3 Säulen: <strong>Bein-Kraft</strong> · <strong>Balance/Dual-Task</strong> · <strong>Ausdauer/Gehen</strong>. 
          Intensität per RPE (4–6/10), Fortschritt wöchentlich kleinsschrittig.
        </p>

        <div className="mt-4 grid lg:grid-cols-3 gap-4">
          {/* Phase 1 */}
          <Card className="rounded-2xl shadow-sm">
            <CardContent className="p-5">
              <div className="flex items-center gap-2 text-slate-900 font-medium">
                <Timer className="h-5 w-5" /> Woche 1–4: Grundlagen
              </div>
              <ul className="mt-2 text-sm text-slate-700 space-y-2 list-disc pl-5">
                <li><strong>Kraft:</strong> Sitz-Aufstehen (Box), Step-to-Stand, Mini-Kniebeugen, Theraband-Knieextension (2–3×/W, 2–3×12).</li>
                <li><strong>Balance:</strong> Standvariationen (breit → schmal), Tandem-Stand mit Halteoption.</li>
                <li><strong>Gehen:</strong> 5–15 min zügig, Pausen zulässig; Ziel Schrittzahl ↑.</li>
                <li><strong>Hausübung:</strong> Täglich 8–10 min Mobilität/Atmung.</li>
              </ul>
            </CardContent>
          </Card>

          {/* Phase 2 */}
          <Card className="rounded-2xl shadow-sm">
            <CardContent className="p-5">
              <div className="flex items-center gap-2 text-slate-900 font-medium">
                <Timer className="h-5 w-5" /> Woche 5–8: Aufbau
              </div>
              <ul className="mt-2 text-sm text-slate-700 space-y-2 list-disc pl-5">
                <li><strong>Kraft:</strong> Sitz-Aufstehen ohne Armstütze, Step-Ups (10–20 cm), Hüftabdukt. mit Band (2–3×/W, 3×10–12).</li>
                <li><strong>Balance:</strong> Einbeinstand an Stütze, Gewichtsverlagerung, leichte Dual-Tasks (zählen, Wörter).</li>
                <li><strong>Gehen:</strong> 10–25 min, Intervalle (1 min flott/1 min locker).</li>
                <li><strong>Progression:</strong> Wenn RPE &lt;4 → Last/Standniveau erhöhen.</li>
              </ul>
            </CardContent>
          </Card>

          {/* Phase 3 */}
          <Card className="rounded-2xl shadow-sm">
            <CardContent className="p-5">
              <div className="flex items-center gap-2 text-slate-900 font-medium">
                <Timer className="h-5 w-5" /> Woche 9–12: Festigung
              </div>
              <ul className="mt-2 text-sm text-slate-700 space-y-2 list-disc pl-5">
                <li><strong>Kraft:</strong> Kniebeugen an Stütze, Step-Ups höher, Wadenheben; ggf. leichte Hanteln (3×8–10).</li>
                <li><strong>Balance:</strong> Tandem-Gang, instabiler Untergrund (sicher!), Dual-Task komplexer.</li>
                <li><strong>Gehen:</strong> 20–35 min, längere flotte Abschnitte.</li>
                <li><strong>Alltag:</strong> Treppen, Tragen, Parkwege – gezielt einbauen.</li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Sicherheit */}
      <section id="sicherheit" className="mx-auto max-w-6xl px-4 py-10">
        <h2 className="text-2xl font-semibold text-slate-900">Sicherheit · Red Flags</h2>
        <div className="mt-4 grid md:grid-cols-2 gap-4">
          <Card className="rounded-2xl shadow-sm">
            <CardContent className="p-5">
              <div className="flex items-center gap-2 text-slate-900 font-medium">
                <ShieldAlert className="h-5 w-5" /> Stop-Kriterien (Training abbrechen)
              </div>
              <ul className="mt-2 text-sm text-slate-700 space-y-2 list-disc pl-5">
                <li>Brustschmerz, starke Atemnot, Schwindel/Ohnmacht, neue neurologische Ausfälle</li>
                <li>Puls &gt;85 % max. anhaltend, Blutdruck &gt;180/100 mmHg oder &lt;90/60 mmHg</li>
                <li>Sturz/Erschöpfung &gt;24 h anhaltend nach Einheit → Belastung reduzieren</li>
              </ul>
            </CardContent>
          </Card>
          <Card className="rounded-2xl shadow-sm">
            <CardContent className="p-5">
              <div className="flex items-center gap-2 text-slate-900 font-medium">
                <HeartPulse className="h-5 w-5" /> Monitoring & Anpassung
              </div>
              <ul className="mt-2 text-sm text-slate-700 space-y-2 list-disc pl-5">
                <li>RPE-Skala dokumentieren; Ziel 4–6/10</li>
                <li>Orthostasetest, Hydration, ggf. Salz erhöhen (ärztlich abklären)</li>
                <li>Assessments alle 4–8 Wo. → Plan anpassen</li>
              </ul>
            </CardContent>
          </Card>
        </div>

        <Accordion type="single" collapsible className="mt-4">
          <AccordionItem value="faq1">
            <AccordionTrigger className="text-left">Kann ich mit Arthrose/Herzinsuffizienz trainieren?</AccordionTrigger>
            <AccordionContent className="text-sm text-slate-700">
              Meist ja – mit Anpassungen (Pausen, Last, Orthostase-Management). Medizinisch vorab abklären, bei Symptomen abbrechen.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="faq2">
            <AccordionTrigger className="text-left">Wie erkenne ich Überlastung?</AccordionTrigger>
            <AccordionContent className="text-sm text-slate-700">
              Starke Schmerzen, länger anhaltende Erschöpfung (&gt;24 h), Schwindel, Palpitationen. Dann für 48 h regressieren.
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </section>

      {/* Termin */}
      <section className="mx-auto max-w-6xl px-4 py-12">
        <Card className="rounded-2xl shadow-sm">
          <CardContent className="p-6 md:p-8">
            <div className="flex flex-col md:flex-row items-start md:items-center gap-4 md:gap-6">
              <div className="flex-1">
                <h2 className="text-2xl font-semibold text-slate-900">Individuelles Training starten</h2>
                <p className="mt-2 text-slate-600">
                  Wir planen Umfang & Progression nach Ihren Zielen und Messwerten (SPPB, Gangtempo, Chair-Rise, Grip).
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
          <p>© {new Date().getFullYear()} Frailty-Info · Training.</p>
          <div className="flex gap-4">
            <a href="/frailty" className="hover:text-slate-700">Frailty</a>
            <a href="#plan" className="hover:text-slate-700">Plan</a>
            <a href="#sicherheit" className="hover:text-slate-700">Sicherheit</a>
          </div>
        </div>
      </footer>
    </div>
  );
}