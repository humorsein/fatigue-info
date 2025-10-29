"use client";

import React from "react";
import {
  Activity,
  ArrowLeft,
  Brain,
  MessageSquareHeart,
  HeartPulse,
  Moon,
  Sun,
  ClipboardCheck,
  ShieldAlert,
  ChevronRight,
  Phone,
  ListChecks,
  BookOpen,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";

export default function FrailtyPsychotherapiePage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white text-slate-800">
      {/* Header */}
      <header className="sticky top-0 z-40 backdrop-blur bg-white/70 border-b">
        <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2 text-slate-900 font-semibold">
            <Activity className="h-5 w-5" aria-hidden />
            <span>Frailty · Behandlung · Psychotherapie</span>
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
              Psychotherapie: Aktivierung, Coping & Schlaf – messbar und alltagsnah
            </h1>
            <p className="mt-4 text-slate-600 leading-relaxed">
              Wir kombinieren verhaltenstherapeutische Techniken (Aktivierung, Kognitionen, Pacing),
              Schlafinterventionen (CBT-I) und supportive Verfahren (Motivational Interviewing, Psychoedukation),
              abgestimmt auf Fatigue, Angst/Depression und Sturzangst.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button className="rounded-2xl" asChild><a href="#module">Therapiemodule</a></Button>
              <Button variant="secondary" className="rounded-2xl" asChild><a href="#verlauf">Verlaufslogik</a></Button>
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
                  PHQ-9, GAD-7, ISI, FES-I, Fatigue-Skalen – alle 4–8 Wochen.
                </p>
              </CardContent>
            </Card>
            <Card className="rounded-2xl shadow-sm">
              <CardContent className="p-5">
                <div className="flex items-center gap-2 font-medium text-slate-900">
                  <MessageSquareHeart className="h-5 w-5" /> Alltagsnah
                </div>
                <p className="text-sm text-slate-600 mt-1">
                  Ziele, Routinen, Angehörige einbinden; kleine, häufige Schritte.
                </p>
              </CardContent>
            </Card>
            <Card className="rounded-2xl shadow-sm">
              <CardContent className="p-5">
                <div className="flex items-center gap-2 font-medium text-slate-900">
                  <Sun className="h-5 w-5" /> Struktur
                </div>
                <p className="text-sm text-slate-600 mt-1">
                  Fester Tagesplan, Aktivitätsaufbau, Exposition gegen Vermeidung.
                </p>
              </CardContent>
            </Card>
            <Card className="rounded-2xl shadow-sm">
              <CardContent className="p-5">
                <div className="flex items-center gap-2 font-medium text-slate-900">
                  <HeartPulse className="h-5 w-5" /> Verträglich
                </div>
                <p className="text-sm text-slate-600 mt-1">
                  Pacing/Belastungssteuerung, kurze Sequenzen mit Pausen.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Module */}
      <section id="module" className="mx-auto max-w-6xl px-4 py-10">
        <h2 className="text-2xl font-semibold text-slate-900">Therapiemodule</h2>
        <div className="mt-4 grid md:grid-cols-2 gap-4">
          {/* Aktivierung */}
          <Card className="rounded-2xl shadow-sm">
            <CardContent className="p-5">
              <div className="flex items-center gap-2 font-medium text-slate-900">
                <ListChecks className="h-5 w-5" /> Verhaltenale Aktivierung & Pacing
              </div>
              <ul className="mt-2 text-sm text-slate-700 list-disc pl-5 space-y-1">
                <li>Wochenplan mit kleinen, verbindlichen Aktivitäten (5–20 min).</li>
                <li>Pacing: Belastung vor Erschöpfung pausieren; RPE 4–6/10.</li>
                <li>Vermeidung reduzieren, positive Verstärkung erhöhen.</li>
              </ul>
            </CardContent>
          </Card>

          {/* Kognitionen */}
          <Card className="rounded-2xl shadow-sm">
            <CardContent className="p-5">
              <div className="flex items-center gap-2 font-medium text-slate-900">
                <Brain className="h-5 w-5" /> Kognitives Arbeiten (CBT/ACT-Elemente)
              </div>
              <ul className="mt-2 text-sm text-slate-700 list-disc pl-5 space-y-1">
                <li>Gedankenprotokoll: automatische Bewertungen identifizieren.</li>
                <li>Kognitive Umstrukturierung & Akzeptanz-/Wertearbeit (ACT).</li>
                <li>Umgang mit Sturzangst: graduierte Exposition, Sicherheitsverhalten abbauen.</li>
              </ul>
            </CardContent>
          </Card>

          {/* Schlaf */}
          <Card className="rounded-2xl shadow-sm">
            <CardContent className="p-5">
              <div className="flex items-center gap-2 font-medium text-slate-900">
                <Moon className="h-5 w-5" /> Schlaf (CBT-I Light)
              </div>
              <ul className="mt-2 text-sm text-slate-700 list-disc pl-5 space-y-1">
                <li>Stabile Bett-/Aufstehzeiten, Morgenlicht, Abenddunkelheit.</li>
                <li>Stimulus-Kontrolle & Schlafrestriktion vorsichtig dosiert.</li>
                <li>Reduktion von Sedativa; Entspannung/Atmung vor dem Schlaf.</li>
              </ul>
            </CardContent>
          </Card>

          {/* Motivation/Angehörige */}
          <Card className="rounded-2xl shadow-sm">
            <CardContent className="p-5">
              <div className="flex items-center gap-2 font-medium text-slate-900">
                <MessageSquareHeart className="h-5 w-5" /> Motivational Interviewing & Angehörigenarbeit
              </div>
              <ul className="mt-2 text-sm text-slate-700 list-disc pl-5 space-y-1">
                <li>Ambivalenzen explorieren, Change-Talk stärken, Ziele SMART.</li>
                <li>Rollenklärung & Unterstützung, Rückfallprophylaxe planen.</li>
                <li>Kurze Telefon-/Video-Follow-ups für Adhärenz.</li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Verlauf */}
      <section id="verlauf" className="mx-auto max-w-6xl px-4 py-10">
        <h2 className="text-2xl font-semibold text-slate-900">Verlaufslogik (8–12 Wochen)</h2>
        <div className="mt-4 grid lg:grid-cols-3 gap-4">
          <Card className="rounded-2xl shadow-sm">
            <CardContent className="p-5">
              <div className="font-medium text-slate-900">Phase 1 · Woche 1–4</div>
              <ul className="mt-2 text-sm text-slate-700 list-disc pl-5 space-y-1">
                <li>Psychoedukation, Wochenplan, Pacing, Schlafgrundlagen.</li>
                <li>Screening/Skalen baseline: PHQ-9, GAD-7, ISI, FES-I.</li>
                <li>Kurzinterventionen: Atem/PMR 5–10 min täglich.</li>
              </ul>
            </CardContent>
          </Card>
          <Card className="rounded-2xl shadow-sm">
            <CardContent className="p-5">
              <div className="font-medium text-slate-900">Phase 2 · Woche 5–8</div>
              <ul className="mt-2 text-sm text-slate-700 list-disc pl-5 space-y-1">
                <li>Kognitives Arbeiten/ACT, Exposition gegen Vermeidung.</li>
                <li>Schlaf: Stimulus-Kontrolle/Restriktion (vorsichtig).</li>
                <li>Re-Test Skalen, Plan feinjustieren.</li>
              </ul>
            </CardContent>
          </Card>
          <Card className="rounded-2xl shadow-sm">
            <CardContent className="p-5">
              <div className="font-medium text-slate-900">Phase 3 · Woche 9–12</div>
              <ul className="mt-2 text-sm text-slate-700 list-disc pl-5 space-y-1">
                <li>Stabilisierung, Rückfallprophylaxe, Notfallplan.</li>
                <li>Transfer: Termine, Wege, Aktivitäten ohne Überforderung.</li>
                <li>Abschluss-Re-Test & Zielerreichung dokumentieren.</li>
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
                <ShieldAlert className="h-5 w-5" /> Sofortmaßnahmen/Überweisung
              </div>
              <ul className="mt-2 text-sm text-slate-700 list-disc pl-5 space-y-1">
                <li>Suizidgedanken/-absichten, Selbst-/Fremdgefährdung.</li>
                <li>Delir, psychotische Symptome, schwere Depression.</li>
                <li>Rascher kognitiver Abfall, anhaltende Insomnie &gt;4 Wochen trotz Maßnahmen.</li>
              </ul>
            </CardContent>
          </Card>
          <Card className="rounded-2xl shadow-sm">
            <CardContent className="p-5">
              <p className="font-medium text-slate-900">Dokumentation & Monitoring</p>
              <ul className="mt-2 text-sm text-slate-700 list-disc pl-5 space-y-1">
                <li>Skalen alle 4–8 Wochen (PHQ-9, GAD-7, ISI, FES-I).</li>
                <li>Hausaufgaben-Adhärenz kurz protokollieren.</li>
                <li>Belastbarkeit/Pacing (RPE) fortlaufend anpassen.</li>
              </ul>
            </CardContent>
          </Card>
        </div>

        {/* FAQ */}
        <Accordion type="single" collapsible className="mt-4">
          <AccordionItem value="faq1">
            <AccordionTrigger className="text-left">Wie oft finden Sitzungen statt?</AccordionTrigger>
            <AccordionContent className="text-sm text-slate-700">
              Meist 1×/Woche 50 min; bei hoher Fatigue 2×/Woche 25–30 min. Kurze Telefon-Check-ins erhöhen die Adhärenz.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="faq2">
            <AccordionTrigger className="text-left">Kann Psychotherapie körperliches Training ersetzen?</AccordionTrigger>
            <AccordionContent className="text-sm text-slate-700">
              Nein – sie ergänzt Training/Ernährung/Medizin. Kombination liefert die besten funktionellen Ergebnisse.
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-6xl px-4 py-12">
        <Card className="rounded-2xl shadow-sm">
          <CardContent className="p-6 md:p-8">
            <div className="flex flex-col md:flex-row items-start md:items-center gap-4 md:gap-6">
              <div className="flex-1">
                <h2 className="text-2xl font-semibold text-slate-900">Psychotherapie anfragen</h2>
                <p className="mt-2 text-slate-600">
                  Aktivierungs-, kognitive und Schlaf-Module – individuell abgestimmt auf Belastbarkeit und Ziele.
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
          <p>© {new Date().getFullYear()} Frailty-Info · Psychotherapie.</p>
          <div className="flex gap-4">
            <a href="/frailty" className="hover:text-slate-700">Frailty</a>
            <a href="#module" className="hover:text-slate-700">Module</a>
            <a href="#verlauf" className="hover:text-slate-700">Verlauf</a>
          </div>
        </div>
      </footer>
    </div>
  );
}