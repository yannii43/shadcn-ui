import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Plus, Users, BarChart3, Calendar, Clock, TrendingUp } from 'lucide-react';

export default function AdminDashboard() {
  const navigate = useNavigate();

  const stats = [
    {
      title: 'Étudiants actifs',
      value: '247',
      change: '+12%',
      icon: Users,
      color: 'text-blue-600',
    },
    {
      title: 'Taux de présence',
      value: '78%',
      change: '+5%',
      icon: TrendingUp,
      color: 'text-green-600',
    },
    {
      title: 'Séances aujourd\'hui',
      value: '15',
      change: '0%',
      icon: Calendar,
      color: 'text-orange-600',
    },
    {
      title: 'Séances terminées',
      value: '8',
      change: '+3',
      icon: Clock,
      color: 'text-purple-600',
    },
  ];

  const recentSessions = [
    {
      id: '1',
      subject: 'Mathématiques Avancées',
      room: 'A101',
      time: '08:00 - 10:00',
      professor: 'Dr. Martin',
      attendance: 23,
      total: 28,
      status: 'completed' as const,
    },
    {
      id: '2',
      subject: 'Physique Quantique',
      room: 'B203',
      time: '10:15 - 12:15',
      professor: 'Prof. Dubois',
      attendance: 19,
      total: 25,
      status: 'in_progress' as const,
    },
    {
      id: '3',
      subject: 'Informatique',
      room: 'C305',
      time: '14:00 - 16:00',
      professor: 'Dr. Leroy',
      attendance: 0,
      total: 30,
      status: 'upcoming' as const,
    },
  ];

  const quickActions = [
    {
      title: 'Créer une séance',
      description: 'Programmer une nouvelle séance de cours',
      action: () => navigate('/admin/sessions/new'),
      icon: Plus,
    },
    {
      title: 'Analytics',
      description: 'Voir les rapports détaillés',
      action: () => navigate('/admin/analytics'),
      icon: BarChart3,
    },
  ];

  const getStatusBadge = (status: 'completed' | 'in_progress' | 'upcoming') => {
    switch (status) {
      case 'completed':
        return <Badge className="bg-green-100 text-green-800">Terminée</Badge>;
      case 'in_progress':
        return <Badge className="bg-blue-100 text-blue-800">En cours</Badge>;
      case 'upcoming':
        return <Badge variant="secondary">À venir</Badge>;
      default:
        return null;
    }
  };

  const getAttendanceColor = (attendance: number, total: number) => {
    const rate = attendance / total;
    if (rate >= 0.8) return 'text-green-600';
    if (rate >= 0.6) return 'text-orange-600';
    return 'text-red-600';
  };

  return (
    <div className="space-y-6">
      {/* Welcome Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Tableau de bord Responsable</h1>
          <p className="text-gray-600">
            Vue d'ensemble des activités du {new Date().toLocaleDateString('fr-FR')}
          </p>
        </div>
        <div className="text-right">
          <div className="text-2xl font-bold text-gray-900">
            {new Date().toLocaleTimeString('fr-FR', { 
              hour: '2-digit', 
              minute: '2-digit' 
            })}
          </div>
          <div className="text-sm text-gray-600">Aujourd'hui</div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => {
          const IconComponent = stat.icon;
          return (
            <Card key={index}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                    <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                    <p className="text-xs text-green-600">{stat.change} vs hier</p>
                  </div>
                  <IconComponent className={`h-8 w-8 ${stat.color}`} />
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {quickActions.map((action, index) => {
          const IconComponent = action.icon;
          return (
            <Card key={index} className="cursor-pointer hover:shadow-md transition-shadow">
              <CardContent className="p-6">
                <Button
                  onClick={action.action}
                  variant="outline"
                  className="w-full h-auto p-4 flex items-center space-x-4"
                >
                  <IconComponent className="h-6 w-6 text-blue-600" />
                  <div className="text-left">
                    <div className="font-semibold">{action.title}</div>
                    <div className="text-sm text-gray-600">{action.description}</div>
                  </div>
                </Button>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Recent Sessions */}
      <Card>
        <CardHeader>
          <CardTitle>Séances récentes</CardTitle>
          <CardDescription>
            Aperçu des séances d'aujourd'hui et de leur taux de présence
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {recentSessions.map((session) => (
              <div
                key={session.id}
                className="flex items-center justify-between p-4 bg-gray-50 rounded-lg cursor-pointer hover:bg-gray-100 transition-colors"
                onClick={() => navigate(`/admin/sessions/${session.id}`)}
              >
                <div className="flex-1">
                  <div className="flex items-center space-x-3">
                    <div className="font-semibold text-gray-900">{session.subject}</div>
                    {getStatusBadge(session.status)}
                  </div>
                  <div className="mt-1 text-sm text-gray-600">
                    {session.professor} • {session.room} • {session.time}
                  </div>
                </div>
                <div className="text-right">
                  <div className={`font-semibold ${getAttendanceColor(session.attendance, session.total)}`}>
                    {session.attendance}/{session.total}
                  </div>
                  <div className="text-xs text-gray-500">
                    {Math.round((session.attendance / session.total) * 100)}% présence
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}