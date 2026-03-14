import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Play, Users, BookOpen, TrendingUp, Calendar } from 'lucide-react';

export default function ProfDashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const currentSession = {
    subject: 'Gestion Budgétaire',
    room: 'A302',
    time: '08:00 - 10:00',
    studentsPresent: 2,
    totalStudents: 5,
    isActive: true,
  };

  const todayStats = [
    {
      title: 'Cette semaine',
      value: '2h',
      icon: Calendar,
      color: 'text-blue-600',
    },
    {
      title: 'Étudiants actifs',
      value: '5',
      icon: Users,
      color: 'text-green-600',
    },
    {
      title: 'Taux présence',
      value: '40%',
      icon: TrendingUp,
      color: 'text-orange-600',
    },
    {
      title: 'Séances terminées',
      value: '0',
      icon: BookOpen,
      color: 'text-red-600',
    },
  ];

  const upcomingCourses = [
    {
      date: '09/10/2025',
      subject: 'Mathématiques',
      room: 'B101',
      time: '10:00 - 12:00',
    },
    {
      date: '10/10/2025',
      subject: 'Statistiques',
      room: 'C205',
      time: '14:00 - 16:00',
    },
  ];

  const quickActions = [
    {
      title: 'Mes matières',
      description: 'Gérer mes cours',
      icon: BookOpen,
      color: 'bg-blue-100 text-blue-600',
    },
    {
      title: 'Statistiques',
      description: 'Analyser les résultats',
      icon: TrendingUp,
      color: 'bg-green-100 text-green-600',
    },
    {
      title: 'Mes étudiants',
      description: 'Liste et présences',
      icon: Users,
      color: 'bg-orange-100 text-orange-600',
    },
  ];

  return (
    <div className="space-y-6">
      {/* Welcome Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            Bonjour {user?.name || 'M. Diouf'} 👋
          </h1>
          <p className="text-gray-600">Tableau de bord professeur</p>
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
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {todayStats.map((stat, index) => {
          const IconComponent = stat.icon;
          return (
            <Card key={index}>
              <CardContent className="p-4 text-center">
                <IconComponent className={`h-6 w-6 mx-auto mb-2 ${stat.color}`} />
                <div className="text-xl font-bold text-gray-900">{stat.value}</div>
                <div className="text-sm text-gray-600">{stat.title}</div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Current Session */}
      {currentSession.isActive && (
        <Card className="bg-blue-50 border-blue-200">
          <CardHeader>
            <CardTitle className="text-blue-900">Cours en cours !</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="bg-blue-600 text-white rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-lg font-semibold">{currentSession.subject}</h3>
                <Button
                  onClick={() => navigate('/prof/session')}
                  size="sm"
                  variant="secondary"
                >
                  Gérer la séance
                </Button>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span>{currentSession.room}</span>
                <span>{currentSession.time}</span>
              </div>
              <div className="mt-2 text-sm">
                {currentSession.studentsPresent}/{currentSession.totalStudents} étudiants présents
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Actions rapides</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {quickActions.map((action, index) => {
              const IconComponent = action.icon;
              return (
                <Button
                  key={index}
                  variant="outline"
                  className="h-auto p-4 flex flex-col items-center space-y-2"
                >
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center ${action.color}`}>
                    <IconComponent className="h-6 w-6" />
                  </div>
                  <div className="text-center">
                    <div className="font-semibold">{action.title}</div>
                    <div className="text-xs text-gray-600">{action.description}</div>
                  </div>
                </Button>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Upcoming Courses */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Calendar className="h-5 w-5" />
            <span>Mes cours</span>
          </CardTitle>
          <CardDescription>
            Planning et historique complet
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {upcomingCourses.map((course, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div>
                  <div className="font-medium">{course.subject}</div>
                  <div className="text-sm text-gray-600">
                    {course.room} • {course.time}
                  </div>
                </div>
                <Badge variant="secondary">{course.date}</Badge>
              </div>
            ))}
          </div>
          <Button variant="outline" className="w-full mt-4">
            Historique complet
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}