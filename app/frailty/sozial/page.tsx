"use client";

import React from "react";
import {
  Activity,
  ArrowLeft,
  Users,
  HeartHandshake,
  MessageSquareHeart,
  CalendarHeart,
  HelpingHand,
  Smile,
  Phone,
  ChevronRight,
  Quote,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function FrailtySozialPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white text-slate-800">
      {/* Header */}
      <header className="sticky top-0 z-40 backdrop-blur bg-white/70 border-b">
        <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2 text-slate-900 font-semibold">
            <Activity className="h-5 w-5" aria-hidden />
            <span>Frailty · Behandlung · Sozial</span>
          </div>
          <Button variant="secondary" className="rounded-2xl" asChild>
            <a href="/frailty">
              <ArrowLeft className="h-4 w-4 mr-1" /> Zur Frailty-Seite
            </a>
          </Button>
        </div>
      </header>

      {/* Hero */}
      <section className="mx-auto max-w-6xl px-4 pt-10 pb-8 md:pt-16 md:pb-14">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h1 className="text-3xl md:text-4xl font-semibold tracking-tight text-slate-900">
              Soziale Aktivität und Motivation – gemeinsam stärker altern
            </h1>
            <p className="mt-4 text-slate-600 leading-relaxed">
              Soziale Kontakte, Routinen und familiäre Unterstützung fördern
              körperliche Aktivität, Stimmung und Lebensqualität. Einsamkeit ist
              einer der stärksten Prädiktoren für Gebrechlichkeit – sie ist
              behandelbar.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button asChild className="rounded-2xl">
                <a href="#massnahmen">Zu den Maßnahmen</a>
              </Button>
              <Button variant="secondary" asChild className="rounded-2xl">
                <a href="#beratung">Beratung vereinbaren</a>
              </Button>
            </div>
          </div>

          {/* Illustrative cards */}
          <div className="grid grid-cols-2 gap-4">
            <Card className="rounded-2xl shadow-sm">
              <CardContent className="p-5">
                <div className="flex items-center gap-2 text-slate-900 font-medium">
                  <Users className="h-5 w-5" />
                  <span>Gemeinschaft</span>
                </div>
                <p className="text-sm text-slate-600 mt-1">
                  Gruppenprogramme, Spaziergruppen, Seniorentreffs.
                </p>
              </CardContent>
            </Card>
            <Card className="rounded-2xl shadow-sm">
              <CardContent className="p-5">
                <div className="flex items-center gap-2 text-slate-900 font-medium">
                  <Smile className="h-5 w-5" />
                  <span>Motivation</span>
                </div>
                <p className="text-sm text-slate-600 mt-1">
                  Erfolgserlebnisse im Alltag, realistische Ziele.
                </p>
              </CardContent>
            </Card>
            <Card className="rounded-2xl shadow-sm">
              <CardContent className="p-5">
                <div className="flex items-center gap-2 text-slate-900 font-medium">
                  <HelpingHand className="h-5 w-5" />
                  <span>Unterstützung</span>
                </div>
                <p className="text-sm text-slate-600 mt-1">
                  Angehörige und Nachbarn frühzeitig einbinden.
                </p>
              </CardContent>
            </Card>
            <Card className="rounded-2xl shadow-sm">
              <CardContent className="p-5">
                <div className="flex items-center gap-2 text-slate-900 font-medium">
                  <HeartHandshake className="h-5 w-5" />
                  <span>Empathie</span>
                </div>
                <p className="text-sm text-slate-600 mt-1">
                  Respekt, Geduld, Selbstwirksamkeit fördern.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Maßnahmen */}
      <section id="massnahmen" className="mx-auto max-w-6xl px-4 py-10">
        <h2 className="text-2xl font-semibold text-slate-900">
          Sozial-medizinische Maßnahmen
        </h2>
        <div className="mt-4 grid md:grid-cols-2 gap-4">
          <Card className="rounded-2xl shadow-sm">
            <CardContent className="p-5">
              <div className="flex items-center gap-2 text-slate-900 font-medium">
                <CalendarHeart className="h-5 w-5" /> Struktur & Routinen
              </div>
              <ul className="mt-3 text-sm text-slate-700 list-disc pl-5 space-y-1">
                <li>Fester Tagesplan mit sozialen und körperlichen Aktivitäten</li>
                <li>„Morgendliche Aktivierung“: kleine Ziele vor dem Frühstück</li>
                <li>Wöchentliche Termine (Treff, Kurs, Telefonrunde)</li>
              </ul>
            </CardContent>
          </Card>

          <Card className="rounded-2xl shadow-sm">
            <CardContent className="p-5">
              <div className="flex items-center gap-2 text-slate-900 font-medium">
                <MessageSquareHeart className="h-5 w-5" /> Kommunikation & Netzwerke
              </div>
              <ul className="mt-3 text-sm text-slate-700 list-disc pl-5 space-y-1">
                <li>Telefonketten, Nachbarschaftshilfe, Online-Gruppen</li>
                <li>Sozialberatung / Case Management bei Bedarf</li>
                <li>Digitales Training: Tablet-Kurse für Senioren</li>
              </ul>
            </CardContent>
          </Card>

          <Card className="rounded-2xl shadow-sm">
            <CardContent className="p-5">
              <div className="flex items-center gap-2 text-slate-900 font-medium">
                <HeartHandshake className="h-5 w-5" /> Angehörigenarbeit
              </div>
              <ul className="mt-3 text-sm text-slate-700 list-disc pl-5 space-y-1">
                <li>Gespräche über Belastung, Rollenverteilung, Unterstützung</li>
                <li>Psychoedukation: Verständnis für Frailty und Reversibilität</li>
                <li>Entlastungsangebote und Pflegeberatung vermitteln</li>
              </ul>
            </CardContent>
          </Card>

          <Card className="rounded-2xl shadow-sm">
            <CardContent className="p-5">
              <div className="flex items-center gap-2 text-slate-900 font-medium">
                <Quote className="h-5 w-5" /> Sinn & Motivation
              </div>
              <ul className="mt-3 text-sm text-slate-700 list-disc pl-5 space-y-1">
                <li>Positive Psychologie: Dankbarkeit, kleine Erfolge notieren</li>
                <li>Ziele SMART definieren: spezifisch, messbar, erreichbar</li>
                <li>Selbstwirksamkeit durch Coaching stärken</li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Beratung */}
      <section id="beratung" className="mx-auto max-w-6xl px-4 py-12">
        <Card className="rounded-2xl shadow-sm">
          <CardContent className="p-6 md:p-8">
            <div className="flex flex-col md:flex-row items-start md:items-center gap-4 md:gap-6">
              <div className="flex-1">
                <h2 className="text-2xl font-semibold text-slate-900">
                  Sozialberatung & Motivationstraining
                </h2>
                <p className="mt-2 text-slate-600">
                  Wir helfen bei der Organisation sozialer Unterstützung, bei
                  Motivation und Alltagsstrukturierung.
                </p>
              </div>
              <div className="flex gap-3">
                <Button className="rounded-2xl" asChild>
                  <a href="tel:+491234567890">
                    <Phone className="h-4 w-4 mr-1" /> Anrufen
                  </a>
                </Button>
                <Button variant="secondary" className="rounded-2xl" asChild>
                  <a href="#">
                    Online anfragen <ChevronRight className="h-4 w-4 ml-1" />
                  </a>
                </Button>
              </div>
            </div>
            <p className="mt-3 text-xs text-slate-500">
              Datenschutz: Ihre Angaben werden vertraulich verarbeitet. Keine
              Weitergabe an Dritte.
            </p>
          </CardContent>
        </Card>
      </section>

      {/* Footer */}
      <footer className="border-t py-8">
        <div className="mx-auto max-w-6xl px-4 text-sm text-slate-500 flex flex-col md:flex-row gap-2 md:gap-6 justify-between">
          <p>© {new Date().getFullYear()} Frailty-Info · Sozial.</p>
          <div className="flex gap-4">
            <a href="/frailty" className="hover:text-slate-700">
              Frailty
            </a>
            <a href="#massnahmen" className="hover:text-slate-700">
              Maßnahmen
            </a>
            <a href="#beratung" className="hover:text-slate-700">
              Beratung
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}