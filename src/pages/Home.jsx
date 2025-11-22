import { Link } from 'react-router-dom';
import { Rocket, BookOpen, Trophy, Sparkles } from 'lucide-react';
import { Button, Card, Badge } from '../components/ui';

function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-purple-50">
      {/* Hero Section */}
      <section className="container mx-auto px-4 py-16 text-center">
        <div className="max-w-4xl mx-auto">
          <div className="inline-block mb-6 animate-bounce">
            <Rocket className="w-20 h-20 text-purple-600" />
          </div>

          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            CSS Rettungsmission
          </h1>

          <p className="text-xl md:text-2xl text-gray-600 mb-8">
            Lerne CSS durch praktisches Debugging defekter Webseiten
          </p>

          <div className="flex flex-wrap gap-4 justify-center mb-12">
            <Link to="/level/1">
              <Button variant="primary" size="lg">
                <Sparkles className="w-5 h-5 mr-2" />
                Jetzt starten
              </Button>
            </Link>
            <Link to="/about">
              <Button variant="secondary" size="lg">
                <BookOpen className="w-5 h-5 mr-2" />
                Mehr erfahren
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Level Overview */}
      <section className="container mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-center mb-12">
          Verfügbare Levels
        </h2>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {/* Level 1 */}
          <Card>
            <Card.Header>
              <div className="flex items-center justify-between mb-2">
                <Card.Title>Level 1</Card.Title>
                <Badge variant="success">Verfügbar</Badge>
              </div>
            </Card.Header>
            <Card.Content>
              <h3 className="text-xl font-semibold mb-3">Der unsichtbare Text</h3>
              <p className="text-gray-600 mb-4">
                Lerne die Grundlagen von <code className="bg-purple-100 px-1 rounded">color</code> und{' '}
                <code className="bg-purple-100 px-1 rounded">background-color</code>,
                indem du einen unsichtbaren Text wieder sichtbar machst.
              </p>
              <div className="space-y-2 mb-6">
                <div className="flex items-center text-sm text-gray-500">
                  <span className="w-24">Schwierigkeit:</span>
                  <div className="flex gap-1">
                    <div className="w-3 h-3 rounded-full bg-green-500"></div>
                    <div className="w-3 h-3 rounded-full bg-gray-300"></div>
                    <div className="w-3 h-3 rounded-full bg-gray-300"></div>
                  </div>
                </div>
                <div className="flex items-center text-sm text-gray-500">
                  <span className="w-24">Dauer:</span>
                  <span>10-15 Minuten</span>
                </div>
              </div>
              <Link to="/level/1" className="block">
                <Button variant="primary" className="w-full">
                  Level starten
                </Button>
              </Link>
            </Card.Content>
          </Card>

          {/* Level 2 */}
          <Card>
            <Card.Header>
              <div className="flex items-center justify-between mb-2">
                <Card.Title>Level 2</Card.Title>
                <Badge variant="warning">Bald verfügbar</Badge>
              </div>
            </Card.Header>
            <Card.Content>
              <h3 className="text-xl font-semibold mb-3">Größenverhältnisse</h3>
              <p className="text-gray-600 mb-4">
                Erkunde <code className="bg-gray-100 px-1 rounded">font-size</code>,
                <code className="bg-gray-100 px-1 rounded">width</code> und{' '}
                <code className="bg-gray-100 px-1 rounded">height</code>,
                um ein chaotisches Layout zu reparieren.
              </p>
              <div className="space-y-2 mb-6">
                <div className="flex items-center text-sm text-gray-500">
                  <span className="w-24">Schwierigkeit:</span>
                  <div className="flex gap-1">
                    <div className="w-3 h-3 rounded-full bg-amber-500"></div>
                    <div className="w-3 h-3 rounded-full bg-amber-500"></div>
                    <div className="w-3 h-3 rounded-full bg-gray-300"></div>
                  </div>
                </div>
                <div className="flex items-center text-sm text-gray-500">
                  <span className="w-24">Dauer:</span>
                  <span>15-20 Minuten</span>
                </div>
              </div>
              <Button variant="secondary" className="w-full" disabled>
                Bald verfügbar
              </Button>
            </Card.Content>
          </Card>

          {/* Level 3 */}
          <Card>
            <Card.Header>
              <div className="flex items-center justify-between mb-2">
                <Card.Title>Level 3</Card.Title>
                <Badge variant="warning">Bald verfügbar</Badge>
              </div>
            </Card.Header>
            <Card.Content>
              <h3 className="text-xl font-semibold mb-3">Box-Model</h3>
              <p className="text-gray-600 mb-4">
                Meistere <code className="bg-gray-100 px-1 rounded">margin</code>,
                <code className="bg-gray-100 px-1 rounded">padding</code> und{' '}
                <code className="bg-gray-100 px-1 rounded">border</code>,
                um überlappende Elemente zu ordnen.
              </p>
              <div className="space-y-2 mb-6">
                <div className="flex items-center text-sm text-gray-500">
                  <span className="w-24">Schwierigkeit:</span>
                  <div className="flex gap-1">
                    <div className="w-3 h-3 rounded-full bg-red-500"></div>
                    <div className="w-3 h-3 rounded-full bg-red-500"></div>
                    <div className="w-3 h-3 rounded-full bg-red-500"></div>
                  </div>
                </div>
                <div className="flex items-center text-sm text-gray-500">
                  <span className="w-24">Dauer:</span>
                  <span>20-30 Minuten</span>
                </div>
              </div>
              <Button variant="secondary" className="w-full" disabled>
                Bald verfügbar
              </Button>
            </Card.Content>
          </Card>
        </div>
      </section>

      {/* Features */}
      <section className="container mx-auto px-4 py-16 bg-gradient-to-r from-purple-100 to-purple-50 rounded-3xl my-16">
        <h2 className="text-3xl font-bold text-center mb-12">
          Warum CSS Rettungsmission?
        </h2>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-purple-600 text-white mb-4">
              <BookOpen className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Praxisorientiert</h3>
            <p className="text-gray-600">
              Lerne durch echtes Debugging - keine trockene Theorie!
            </p>
          </div>

          <div className="text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-green-600 text-white mb-4">
              <Sparkles className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Sofortiges Feedback</h3>
            <p className="text-gray-600">
              Sieh deine Änderungen live und erhalte direktes Feedback.
            </p>
          </div>

          <div className="text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-amber-600 text-white mb-4">
              <Trophy className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Gamifiziert</h3>
            <p className="text-gray-600">
              Verdiene Achievements und tracke deinen Fortschritt.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
