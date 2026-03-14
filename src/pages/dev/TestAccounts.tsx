import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { User, LogIn, Copy } from 'lucide-react';
import { toast } from 'sonner';

export default function TestAccounts() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const testAccounts = [
    {
      role: 'admin' as const,
      name: 'Marie Responsable',
      email: 'admin@test.com',
      id_number: 'ADM001',
      password: 'admin123',
      description: 'Accès complet - Gestion des séances, analytics, administration',
      dashboard: '/admin',
      color: 'bg-red-100 text-red-800',
    },
    {
      role: 'prof' as const,
      name: 'M. Diouf',
      email: 'prof@test.com',
      id_number: 'PROF001',
      password: 'prof123',
      description: 'Gestion des cours, suivi des présences, QR codes',
      dashboard: '/prof',
      color: 'bg-green-100 text-green-800',
    },
    {
      role: 'student' as const,
      name: 'Alice Étudiante',
      email: 'student@test.com',
      id_number: 'STU001',
      password: 'student123',
      description: 'Scan QR, vérification faciale, historique des présences',
      dashboard: '/student',
      color: 'bg-orange-100 text-orange-800',
    },
  ];

  const handleQuickLogin = async (account: typeof testAccounts[0]) => {
    try {
      // Simuler une connexion réussie avec les données de test
      const mockUser = {
        id: account.id_number,
        id_number: account.id_number,
        email: account.email,
        role: account.role,
        name: account.name,
      };

      const mockToken = `mock_token_${account.role}_${Date.now()}`;

      // Stocker les données simulées
      localStorage.setItem('auth_token', mockToken);
      localStorage.setItem('user', JSON.stringify(mockUser));

      toast.success(`Connexion réussie en tant que ${account.name}`);
      
      // Rediriger vers le dashboard approprié
      navigate(account.dashboard);
    } catch (error) {
      toast.error('Erreur lors de la connexion de test');
    }
  };

  const copyCredentials = (account: typeof testAccounts[0]) => {
    const credentials = `Email: ${account.email}\nMot de passe: ${account.password}`;
    navigator.clipboard.writeText(credentials);
    toast.success('Identifiants copiés dans le presse-papiers');
  };

  const getRoleLabel = (role: string) => {
    switch (role) {
      case 'admin': return 'Responsable';
      case 'prof': return 'Professeur';
      case 'student': return 'Étudiant';
      default: return role;
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold text-gray-900">Comptes de Test</h1>
        <p className="text-gray-600">
          Utilisez ces comptes pour tester les différents rôles de l'application
        </p>
      </div>

      {/* Test Accounts Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {testAccounts.map((account, index) => (
          <Card key={index} className="hover:shadow-md transition-shadow">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between mb-2">
                <Badge className={account.color}>
                  {getRoleLabel(account.role)}
                </Badge>
                <User className="h-5 w-5 text-gray-400" />
              </div>
              <CardTitle className="text-xl">{account.name}</CardTitle>
              <CardDescription className="text-sm">
                {account.description}
              </CardDescription>
            </CardHeader>
            
            <CardContent className="space-y-4">
              {/* Credentials */}
              <div className="bg-gray-50 p-4 rounded-lg space-y-2">
                <div className="text-sm">
                  <span className="font-medium">Email:</span> {account.email}
                </div>
                <div className="text-sm">
                  <span className="font-medium">ID:</span> {account.id_number}
                </div>
                <div className="text-sm">
                  <span className="font-medium">Mot de passe:</span> {account.password}
                </div>
              </div>

              {/* Actions */}
              <div className="space-y-2">
                <Button
                  onClick={() => handleQuickLogin(account)}
                  className="w-full flex items-center space-x-2"
                >
                  <LogIn className="h-4 w-4" />
                  <span>Connexion rapide</span>
                </Button>
                
                <Button
                  variant="outline"
                  onClick={() => copyCredentials(account)}
                  className="w-full flex items-center space-x-2"
                >
                  <Copy className="h-4 w-4" />
                  <span>Copier les identifiants</span>
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Instructions */}
      <Card className="bg-blue-50 border-blue-200">
        <CardContent className="p-6">
          <h3 className="font-semibold text-blue-900 mb-4">Instructions d'utilisation</h3>
          <div className="space-y-3 text-sm text-blue-800">
            <div className="flex items-start space-x-2">
              <div className="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0">
                1
              </div>
              <div>
                <strong>Connexion rapide :</strong> Cliquez sur "Connexion rapide" pour vous connecter automatiquement avec le compte sélectionné.
              </div>
            </div>
            <div className="flex items-start space-x-2">
              <div className="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0">
                2
              </div>
              <div>
                <strong>Connexion manuelle :</strong> Copiez les identifiants et utilisez-les sur la page de connexion normale.
              </div>
            </div>
            <div className="flex items-start space-x-2">
              <div className="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0">
                3
              </div>
              <div>
                <strong>Test des fonctionnalités :</strong> Chaque rôle a accès à des pages et fonctionnalités spécifiques selon ses permissions.
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Quick Links */}
      <Card>
        <CardHeader>
          <CardTitle>Liens rapides</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Button
              variant="outline"
              onClick={() => navigate('/login')}
              className="w-full"
            >
              Page de connexion
            </Button>
            <Button
              variant="outline"
              onClick={() => navigate('/register')}
              className="w-full"
            >
              Page d'inscription
            </Button>
            <Button
              variant="outline"
              onClick={() => navigate('/dev/screens')}
              className="w-full"
            >
              Liste des écrans
            </Button>
            <Button
              variant="outline"
              onClick={() => navigate('/tablet')}
              className="w-full"
            >
              Interface tablette
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}