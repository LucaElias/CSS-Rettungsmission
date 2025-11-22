import { Link } from 'react-router-dom';
import { ArrowLeft, BookOpen, Users, Lightbulb, Github } from 'lucide-react';
import { Button, Card } from '../components/ui';

function About() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-purple-50">
      <div className="container mx-auto px-4 py-16 max-w-4xl">
        {/* Back Button */}
        <Link to="/" className="inline-flex items-center text-purple-600 hover:text-purple-700 mb-8">
          <ArrowLeft className="w-5 h-5 mr-2" />
          Zurück zur Startseite
        </Link>

        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Über CSS Rettungsmission
          </h1>
          <p className="text-xl text-gray-600">
            Eine gamifizierte CSS-Lernplattform für Berufsschulen
          </p>
        </div>

        {/* Mission Statement */}
        <Card className="mb-8">
          <Card.Content>
            <h2 className="text-2xl font-semibold mb-4 flex items-center">
              <Lightbulb className="w-6 h-6 mr-2 text-purple-600" />
              Unsere Mission
            </h2>
            <p className="text-gray-700 mb-4">
              CSS Rettungsmission macht das Lernen von CSS zu einem interaktiven Abenteuer.
              Statt trockener Theorie debuggen Schüler:innen defekte Webseiten und lernen
              durch sofortiges visuelles Feedback.
            </p>
            <p className="text-gray-700">
              Entwickelt speziell für Berufsschüler:innen im Bereich Mediengestaltung Digital & Print,
              basiert die Plattform auf bewährten didaktischen Konzepten wie dem PRIMM-Framework und
              Cognitive Apprenticeship.
            </p>
          </Card.Content>
        </Card>

        {/* For Teachers */}
        <Card className="mb-8">
          <Card.Content>
            <h2 className="text-2xl font-semibold mb-4 flex items-center">
              <Users className="w-6 h-6 mr-2 text-green-600" />
              Für Lehrkräfte
            </h2>
            <div className="space-y-4">
              <div>
                <h3 className="font-semibold text-lg mb-2">Einfach zu integrieren</h3>
                <p className="text-gray-700">
                  Kein Setup erforderlich - einfach den Link teilen und loslegen!
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-lg mb-2">Didaktisch fundiert</h3>
                <ul className="list-disc list-inside text-gray-700 space-y-1 ml-4">
                  <li><strong>PRIMM-Framework:</strong> Predict, Run, Investigate, Modify, Make</li>
                  <li><strong>Cognitive Apprenticeship:</strong> Modeling, Scaffolding, Fading</li>
                  <li><strong>Gamification:</strong> Selbstbestimmungstheorie (Autonomie, Kompetenz, Verbundenheit)</li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold text-lg mb-2">Selbstgesteuertes Lernen</h3>
                <p className="text-gray-700">
                  Gestufte Hilfen ermöglichen individuelles Lerntempo. Reflexionsprompts fördern Metakognition.
                </p>
              </div>
            </div>
          </Card.Content>
        </Card>

        {/* Tech Stack */}
        <Card className="mb-8">
          <Card.Content>
            <h2 className="text-2xl font-semibold mb-4 flex items-center">
              <BookOpen className="w-6 h-6 mr-2 text-purple-600" />
              Technologie
            </h2>
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <h3 className="font-semibold mb-2">Frontend</h3>
                <ul className="list-disc list-inside text-gray-700 space-y-1">
                  <li>React 18+ mit Vite</li>
                  <li>Tailwind CSS</li>
                  <li>Monaco Editor (VS Code)</li>
                  <li>React Router v6</li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold mb-2">Features</h3>
                <ul className="list-disc list-inside text-gray-700 space-y-1">
                  <li>Live-Code-Editor</li>
                  <li>Sofortiges visuelles Feedback</li>
                  <li>Gestufte Hilfen</li>
                  <li>LocalStorage Fortschritt</li>
                </ul>
              </div>
            </div>
          </Card.Content>
        </Card>

        {/* Open Source */}
        <Card className="mb-8 bg-gradient-to-r from-purple-600 to-purple-700 text-white">
          <Card.Content>
            <h2 className="text-2xl font-semibold mb-4 flex items-center">
              <Github className="w-6 h-6 mr-2" />
              Open Educational Resource (OER)
            </h2>
            <p className="mb-4">
              CSS Rettungsmission ist ein Open-Source-Projekt unter MIT-Lizenz.
              Das bedeutet: <strong>kostenlos, frei verwendbar und anpassbar!</strong>
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                href="https://github.com/DEIN-USERNAME/CSS-Rettungsmission"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block"
              >
                <Button variant="secondary">
                  <Github className="w-5 h-5 mr-2" />
                  Auf GitHub ansehen
                </Button>
              </a>
              <a
                href="https://github.com/DEIN-USERNAME/CSS-Rettungsmission/blob/main/CONTRIBUTING.md"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block"
              >
                <Button variant="ghost" className="!text-white hover:!bg-purple-800">
                  Mithelfen
                </Button>
              </a>
            </div>
          </Card.Content>
        </Card>

        {/* Credits */}
        <div className="text-center text-gray-600 mt-12">
          <p className="mb-2">
            Entwickelt mit ❤️ für besseren Informatikunterricht
          </p>
          <p className="text-sm">
            © 2024 CSS Rettungsmission | MIT License
          </p>
        </div>
      </div>
    </div>
  );
}

export default About;
