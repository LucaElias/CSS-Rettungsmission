import { Link } from 'react-router-dom';
import { Home, AlertTriangle } from 'lucide-react';
import { Button } from '../components/ui';

function NotFound() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-purple-50 flex items-center justify-center">
      <div className="text-center px-4">
        <div className="mb-8">
          <AlertTriangle className="w-24 h-24 text-amber-500 mx-auto mb-4" />
          <h1 className="text-6xl font-bold text-gray-900 mb-2">404</h1>
          <h2 className="text-2xl font-semibold text-gray-700 mb-4">
            Seite nicht gefunden
          </h2>
          <p className="text-gray-600 mb-8 max-w-md mx-auto">
            Ups! Diese Seite existiert nicht. Vielleicht wurde sie gelöscht oder die URL ist falsch.
          </p>
        </div>

        <Link to="/">
          <Button variant="primary" size="lg">
            <Home className="w-5 h-5 mr-2" />
            Zur Startseite
          </Button>
        </Link>
      </div>
    </div>
  );
}

export default NotFound;
