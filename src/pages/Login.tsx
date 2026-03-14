import React, { useState } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Eye, EyeOff, LogIn, TestTube } from 'lucide-react';
import { TEST_ACCOUNTS } from '@/lib/api';

export default function Login() {
  const [credentials, setCredentials] = useState({
    id_number_or_email: '',
    password: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const from = location.state?.from?.pathname || '/';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      await login(credentials);
      
      // Rediriger vers la page appropriée selon le rôle
      if (from === '/') {
        // Si pas de redirection spécifique, aller au dashboard par défaut
        const user = JSON.parse(localStorage.getItem('user') || '{}');
        const dashboards = {
          admin: '/admin',
          prof: '/prof',
          student: '/student'
        };
        navigate(dashboards[user.role as keyof typeof dashboards] || '/');
      } else {
        navigate(from, { replace: true });
      }
    } catch (err: unknown) {
      const errorMessage = err instanceof Error ? err.message : 'Erreur de connexion';
      setError(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  const handleTestLogin = (accountKey: keyof typeof TEST_ACCOUNTS) => {
    const account = TEST_ACCOUNTS[accountKey];
    setCredentials({
      id_number_or_email: accountKey,
      password: account.password
    });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 px-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl font-bold text-gray-900">Connexion</CardTitle>
          <CardDescription>
            Accédez à votre espace de gestion de présence
          </CardDescription>
        </CardHeader>
        
        <form onSubmit={handleSubmit}>
          <CardContent className="space-y-4">
            {error && (
              <Alert variant="destructive">
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}

            {/* Comptes de test */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <div className="flex items-center space-x-2 mb-3">
                <TestTube className="h-4 w-4 text-blue-600" />
                <span className="text-sm font-medium text-blue-900">Comptes de test</span>
              </div>
              <div className="grid grid-cols-3 gap-2">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => handleTestLogin('admin@test.com')}
                  className="text-xs"
                >
                  Admin
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => handleTestLogin('prof@test.com')}
                  className="text-xs"
                >
                  Prof
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => handleTestLogin('2024001')}
                  className="text-xs"
                >
                  Étudiant
                </Button>
              </div>
              <div className="mt-2 text-xs text-blue-700">
                Cliquez sur un bouton pour remplir automatiquement les champs
              </div>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="id_number_or_email">Numéro étudiant ou Email</Label>
              <Input
                id="id_number_or_email"
                type="text"
                placeholder="Entrez votre numéro étudiant ou email"
                value={credentials.id_number_or_email}
                onChange={(e) => setCredentials(prev => ({
                  ...prev,
                  id_number_or_email: e.target.value
                }))}
                required
                disabled={isLoading}
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="password">Mot de passe</Label>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Entrez votre mot de passe"
                  value={credentials.password}
                  onChange={(e) => setCredentials(prev => ({
                    ...prev,
                    password: e.target.value
                  }))}
                  required
                  disabled={isLoading}
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                  onClick={() => setShowPassword(!showPassword)}
                  disabled={isLoading}
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4 text-gray-400" />
                  ) : (
                    <Eye className="h-4 w-4 text-gray-400" />
                  )}
                </Button>
              </div>
            </div>

            {/* Aide pour les comptes de test */}
            <div className="bg-gray-50 rounded-lg p-3 text-xs text-gray-600">
              <strong>Comptes disponibles :</strong><br/>
              • Admin: admin@test.com / admin123<br/>
              • Prof: prof@test.com / prof123<br/>
              • Étudiant: 2024001 / student123
            </div>
          </CardContent>
          
          <CardFooter className="flex flex-col space-y-4">
            <Button 
              type="submit" 
              className="w-full" 
              disabled={isLoading}
            >
              {isLoading ? (
                <div className="flex items-center space-x-2">
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                  <span>Connexion...</span>
                </div>
              ) : (
                <div className="flex items-center space-x-2">
                  <LogIn className="h-4 w-4" />
                  <span>Se connecter</span>
                </div>
              )}
            </Button>
            
            <p className="text-sm text-center text-gray-600">
              Pas encore de compte ?{' '}
              <Link to="/register" className="font-medium text-blue-600 hover:text-blue-500">
                S'inscrire
              </Link>
            </p>
          </CardFooter>
        </form>
      </Card>
    </div>
  );
}