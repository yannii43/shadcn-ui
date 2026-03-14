import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { BarChart3, TrendingUp, Users, Calendar, Download, Filter } from 'lucide-react';

export default function AdminAnalytics() {
  const stats = [
    {
      title: 'Taux de présence moyen',
      value: '78.5%',
      change: '+2.3%',
      trend: 'up' as const,
      icon: TrendingUp,
    },
    {
      title: 'Total étudiants',
      value: '247',
      change: '+12',
      trend: 'up' as const,
      icon: Users,
    },
    {
      title: 'Séances ce mois',
      value: '156',
      change: '+8',
      trend: 'up' as const,
      icon: Calendar,
    },
    {
      title: 'Moyenne par séance',
      value: '23.4',
      change: '-1.2',
      trend: 'down' as const,
      icon: BarChart3,
    },
  ];

  const subjectStats = [
    { subject: 'Mathématiques', sessions: 45, attendance: 82, avgStudents: 25 },
    { subject: 'Physique', sessions: 38, attendance: 75, avgStudents: 22 },
    { subject: 'Informatique', sessions: 42, attendance: 88, avgStudents: 28 },
    { subject: 'Chimie', sessions: 31, attendance: 71, avgStudents: 19 },
  ];

  const recentTrends = [
    { period: 'Cette semaine', attendance: 85, sessions: 12 },
    { period: 'Semaine dernière', attendance: 78, sessions: 15 },
    { period: 'Il y a 2 semaines', attendance: 82, sessions: 14 },
    { period: 'Il y a 3 semaines', attendance: 76, sessions: 13 },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Analytics & Rapports</h1>
          <p className="text-gray-600">
            Analyse détaillée des présences et performances
          </p>
        </div>
        <div className="flex space-x-2">
          <Button variant="outline" size="sm">
            <Filter className="h-4 w-4 mr-2" />
            Filtres
          </Button>
          <Button size="sm">
            <Download className="h-4 w-4 mr-2" />
            Exporter
          </Button>
        </div>
      </div>

      {/* Key Metrics */}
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
                    <p className={`text-xs ${
                      stat.trend === 'up' ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {stat.change} vs mois dernier
                    </p>
                  </div>
                  <IconComponent className="h-8 w-8 text-blue-600" />
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Subject Performance */}
      <Card>
        <CardHeader>
          <CardTitle>Performance par matière</CardTitle>
          <CardDescription>
            Analyse des taux de présence par discipline
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {subjectStats.map((subject, index) => (
              <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div className="flex-1">
                  <div className="font-semibold text-gray-900">{subject.subject}</div>
                  <div className="text-sm text-gray-600">
                    {subject.sessions} séances • {subject.avgStudents} étudiants/séance en moyenne
                  </div>
                </div>
                <div className="text-right">
                  <div className={`text-lg font-bold ${
                    subject.attendance >= 80 ? 'text-green-600' :
                    subject.attendance >= 70 ? 'text-orange-600' : 'text-red-600'
                  }`}>
                    {subject.attendance}%
                  </div>
                  <div className="text-xs text-gray-500">Présence</div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Trends */}
      <Card>
        <CardHeader>
          <CardTitle>Évolution récente</CardTitle>
          <CardDescription>
            Tendances des 4 dernières semaines
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {recentTrends.map((trend, index) => (
              <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                <div className="font-medium">{trend.period}</div>
                <div className="flex items-center space-x-4">
                  <div className="text-center">
                    <div className="text-sm font-semibold">{trend.sessions}</div>
                    <div className="text-xs text-gray-500">Séances</div>
                  </div>
                  <div className="text-center">
                    <div className={`text-sm font-semibold ${
                      trend.attendance >= 80 ? 'text-green-600' : 'text-orange-600'
                    }`}>
                      {trend.attendance}%
                    </div>
                    <div className="text-xs text-gray-500">Présence</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Quick Insights */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="bg-green-50 border-green-200">
          <CardContent className="p-6">
            <h3 className="font-semibold text-green-900 mb-2">Points positifs</h3>
            <ul className="text-sm text-green-800 space-y-1">
              <li>• L'informatique maintient un excellent taux (88%)</li>
              <li>• Amélioration globale de +2.3% ce mois</li>
              <li>• 12 nouveaux étudiants inscrits</li>
            </ul>
          </CardContent>
        </Card>

        <Card className="bg-orange-50 border-orange-200">
          <CardContent className="p-6">
            <h3 className="font-semibold text-orange-900 mb-2">Points d'attention</h3>
            <ul className="text-sm text-orange-800 space-y-1">
              <li>• La chimie nécessite un suivi (71%)</li>
              <li>• Baisse de fréquentation en fin de semaine</li>
              <li>• Quelques retards récurrents détectés</li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}