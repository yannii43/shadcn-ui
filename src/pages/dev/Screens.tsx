import React from 'react';
import { Link } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ExternalLink, Monitor, Smartphone, Tablet, Users } from 'lucide-react';

export default function DevScreens() {
  const screens = [
    // Admin screens
    { route: '/admin', title: 'Tableau de bord Responsable', role: 'admin', file: 'admin_dashboard.png' },
    { route: '/admin/sessions/new', title: 'Créer une séance', role: 'admin', file: 'admin_create_session.png' },
    { route: '/admin/sessions/1', title: 'Détail séance', role: 'admin', file: 'admin_session_detail.png' },
    { route: '/admin/analytics', title: 'Analytics & Rapports', role: 'admin', file: 'admin_analytics.png' },
    
    // Prof screens
    { route: '/prof', title: 'Tableau de bord Professeur', role: 'prof', file: 'prof_dashboard.png' },
    { route: '/prof/session', title: 'Gestion de séance', role: 'prof', file: 'prof_session.png' },
    
    // Student screens
    { route: '/student', title: 'Accueil Étudiant', role: 'student', file: 'student_home.png' },
    { route: '/student/scan', title: 'Scanner QR Code', role: 'student', file: 'student_scan.png' },
    { route: '/student/face', title: 'Vérification faciale', role: 'student', file: 'student_face.png' },
    { route: '/student/history', title: 'Historique des présences', role: 'student', file: null },
    { route: '/student/profile', title: 'Mon profil', role: 'student', file: null },
    
    // Other screens
    { route: '/tablet', title: 'Affichage salle (Tablette)', role: 'public', file: 'tablet_room_display.png' },
    { route: '/login', title: 'Connexion', role: 'public', file: 'home.png' },
    { route: '/register', title: 'Inscription', role: 'public', file: null },
  ];

  const getRoleBadge = (role: string) => {
    const colors = {
      admin: 'bg-red-100 text-red-800',
      prof: 'bg-green-100 text-green-800',
      student: 'bg-orange-100 text-orange-800',
      public: 'bg-gray-100 text-gray-800',
    };
    
    const labels = {
      admin: 'Responsable',
      prof: 'Professeur',
      student: 'Étudiant',
      public: 'Public',
    };

    return (
      <Badge className={colors[role as keyof typeof colors]}>
        {labels[role as keyof typeof labels]}
      </Badge>
    );
  };

  const getDeviceIcon = (role: string) => {
    if (role === 'public' && role === 'tablet') return <Tablet className="h-4 w-4" />;
    if (role === 'student') return <Smartphone className="h-4 w-4" />;
    return <Monitor className="h-4 w-4" />;
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Header */}
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold text-gray-900">Écrans de l'application</h1>
        <p className="text-gray-600">
          Liste complète des écrans disponibles pour les tests et la QA
        </p>
      </div>

      {/* Quick Access */}
      <Card className="bg-blue-50 border-blue-200">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-semibold text-blue-900">Accès rapide</h3>
              <p className="text-sm text-blue-700">Utilisez des comptes de test pré-configurés</p>
            </div>
            <Button asChild>
              <Link to="/dev/accounts" className="flex items-center space-x-2">
                <Users className="h-4 w-4" />
                <span>Comptes de test</span>
              </Link>
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Screens Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {screens.map((screen, index) => (
          <Card key={index} className="hover:shadow-md transition-shadow">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                {getRoleBadge(screen.role)}
                {getDeviceIcon(screen.role)}
              </div>
              <CardTitle className="text-lg">{screen.title}</CardTitle>
              <CardDescription className="font-mono text-xs">
                {screen.route}
              </CardDescription>
            </CardHeader>
            
            <CardContent className="space-y-4">
              {/* Screenshot preview */}
              {screen.file && (
                <div className="bg-gray-100 rounded-lg p-4 text-center">
                  <img
                    src={`/assets/${screen.file}`}
                    alt={screen.title}
                    className="max-w-full h-32 object-contain mx-auto rounded"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.style.display = 'none';
                    }}
                  />
                </div>
              )}
              
              {/* Action buttons */}
              <div className="space-y-2">
                <Button asChild className="w-full" size="sm">
                  <Link to={screen.route} className="flex items-center space-x-2">
                    <ExternalLink className="h-4 w-4" />
                    <span>Voir l'écran</span>
                  </Link>
                </Button>
                
                {screen.file && (
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="w-full"
                    onClick={() => window.open(`/assets/${screen.file}`, '_blank')}
                  >
                    Voir le design original
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Instructions */}
      <Card className="bg-green-50 border-green-200">
        <CardContent className="p-6">
          <h3 className="font-semibold text-green-900 mb-2">Instructions pour les tests</h3>
          <div className="text-sm text-green-800 space-y-1">
            <p>• Utilisez les <Link to="/dev/accounts" className="font-medium underline">comptes de test</Link> pour vous connecter rapidement</p>
            <p>• Testez les fonctionnalités d'authentification et de navigation</p>
            <p>• Vérifiez la responsivité sur différentes tailles d'écran</p>
            <p>• Comparez avec les designs originaux via "Voir le design original"</p>
          </div>
        </CardContent>
      </Card>

      {/* API Status */}
      <Card className="bg-yellow-50 border-yellow-200">
        <CardContent className="p-6">
          <h3 className="font-semibold text-yellow-900 mb-2">Status API</h3>
          <p className="text-sm text-yellow-800">
            L'API backend n'est pas encore connectée. Les fonctionnalités utilisent des données simulées.
            Configurez la variable <code className="bg-yellow-200 px-1 rounded">VITE_API_BASE</code> dans votre fichier .env pour connecter l'API.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}