'use client';
import React from "react";
import { AlertCircle, Clock, HeartPulse, Activity, Brain, Stethoscope, ChevronRight, FileText, ShieldCheck, Phone } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";

export default function PatientFatiguePage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white text-slate-800">
      {/* Header */}
      <header className="sticky top-0 z-40 backdrop-blur bg-white/70 border-b">
        <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2 text-slate-900 font-semibold">
            <Activity className="h-5 w-5" aria-hidden />
            <span>Fatigue-Info</span>
          </div>
          <nav className="hidden md:flex items-center gap-6 text-sm">
            <a href="#was-ist" className="hover:text-slate-900">Was ist Fatigue?</a>
            <a href="#symptome" className="hover:text-slate-900">Symptome</a>
            <a href="#selbsthilfe" className="hover:text-slate-900">Selbsthilfe</a>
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
              Fatigue verstehen & gezielt angehen
            </h1>
            <p className="mt-4 text-slate-600 leading-relaxed">
              Fatigue ist mehr als „müde sein“: anhaltende körperliche und geistige Erschöpfung, die den Alltag einschränkt.
              Hier finden Sie kompakte Informationen, wie wir abklären und welche Behandlung es gibt.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href="#was-ist"><Button variant="secondary" className="rounded-2xl">Schnellüberblick</Button></a>
              <a href="#termin"><Button className="rounded-2xl">Beratung anfragen</Button></a>
            </div>
            <p className="mt-3 text-xs text-slate-500">Hinweis: Diese Informationen ersetzen keine Notfallversorgung.</p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <Card className="rounded-2xl shadow-sm">
              <CardContent className="p-4 flex items-start gap-3">
                <Clock className="h-5 w-5 text-slate-700 mt-0.5" aria-hidden />
                <div>
                  <p className="font-medium">Länger als 6 Wochen erschöpft?</p>
                  <p className="text-sm text-slate-600">Sprechen Sie mit uns – je früher, desto besser.</p>
                </div>
              </CardContent>
            </Card>
            <Card className="rounded-2xl shadow-sm">
              <CardContent className="p-4 flex items-start gap-3">
                <Brain className="h-5 w-5 text-slate-700 mt-0.5" aria-hidden />
                <div>
                  <p className="font-medium">„Brain Fog“ & Konzentration</p>
                  <p className="text-sm text-slate-600">Gezielte Tests und Trainings unterstützen den Alltag.</p>
                </div>
              </CardContent>
            </Card>
            <Card className="rounded-2xl shadow-sm">
              <CardContent className="p-4 flex items-start gap-3">
                <HeartPulse className="h-5 w-5 text-slate-700 mt-0.5" aria-hidden />
                <div>
                  <p className="font-medium">Kreislauf & Schlaf</p>
                  <p className="text-sm text-slate-600">Wir betrachten Körper & Psyche gemeinsam.</p>
                </div>
              </CardContent>
            </Card>
            <Card className="rounded-2xl shadow-sm">
              <CardContent className="p-4 flex items-start gap-3">
                <Stethoscope className="h-5 w-5 text-slate-700 mt-0.5" aria-hidden />
                <div>
                  <p className="font-medium">Individuelle Behandlung</p>
                  <p className="text-sm text-slate-600">Von Lebensstil bis Neuromodulation – abgestimmt auf Sie.</p>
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
              <h2 className="text-2xl font-semibold text-slate-900">Was ist Fatigue?</h2>
              <p className="mt-3 text-slate-600 leading-relaxed">
                Fatigue ist eine langanhaltende, krankhafte Erschöpfung, die durch Ruhe allein nicht ausreichend besser wird.
                Sie kann nach Infekten (z. B. Long-COVID), bei neurologischen oder internistischen Erkrankungen sowie nach
                Krebsbehandlungen auftreten. Häufig bestehen Schlafstörungen, Kreislaufprobleme, Schmerzen oder kognitive
                Einschränkungen.
              </p>
              <div className="mt-4 grid md:grid-cols-2 gap-3">
                <div className="text-sm text-slate-700"><strong>Körperlich:</strong> geringe Belastbarkeit, Muskelschwäche, Schwindel, nicht-erholsamer Schlaf.</div>
                <div className="text-sm text-slate-700"><strong>Geistig:</strong> „Brain Fog“, langsames Denken, Reizüberflutung, Gedächtnisprobleme.</div>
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
                <li>Neu aufgetretene Lähmungen, Gefühls-, Sprach- oder Sehstörungen</li>
                <li>Brustschmerz, Luftnot, Herzrasen in Ruhe, Ohnmacht</li>
                <li>Hohes Fieber, ungewollter Gewichtsverlust, Nachtschweiß</li>
                <li>Suizidgedanken oder schwere Verzweiflung</li>
              </ul>
              <p className="mt-3 text-sm text-slate-500">Bei Notfällen wählen Sie 112.</p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Symptome */}
      <section id="symptome" className="mx-auto max-w-6xl px-4 py-10">
        <h2 className="text-2xl font-semibold text-slate-900">Typische Symptome</h2>
        <div className="mt-4 grid md:grid-cols-3 gap-4">
          {[
            { title: "Körperliche Erschöpfung", text: "Schon kleine Tätigkeiten strengen an; Erholung dauert lange." },
            { title: "Mentale Müdigkeit", text: "Konzentration sinkt, Multitasking fällt schwer." },
            { title: "Schlafprobleme", text: "Nicht-erholsamer Schlaf, Ein-/Durchschlafstörung." },
            { title: "Kreislauf", text: "Schwindel beim Aufstehen, Herzklopfen, kalte Hände/Füße." },
            { title: "Schmerz & Spannung", text: "Kopf-, Muskel- oder Gelenkschmerzen, Reizempfindlichkeit." },
            { title: "Stimmung", text: "Reizbarkeit, Niedergeschlagenheit, Sorgen um Leistungsfähigkeit." },
          ].map((s, i) => (
            <Card key={i} className="rounded-2xl shadow-sm">
              <CardContent className="p-5">
                <p className="font-medium">{s.title}</p>
                <p className="text-sm text-slate-600 mt-1">{s.text}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Selbsthilfe + Abklärung */}
      <section id="selbsthilfe" className="mx-auto max-w-6xl px-4 py-10">
        <div className="grid lg:grid-cols-2 gap-6 items-start">
          <div>
            <h2 className="text-2xl font-semibold text-slate-900">Was Sie selbst tun können</h2>
            <ul className="mt-4 space-y-3 text-slate-700">
              <li><strong>Pacing:</strong> Aktivitäten in kleine Schritte teilen; Pausen einplanen, bevor Erschöpfung einsetzt.</li>
              <li><strong>Schlaf & Licht:</strong> Feste Zeiten; morgens Tageslicht (oder Lichttherapie), abends Bildschirme reduzieren.</li>
              <li><strong>Flüssigkeit & Salz:</strong> Bei Kreislaufproblemen oft 2–3 L/Tag und leicht mehr Salz (ärztlich abklären).</li>
              <li><strong>Bewegung sanft:</strong> Kurze, regelmäßige Einheiten (Gehen, Dehnen, Atemübungen) statt intensiver Workouts.</li>
              <li><strong>Ernährung:</strong> Mediterran, proteinreich, ausreichend Omega-3; regelmäßige Mahlzeiten.</li>
            </ul>
          </div>
          <Card className="rounded-2xl shadow-sm">
            <CardContent className="p-6">
              <h3 className="font-semibold text-slate-900 flex items-center gap-2"><FileText className="h-5 w-5"/> So klären wir ab</h3>
              <ol className="mt-3 list-decimal pl-5 space-y-2 text-slate-700 text-sm">
                <li>Anamnese & Untersuchung (inkl. Red Flags)</li>
                <li>Basislabor (z. B. Blutbild, Eisen, Vitamin D/B12, Schilddrüse)</li>
                <li>Screenings: Schlaf, Stimmung, Kognition (z. B. FSS, PSQI, MoCA)</li>
                <li>Bei Bedarf: EKG/HRV, EEG, Bildgebung, Sonographie</li>
                <li>Individuelle Therapieplanung & Verlaufsmonitoring</li>
              </ol>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Behandlung + FAQ */}
      <section id="behandlung" className="mx-auto max-w-6xl px-4 py-10">
        <h2 className="text-2xl font-semibold text-slate-900">Behandlung – multimodal & individuell</h2>
        <div className="mt-4 grid md:grid-cols-3 gap-4">
          {[
            { icon: <Brain className="h-5 w-5"/>, title: "Neurokognition", text: "Kognitives Training, Strategien für Alltag & Arbeit." },
            { icon: <Activity className="h-5 w-5"/>, title: "Neuromodulation", text: "tVNS / tDCS fördern vegetative Balance & Aufmerksamkeit." },
            { icon: <HeartPulse className="h-5 w-5"/>, title: "Physiotherapie", text: "Atem-, Haltungs- und Belastungsaufbau (pacing-adaptiert)." },
            { icon: <Stethoscope className="h-5 w-5"/>, title: "Medikamente", text: "Zielgerichtet bei Schlaf, Stimmung, Kreislauf – individuell dosiert." },
            { icon: <ShieldCheck className="h-5 w-5"/>, title: "Schlaf & Chrono", text: "Schlafhygiene, Lichttherapie, ggf. Melatonin." },
            { icon: <FileText className="h-5 w-5"/>, title: "Begleitprogramme", text: "Ernährung, Biofeedback, Stressbewältigung (MBSR/ACT)." },
          ].map((b, i) => (
            <Card key={i} className="rounded-2xl shadow-sm">
              <CardContent className="p-5">
                <div className="flex items-center gap-2 text-slate-900 font-medium">{b.icon}{b.title}</div>
                <p className="text-sm text-slate-600 mt-1">{b.text}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <Accordion type="single" collapsible className="mt-4">
          <AccordionItem value="faq1">
            <AccordionTrigger className="text-left">Hilft Sport?</AccordionTrigger>
            <AccordionContent className="text-sm text-slate-700">
              Sanfte, regelmäßige Bewegung kann helfen. Wichtig ist <strong>Pacing</strong>: steigern nur, wenn die Symptome in den nächsten 24 Stunden nicht zunehmen.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="faq2">
            <AccordionTrigger className="text-left">Gibt es ein „schnelles“ Medikament?</AccordionTrigger>
            <AccordionContent className="text-sm text-slate-700">
              Ein Wundermittel gibt es nicht. Medikamente werden zielgerichtet eingesetzt (z. B. Schlaf, Stimmung, Kreislauf) und immer in ein Gesamtkonzept eingebettet.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="faq3">
            <AccordionTrigger className="text-left">Wie lange dauert die Behandlung?</AccordionTrigger>
            <AccordionContent className="text-sm text-slate-700">
              Oft 8–12 Wochen bis zur ersten stabilen Verbesserung. Wir besprechen gemeinsam Ziele und Zwischenschritte.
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
                <p className="mt-2 text-slate-600">Wir starten mit einer strukturierten Erstaufnahme und planen anschließend Ihr individuelles Programm.</p>
              </div>
              <div className="flex gap-3">
                <Button className="rounded-2xl" asChild><a href="tel:+491234567890"><Phone className="h-4 w-4 mr-1"/> Anrufen</a></Button>
                <Button variant="secondary" className="rounded-2xl" asChild><a href="#">Online anfragen <ChevronRight className="h-4 w-4 ml-1"/></a></Button>
              </div>
            </div>
            <p className="mt-3 text-xs text-slate-500">Datenschutz: Ihre Angaben werden vertraulich verarbeitet. Keine Weitergabe an Dritte.</p>
          </CardContent>
        </Card>
      </section>

      {/* Footer */}
      <footer className="border-t py-8">
        <div className="mx-auto max-w-6xl px-4 text-sm text-slate-500 flex flex-col md:flex-row gap-2 md:gap-6 justify-between">
          <p>© {new Date().getFullYear()} Fatigue-Info. Keine individuelle ärztliche Beratung. Im Zweifel ärztlich abklären.</p>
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