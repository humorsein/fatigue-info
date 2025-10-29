"use client";

import React from "react";
import {
  Activity,
  AlertCircle,
  Apple,
  BarChart3,
  BedSingle,
  Brain,
  ChevronRight,
  Dumbbell,
  FileText,
  HeartPulse,
  HelpingHand,
  Leaf,
  MessageSquareHeart,
  Stethoscope,
  Users,
  Phone,
  Zap,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";


export default function FrailtyPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white text-slate-800">
      {/* Header */}
      <header className="sticky top-0 z-40 backdrop-blur bg-white/70 border-b">
        <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2 text-slate-900 font-semibold">
            <Activity className="h-5 w-5" aria-hidden />
            <span>Frailty-Info</span>
          </div>
          <nav className="hidden md:flex items-center gap-6 text-sm">
            <a href="#was-ist" className="hover:text-slate-900">Was ist Frailty?</a>
            <a href="#symptome" className="hover:text-slate-900">Symptome</a>
            <a href="#selbsthilfe" className="hover:text-slate-900">Selbsthilfe</a>
            <a href="#abklaerung" className="hover:text-slate-900">Abklärung</a>
            <a href="#behandlung" className="hover:text-slate-900">Behandlung</a>
            <a href="#termin" className="hover:text-slate-900">Termin</a>
          </nav>
          <a href="#termin" className="md:inline-flex hidden">
            <Button className="rounded-2xl">Jetzt Termin anfragen</Button>
          </a>
        </div>
      </header>

      {/* Hero */}
      <section className="mx-auto max-w-6xl px-4 pt-10 pb-8 md:pt-16 md:pb-14" data-testid="hero">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h1 className="text-3xl md:text-4xl font-semibold tracking-tight text-slate-900">
              Gebrechlichkeit (Frailty) früh erkennen & gezielt verbessern
            </h1>
            <p className="mt-4 text-slate-600 leading-relaxed">
              Frailty beschreibt eine verringerte physiologische Reserve mit erhöhter Anfälligkeit
              für Stürze, Krankenhausaufenthalte und Pflegebedürftigkeit. Wir kombinieren
              strukturiertes Screening, realistische Ziele und ein multimodales Programm.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href="#was-ist"><Button variant="secondary" className="rounded-2xl">Schnellüberblick</Button></a>
              <a href="#termin"><Button className="rounded-2xl">Beratung anfragen</Button></a>
            </div>
            <p className="mt-3 text-xs text-slate-500">Hinweis: Diese Informationen ersetzen keine Notfallversorgung.</p>
          </div>

          {/* Feature Cards */}
          <div className="grid grid-cols-2 gap-4">
            <Card className="rounded-2xl shadow-sm">
              <CardContent className="p-4 flex items-start gap-3">
                <BarChart3 className="h-5 w-5 text-slate-700 mt-0.5" aria-hidden />
                <div>
                  <p className="font-medium">Screening in 15 Min</p>
                  <p className="text-sm text-slate-600">Fried-Kriterien, Grip-Strength, Gait Speed, SPPB.</p>
                </div>
              </CardContent>
            </Card>
            <Card className="rounded-2xl shadow-sm">
              <CardContent className="p-4 flex items-start gap-3">
                <Dumbbell className="h-5 w-5 text-slate-700 mt-0.5" aria-hidden />
                <div>
                  <p className="font-medium">Kraft & Balance</p>
                  <p className="text-sm text-slate-600">Progressives Training, Sturzprävention, Alltag.</p>
                </div>
              </CardContent>
            </Card>
            <Card className="rounded-2xl shadow-sm">
              <CardContent className="p-4 flex items-start gap-3">
                <Apple className="h-5 w-5 text-slate-700 mt-0.5" aria-hidden />
                <div>
                  <p className="font-medium">Ernährung & Protein</p>
                  <p className="text-sm text-slate-600">1.2–1.5 g/kg/d, ggf. Supplemente nach Labor.</p>
                </div>
              </CardContent>
            </Card>
            <Card className="rounded-2xl shadow-sm">
              <CardContent className="p-4 flex items-start gap-3">
                <Users className="h-5 w-5 text-slate-700 mt-0.5" aria-hidden />
                <div>
                  <p className="font-medium">Soziale Aktivität</p>
                  <p className="text-sm text-slate-600">Motivation, Ziele, Alltagsroutinen stärken.</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Was ist + Red Flags */}
      <section id="was-ist" className="mx-auto max-w-6xl px-4 py-10">
        <div className="grid lg:grid-cols-3 gap-6">
          <Card className="rounded-2xl shadow-sm lg:col-span-2">
            <CardContent className="p-6">
              <h2 className="text-2xl font-semibold text-slate-900">Was ist Frailty?</h2>
              <p className="mt-3 text-slate-600 leading-relaxed">
                Frailty ist ein klinisches Syndrom mit reduzierter Belastbarkeit. Typisch sind unbeabsichtigter
                Gewichtsverlust, Erschöpfung, geringe Aktivität, verlangsamter Gang und verminderte Griffkraft.
                Sie ist <em>nicht</em> nur „Alter“, sondern ein behandelbarer Risikozustand.
              </p>
              <div className="mt-4 grid md:grid-cols-2 gap-3 text-sm text-slate-700">
                <div><strong>Körperlich:</strong> Muskelschwäche, Balance-Probleme, Sturzangst.</div>
                <div><strong>Funktionell:</strong> Alltagslimitation, langsames Aufstehen/Gehen.</div>
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-2xl shadow-sm">
            <CardContent className="p-6">
              <div className="flex items-start gap-2 text-amber-700">
                <AlertCircle className="h-5 w-5 mt-0.5" aria-hidden />
                <h3 className="font-semibold">Red Flags – sofort abklären</h3>
              </div>
              <ul className="mt-3 space-y-2 text-sm text-slate-700 list-disc pl-5">
                <li>Sturz mit Kopfverletzung, neue Lähmungen, akute Verwirrtheit</li>
                <li>Rasch progrediente Schwäche, ausgeprägte Dyspnoe/Brustschmerz</li>
                <li>Ungewollter Gewichtsverlust &gt;5 % in 6 Monaten</li>
                <li>Schwere Dehydratation, Delir, Suizidgedanken</li>
              </ul>
              <p className="mt-3 text-sm text-slate-500">Notfälle: 112.</p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Symptome */}
      <section id="symptome" className="mx-auto max-w-6xl px-4 py-10">
        <h2 className="text-2xl font-semibold text-slate-900">Typische Symptome</h2>
        <div className="mt-4 grid md:grid-cols-3 gap-4">
          {[
            { title: "Schwäche / geringe Griffkraft", icon: <HelpingHand className="h-5 w-5" /> },
            { title: "Verlangsamter Gang", icon: <Activity className="h-5 w-5" /> },
            { title: "Müdigkeit / Erschöpfung", icon: <BedSingle className="h-5 w-5" /> },
            { title: "Unbeabsichtigter Gewichtsverlust", icon: <Apple className="h-5 w-5" /> },
            { title: "Geringe Aktivität", icon: <HeartPulse className="h-5 w-5" /> },
            { title: "Sturzangst / Balance-Probleme", icon: <Users className="h-5 w-5" /> },
          ].map((s, i) => (
            <Card key={i} className="rounded-2xl shadow-sm">
              <CardContent className="p-5">
                <div className="flex items-center gap-2 text-slate-900 font-medium">{s.icon}{s.title}</div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Selbsthilfe */}
      <section id="selbsthilfe" className="mx-auto max-w-6xl px-4 py-10">
        <div className="grid lg:grid-cols-2 gap-6 items-start">
          <div>
            <h2 className="text-2xl font-semibold text-slate-900">Was Sie selbst tun können</h2>
            <ul className="mt-4 space-y-3 text-slate-700">
              <li><strong>Kraft & Balance:</strong> 2–3×/Woche Widerstandstraining (Beine), tägliche Stand-/Gehübungen.</li>
              <li><strong>Protein & Energie:</strong> 1.2–1.5 g/kg/d Protein, 25–30 g/ Mahlzeit; mediterrane Kost.</li>
              <li><strong>Alltag aktivieren:</strong> Treppen, kurze Wege, Hausübungen; Sturzprävention einplanen.</li>
              <li><strong>Schlaf & Medikamente:</strong> Schlafrhythmus stabilisieren, Polypharmazie prüfen.</li>
              <li><strong>Soziales:</strong> Termine, Gruppenangebote, Angehörige einbinden.</li>
            </ul>
          </div>

          {/* Abklärung Box */}
          <Card id="abklaerung" className="rounded-2xl shadow-sm">
            <CardContent className="p-6">
              <h3 className="font-semibold text-slate-900 flex items-center gap-2">
                <FileText className="h-5 w-5" /> So klären wir ab
              </h3>
              <ol className="mt-3 list-decimal pl-5 space-y-2 text-slate-700 text-sm">
                <li><strong>Screening:</strong> Fried-Kriterien (Gewicht, Erschöpfung, Aktivität, Gang, Griffkraft)</li>
                <li><strong>Funktion:</strong> SPPB (≤8 kritisch), 4-m-Gang (≤0.8 m/s), Chair-Rise, TUG</li>
                <li><strong>Kraft:</strong> Dynamometer (Grenzwerte alters-/geschlechtsabhängig)</li>
                <li><strong>Labor:</strong> BB, Ferritin/Transferrin-Sätt., Vit D/B12, TSH, CRP, Albumin</li>
                <li><strong>Risiken:</strong> Sturzrisiko, Medikation (Sedativa/Anticholinergika), Kognition/Depression</li>
              </ol>
            </CardContent>
          </Card>
        </div>
      </section>

      <section id="was-ist" className="mx-auto max-w-6xl px-4 py-12">
  <h2 className="text-3xl font-semibold text-slate-900">Schnellüberblick</h2>
  <p className="mt-2 text-slate-600 leading-relaxed">
    Frailty beschreibt eine altersassoziierte, reversible Anfälligkeit für körperliche, psychische
    und soziale Funktionsverluste. Das Ziel unseres Programms ist die Wiederherstellung von Kraft,
    Belastbarkeit und Lebensqualität durch ein integratives, messbares Vorgehen.
  </p>

  <div className="mt-6 grid md:grid-cols-3 gap-4">
    <Card className="rounded-2xl shadow-sm hover:shadow-md transition">
      <CardContent className="p-5">
        <div className="font-medium text-slate-900">1. Basisdiagnostik</div>
        <p className="text-sm text-slate-600 mt-1">
          SPPB, Gangtempo, Grip-Strength, Labor (z. B. Vitamin D, Albumin), Medikamentenreview.
        </p>
      </CardContent>
    </Card>

    <Card className="rounded-2xl shadow-sm hover:shadow-md transition">
      <CardContent className="p-5">
        <div className="font-medium text-slate-900">2. Multimodale Behandlung</div>
        <p className="text-sm text-slate-600 mt-1">
          Training · Ernährung · Medizinisch · Psychotherapie · Komplementär · Neuromodulation.
        </p>
      </CardContent>
    </Card>

    <Card className="rounded-2xl shadow-sm hover:shadow-md transition">
      <CardContent className="p-5">
        <div className="font-medium text-slate-900">3. Verlauf & Monitoring</div>
        <p className="text-sm text-slate-600 mt-1">
          Re-Test alle 4–8 Wochen: SPPB, Gangtempo, PHQ-9, ISI, Ernährungs-Compliance.
        </p>
      </CardContent>
    </Card>
  </div>

  <div className="mt-8 flex justify-center">
    <Button className="rounded-2xl" asChild>
      <a href="#behandlung">Weiter zur Behandlung</a>
    </Button>
  </div>
</section>

      {/* Behandlung + FAQ */}
      <section id="behandlung" className="mx-auto max-w-6xl px-4 py-10">
        <h2 className="text-2xl font-semibold text-slate-900">Behandlung – multimodal & individuell</h2>
        <div className="mt-4 grid md:grid-cols-3 gap-4">
          {[
            { icon: <Dumbbell className="h-5 w-5"/>, title: "Training", text: "Progressives Bein-Krafttraining, Balance, Ausdauer nach Belastbarkeit." },
            { icon: <Apple className="h-5 w-5"/>, title: "Ernährung", text: "Protein 1.2–1.5 g/kg/d, Vitamin-/Mikronährstoffe je nach Labor." },
            { icon: <Stethoscope className="h-5 w-5"/>, title: "Medizinisch", text: "Medikationsreview, Orthostase, Sarkopenie-Abklärung." },
            { icon: <Brain className="h-5 w-5"/>, title: "Neurokognitiv", text: "Dual-Task-Training, Sturzangst reduzieren, Exekutivfunktionen." },
            { icon: <Users className="h-5 w-5"/>, title: "Sozial", text: "Ziele, Routinen, Angehörige, Hilfsmittel & Wohnraumberatung." },
            { icon: <HeartPulse className="h-5 w-5"/>, title: "Monitoring", text: "SPPB/Gangtempo/Grip alle 8–12 Wo., Sturzereignisse tracken." },
              { icon: <Zap className="h-5 w-5"/>, title: "Neuromodulation", text: "Periphere & zentrale elektrische Stimulation zur Muskel-, Schmerz- und Aufmerksamkeitsmodulation." },
  { icon: <Leaf className="h-5 w-5"/>, title: "Komplementärmedizin", text: "Balneologie, Akupunktur, Mind-Body-Therapien und Chronotherapie zur Regeneration & Resilienzförderung." },
{ icon: <MessageSquareHeart className="h-5 w-5" />, title: "Psychotherapie", text: "Aktivierung, CBT/ACT-Elemente, Schlafmodule (CBT-I light), Angehörigenarbeit." },
          ].map((b, i) => (
            <Card key={i} className="rounded-2xl shadow-sm">
              <CardContent className="p-5">
                <div className="flex items-center gap-2 text-slate-900 font-medium">{b.icon}{b.title}</div>
                <p className="text-sm text-slate-600 mt-1">{b.text}</p>

                 {b.title === "Training" && (
        <div className="mt-3">
          <Button asChild className="rounded-2xl">
            <a href="/frailty/training">Training – Programm ansehen</a>
          </Button>
        </div>
      )}
      {b.title === "Sozial" && (
  <div className="mt-3">
    <Button asChild className="rounded-2xl">
      <a href="/frailty/sozial">Sozial – Details ansehen</a>
    </Button>
  </div>
)}
{b.title === "Ernährung" && (
  <div className="mt-3">
    <Button asChild className="rounded-2xl">
      <a href="/frailty/ernaehrung">Ernährung – Details ansehen</a>
    </Button>
  </div>
)}
{b.title === "Medizinisch" && (
  <div className="mt-3">
    <Button asChild className="rounded-2xl">
      <a href="/frailty/medizinisch">Medizinisch – Details ansehen</a>
    </Button>
  </div>
)}
{b.title === "Neurokognitiv" && (
  <div className="mt-3">
    <Button asChild className="rounded-2xl">
      <a href="/frailty/neurokognitiv">Neurokognitiv – Details ansehen</a>
    </Button>
  </div>
)}
{b.title === "Monitoring" && (
  <div className="mt-3">
    <Button asChild className="rounded-2xl">
      <a href="/frailty/monitoring">Monitoring – Details ansehen</a>
    </Button>
  </div>
)}
{b.title === "Neuromodulation" && (
  <div className="mt-3">
    <Button asChild className="rounded-2xl">
      <a href="/frailty/neuromodulation">Neuromodulation – Details ansehen</a>
    </Button>
  </div>
)}
{b.title === "Komplementärmedizin" && (
  <div className="mt-3">
    <Button asChild className="rounded-2xl">
      <a href="/frailty/komplementaer">Komplementärmedizin – Details ansehen</a>
    </Button>
  </div>
)}
{b.title === "Psychotherapie" && (
  <div className="mt-3">
    <Button asChild className="rounded-2xl">
      <a href="/frailty/psychotherapie">Psychotherapie – Details ansehen</a>
    </Button>
  </div>
)}
              </CardContent>
            </Card>
          ))}
        </div>


        <Accordion type="single" collapsible className="mt-4">
          <AccordionItem value="faq1">
            <AccordionTrigger className="text-left">Wie schnell sehe ich Effekte?</AccordionTrigger>
            <AccordionContent className="text-sm text-slate-700">
              Erste Verbesserungen oft nach 6–8 Wochen: z. B. schnellere Stuhl-Aufstehzeit, sichereres Gehen, bessere Griffkraft.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="faq2">
            <AccordionTrigger className="text-left">Ich habe Angst zu stürzen – darf ich trainieren?</AccordionTrigger>
            <AccordionContent className="text-sm text-slate-700">
              Ja, mit Begleitung und Sturzprävention. Start mit sicheren Standübungen, Haltemöglichkeiten, angepassten Gewichten.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="faq3">
            <AccordionTrigger className="text-left">Brauche ich Protein-Shakes?</AccordionTrigger>
            <AccordionContent className="text-sm text-slate-700">
              Nicht zwingend. Ziel sind 25–30 g Protein je Mahlzeit. Shakes sind Option bei Appetitmangel oder erhöhtem Bedarf.
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </section>

      {/* Termin */}
      <section id="termin" className="mx-auto max-w-6xl px-4 py-12">
        <Card className="rounded-2xl shadow-sm">
          <CardContent className="p-6 md:p-8">
            <div className="flex flex-col md:flex-row items-start md:items-center gap-4 md:gap-6">
              <div className="flex-1">
                <h2 className="text-2xl font-semibold text-slate-900">Termin & Beratung</h2>
                <p className="mt-2 text-slate-600">
                  Wir starten mit einem strukturierten Screening und planen anschließend Ihr individuelles Programm.
                </p>
              </div>
              <div className="flex gap-3">
                <Button className="rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white" asChild>
                  <a href="tel:+491792966548"><Phone className="h-4 w-4 mr-1"/> Anrufen</a>
                </Button>
                <Button variant="secondary" className="rounded-2xl" asChild>
                  <a href="#">Online anfragen <ChevronRight className="h-4 w-4 ml-1"/></a>
                </Button>
              </div>
            </div>
            <p className="mt-3 text-xs text-slate-500">Datenschutz: Ihre Angaben werden vertraulich verarbeitet. Keine Weitergabe an Dritte.</p>
          </CardContent>
        </Card>
      </section>

      {/* Footer */}
      <footer className="border-t py-8">
        <div className="mx-auto max-w-6xl px-4 text-sm text-slate-500 flex flex-col md:flex-row gap-2 md:gap-6 justify-between">
          <p>© {new Date().getFullYear()} Frailty-Info. Keine individuelle ärztliche Beratung. Im Zweifel ärztlich abklären.</p>
          <div className="flex gap-4">
            <a href="#was-ist" className="hover:text-slate-700">Infos</a>
            <a href="#behandlung" className="hover:text-slate-700">Behandlung</a>
            <a href="#termin" className="hover:text-slate-700">Kontakt</a>
          </div>
        </div>
      </footer>
    </div>
  );
}