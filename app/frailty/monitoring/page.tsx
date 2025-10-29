"use client";

import React from "react";
import {
  Activity,
  ArrowLeft,
  BarChart3,
  ClipboardCheck,
  HeartPulse,
  ListChecks,
  Timer,
  Ruler,
  ChevronRight,
  Phone,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function FrailtyMonitoringPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white text-slate-800">
      {/* Header */}
      <header className="sticky top-0 z-40 backdrop-blur bg-white/70 border-b">
        <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2 text-slate-900 font-semibold">
            <Activity className="h-5 w-5" aria-hidden />
            <span>Frailty · Monitoring & Verlauf</span>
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
              Objektiv messen. Planbar verbessern.
            </h1>
            <p className="mt-4 text-slate-600 leading-relaxed">
              Wir tracken funktionelle Scores und Vitalmarker in festen Intervallen (4–8 Wochen),
              um Training, Ernährung und Medikation zielgerichtet anzupassen.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button className="rounded-2xl" asChild>
                <a href="#scores">Kern-Scores</a>
              </Button>
              <Button variant="secondary" className="rounded-2xl" asChild>
                <a href="#plan">Verlaufsplan</a>
              </Button>
            </div>
          </div>

          {/* Key points */}
          <div className="grid grid-cols-2 gap-4">
            <Card className="rounded-2xl shadow-sm">
              <CardContent className="p-5">
                <div className="flex items-center gap-2 text-slate-900 font-medium">
                  <BarChart3 className="h-5 w-5" /> Messbar
                </div>
                <p className="text-sm text-slate-600 mt-1">
                  SPPB, 4-m-Gangtempo, Chair-Rise, Grip – baseline & Verlauf.
                </p>
              </CardContent>
            </Card>
            <Card className="rounded-2xl shadow-sm">
              <CardContent className="p-5">
                <div className="flex items-center gap-2 text-slate-900 font-medium">
                  <ListChecks className="h-5 w-5" /> Zielorientiert
                </div>
                <p className="text-sm text-slate-600 mt-1">
                  SMART-Ziele, klinisch relevante Schwellen & Re-Triage.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Scores */}
      <section id="scores" className="mx-auto max-w-6xl px-4 py-10">
        <h2 className="text-2xl font-semibold text-slate-900">Kern-Scores & Zielmarker</h2>
        <div className="mt-4 grid md:grid-cols-3 gap-4">
          {[
            { icon: <ClipboardCheck className="h-5 w-5" />, title: "SPPB (0–12)", text: "≤8 kritisch. Ziel: +1–2 Punkte in 8–12 Wochen." },
            { icon: <Timer className="h-5 w-5" />, title: "Chair-Rise (5×)", text: "Zeit ↓ um 2–4 s; Technik & Standbreite standardisieren." },
            { icon: <Ruler className="h-5 w-5" />, title: "4-m-Gangtempo", text: "Kritisch ≤0.8 m/s. Ziel: +0.1–0.2 m/s." },
            { icon: <HeartPulse className="h-5 w-5" />, title: "Grip-Strength", text: "Alters-/geschlechtsabh. Normen; ↑ Trend als Ziel." },
            { icon: <BarChart3 className="h-5 w-5" />, title: "TUG", text: "Schneller & sicherer; Hilfsmittel dokumentieren." },
            { icon: <ListChecks className="h-5 w-5" />, title: "Patientenziele", text: "SMART (z. B. 2 Erledigungen/Tag ohne Überforderung)." },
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

      {/* Verlaufsplan */}
      <section id="plan" className="mx-auto max-w-6xl px-4 py-10">
        <h2 className="text-2xl font-semibold text-slate-900">Standard-Verlaufsplan (12 Wochen)</h2>
        <div className="mt-4 grid lg:grid-cols-3 gap-4">
          {/* Woche 0 */}
          <Card className="rounded-2xl shadow-sm">
            <CardContent className="p-5">
              <div className="font-medium text-slate-900">Woche 0 – Basis</div>
              <ul className="mt-2 text-sm text-slate-700 list-disc pl-5 space-y-1">
                <li>Baseline: SPPB, 4-m-Gang, Chair-Rise, Grip</li>
                <li>Vitals: RR/Orthostase, Puls, Gewicht, Hydration</li>
                <li>Medikation/Red-Flags check, SMART-Ziele definieren</li>
              </ul>
            </CardContent>
          </Card>
          {/* Woche 4 */}
          <Card className="rounded-2xl shadow-sm">
            <CardContent className="p-5">
              <div className="font-medium text-slate-900">Woche 4 – Erste Anpassung</div>
              <ul className="mt-2 text-sm text-slate-700 list-disc pl-5 space-y-1">
                <li>Re-Test: SPPB (Ziel +1), Chair-Rise (−1–2 s)</li>
                <li>Training/Protein anpassen (RPE 4–6, 25–30 g/Mahlzeit)</li>
                <li>Orthostase/Schlaf/Symptome evaluieren</li>
              </ul>
            </CardContent>
          </Card>
          {/* Woche 8–12 */}
          <Card className="rounded-2xl shadow-sm">
            <CardContent className="p-5">
              <div className="font-medium text-slate-900">Woche 8–12 – Konsolidierung</div>
              <ul className="mt-2 text-sm text-slate-700 list-disc pl-5 space-y-1">
                <li>Re-Test komplett (SPPB, Gangtempo, Chair-Rise, Grip)</li>
                <li>Planprogression/Deprescribing finalisieren</li>
                <li>Transferziele (Treppen, Wege, Einkauf) überprüfen</li>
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
                <h2 className="text-2xl font-semibold text-slate-900">Monitoring-Termin vereinbaren</h2>
                <p className="mt-2 text-slate-600">
                  Wir messen, interpretieren und justieren Ihr Programm – effizient & transparent.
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
            <p className="mt-3 text-xs text-slate-500">Datenschutz: vertrauliche Verarbeitung, keine Weitergabe.</p>
          </CardContent>
        </Card>
      </section>

      {/* Footer */}
      <footer className="border-t py-8">
        <div className="mx-auto max-w-6xl px-4 text-sm text-slate-500 flex flex-col md:flex-row gap-2 md:gap-6 justify-between">
          <p>© {new Date().getFullYear()} Frailty-Info · Monitoring & Verlauf.</p>
          <div className="flex gap-4">
            <a href="/frailty" className="hover:text-slate-700">Frailty</a>
            <a href="#scores" className="hover:text-slate-700">Scores</a>
            <a href="#plan" className="hover:text-slate-700">Verlaufsplan</a>
          </div>
        </div>
      </footer>
    </div>
  );
}