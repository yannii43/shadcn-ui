import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { QrCode, Camera, History, User, Clock, MapPin, LogOut, AlertTriangle } from 'lucide-react';

export default function StudentHome() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const quickActions = [
    {
      title: 'Scanner QR Code',
      description: 'Commencer la vérification de présence',
      icon: QrCode,
      action: () => navigate('/student/scan'),
      color: 'bg-blue-500 hover:bg-blue-600',
    },
    {
      title: 'Sortir du cours',
      description: 'Enregistrer ma sortie de cours',
      icon: LogOut,
      action: () => navigate('/student/exit?sessionId=123'),
      color: 'bg-orange-500 hover:bg-orange-600',
    },
    {
      title: 'Historique',
      description: 'Voir mes présences',
      icon: History,
      action: () => navigate('/student/history'),
      color: 'bg-green-500 hover:bg-green-600',
    },
    {
      title: 'Mon Profil',
      description: 'Gérer mon compte',
      icon: User,
      action: () => navigate('/student/profile'),
      color: 'bg-purple-500 hover:bg-purple-600',
    },
  ];

  const todaySchedule = [
    {
      time: '08:00 - 10:00',
      subject: 'Mathématiques',
      room: 'Salle A101',
      status: 'present' as const,
    },
    {
      time: '10:15 - 12:15',
      subject: 'Gestion Budgétaire',
      room: 'Salle A302',
      status: 'in_progress' as const,
    },
    {
      time: '14:00 - 16:00',
      subject: 'Informatique',
      room: 'Salle C305',
      status: 'upcoming' as const,
    },
  ];

  // Notification de fin de cours
  const endingSession = {
    subject: 'Gestion Budgétaire',
    room: 'A302',
    timeLeft: 5, // minutes
  };

  const getStatusBadge = (status: 'present' | 'absent' | 'upcoming' | 'in_progress') => {
    switch (status) {
      case 'present':
        return <Badge className="bg-green-100 text-green-800">Présent</Badge>;
      case 'absent':
        return <Badge variant="destructive">Absent</Badge>;
      case 'in_progress':
        return <Badge className="bg-blue-100 text-blue-800">En cours</Badge>;
      case 'upcoming':
        return <Badge variant="secondary">À venir</Badge>;
      default:
        return null;
    }
  };

  return (
    <div className="space-y-6">
      {/* Welcome Header */}
      <div className="text-center space-y-2">
        <h1 className="text-2xl font-bold text-gray-900">
          Bonjour {user?.name || user?.email} 👋
        </h1>
        <p className="text-gray-600">
          Prêt à marquer votre présence aujourd'hui ?
        </p>
      </div>

      {/* End Session Alert */}
      <Card className="bg-red-50 border-red-200">
        <CardContent className="p-4">
          <div className="flex items-center space-x-3">
            <AlertTriangle className="h-5 w-5 text-red-600" />
            <div className="flex-1">
              <h3 className="font-medium text-red-900">Fin de cours imminente</h3>
              <p className="text-sm text-red-700">
                {endingSession.subject} se termine dans {endingSession.timeLeft} minutes
              </p>
            </div>
            <Button
              size="sm"
              onClick={() => navigate(`/student/end-session?sessionId=123`)}
              className="bg-red-600 hover:bg-red-700"
            >
              Confirmer présence
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {quickActions.map((action, index) => {
          const IconComponent = action.icon;
          return (
            <Card key={index} className="cursor-pointer hover:shadow-md transition-shadow">
              <CardContent className="p-4">
                <Button
                  onClick={action.action}
                  className={`w-full h-auto p-4 ${action.color} text-white flex flex-col items-center space-y-3`}
                >
                  <IconComponent className="h-6 w-6" />
                  <div className="text-center">
                    <div className="font-semibold text-sm">{action.title}</div>
                    <div className="text-xs opacity-90">{action.description}</div>
                  </div>
                </Button>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Today's Schedule */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Clock className="h-5 w-5" />
            <span>Planning d'aujourd'hui</span>
          </CardTitle>
          <CardDescription>
            Vos cours du {new Date().toLocaleDateString('fr-FR', { 
              weekday: 'long', 
              year: 'numeric', 
              month: 'long', 
              day: 'numeric' 
            })}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {todaySchedule.map((course, index) => (
              <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div className="flex-1">
                  <div className="flex items-center space-x-3">
                    <div className="text-sm font-medium text-gray-900">{course.time}</div>
                    {getStatusBadge(course.status)}
                  </div>
                  <div className="mt-1">
                    <div className="font-semibold text-gray-900">{course.subject}</div>
                    <div className="flex items-center space-x-1 text-sm text-gray-600">
                      <MapPin className="h-3 w-3" />
                      <span>{course.room}</span>
                    </div>
                  </div>
                </div>
                <div className="flex flex-col space-y-1">
                  {course.status === 'upcoming' && (
                    <Button
                      size="sm"
                      onClick={() => navigate('/student/scan')}
                      className="text-xs"
                    >
                      Scanner QR
                    </Button>
                  )}
                  {course.status === 'in_progress' && (
                    <>
                      <Button
                        size="sm"
                        onClick={() => navigate('/student/exit?sessionId=123')}
                        variant="outline"
                        className="text-xs"
                      >
                        Sortir
                      </Button>
                      <Button
                        size="sm"
                        onClick={() => navigate('/student/end-session?sessionId=123')}
                        className="text-xs bg-red-600 hover:bg-red-700"
                      >
                        Fin de cours
                      </Button>
                    </>
                  )}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 gap-4">
        <Card>
          <CardContent className="p-6 text-center">
            <div className="text-2xl font-bold text-green-600">85%</div>
            <div className="text-sm text-gray-600">Taux de présence</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6 text-center">
            <div className="text-2xl font-bold text-blue-600">12</div>
            <div className="text-sm text-gray-600">Cours cette semaine</div>
          </CardContent>
        </Card>
      </div>

      {/* Instructions */}
      <Card className="bg-orange-50 border-orange-200">
        <CardContent className="p-4">
          <div className="flex items-start space-x-3">
            <Camera className="h-5 w-5 text-orange-600 mt-0.5" />
            <div>
              <h3 className="font-medium text-orange-900">Gestion de présence</h3>
              <div className="text-sm text-orange-700 mt-1 space-y-1">
                <p><strong>Entrée :</strong> Scanner QR + reconnaissance faciale</p>
                <p><strong>Sortie :</strong> Reconnaissance faciale + géolocalisation</p>
                <p><strong>Fin de cours :</strong> Confirmation automatique requise</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}