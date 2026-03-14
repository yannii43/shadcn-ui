import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Calendar, Clock, MapPin, CheckCircle, XCircle } from 'lucide-react';

export default function StudentHistory() {
  const presenceHistory = [
    {
      date: '2025-10-08',
      subject: 'Mathématiques',
      room: 'A101',
      time: '08:00 - 10:00',
      status: 'present' as const,
      verificationTime: '08:05',
    },
    {
      date: '2025-10-07',
      subject: 'Physique',
      room: 'B203',
      time: '10:15 - 12:15',
      status: 'present' as const,
      verificationTime: '10:18',
    },
    {
      date: '2025-10-06',
      subject: 'Informatique',
      room: 'C305',
      time: '14:00 - 16:00',
      status: 'absent' as const,
      verificationTime: null,
    },
    {
      date: '2025-10-05',
      subject: 'Chimie',
      room: 'D102',
      time: '09:00 - 11:00',
      status: 'present' as const,
      verificationTime: '09:03',
    },
  ];

  const getStatusBadge = (status: 'present' | 'absent') => {
    return status === 'present' ? (
      <Badge className="bg-green-100 text-green-800 flex items-center space-x-1">
        <CheckCircle className="h-3 w-3" />
        <span>Présent</span>
      </Badge>
    ) : (
      <Badge variant="destructive" className="flex items-center space-x-1">
        <XCircle className="h-3 w-3" />
        <span>Absent</span>
      </Badge>
    );
  };

  const stats = {
    totalSessions: presenceHistory.length,
    presentSessions: presenceHistory.filter(p => p.status === 'present').length,
    attendanceRate: Math.round((presenceHistory.filter(p => p.status === 'present').length / presenceHistory.length) * 100),
  };

  return (
    <div className="space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardContent className="p-6 text-center">
            <div className="text-2xl font-bold text-blue-600">{stats.totalSessions}</div>
            <div className="text-sm text-gray-600">Séances totales</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6 text-center">
            <div className="text-2xl font-bold text-green-600">{stats.presentSessions}</div>
            <div className="text-sm text-gray-600">Présences</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6 text-center">
            <div className="text-2xl font-bold text-orange-600">{stats.attendanceRate}%</div>
            <div className="text-sm text-gray-600">Taux de présence</div>
          </CardContent>
        </Card>
      </div>

      {/* History List */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Calendar className="h-5 w-5" />
            <span>Historique des présences</span>
          </CardTitle>
          <CardDescription>
            Vos présences des dernières semaines
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {presenceHistory.map((record, index) => (
              <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-2">
                    <div className="font-semibold text-gray-900">{record.subject}</div>
                    {getStatusBadge(record.status)}
                  </div>
                  <div className="space-y-1 text-sm text-gray-600">
                    <div className="flex items-center space-x-2">
                      <Calendar className="h-3 w-3" />
                      <span>{new Date(record.date).toLocaleDateString('fr-FR')}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Clock className="h-3 w-3" />
                      <span>{record.time}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <MapPin className="h-3 w-3" />
                      <span>{record.room}</span>
                    </div>
                  </div>
                </div>
                <div className="text-right text-sm">
                  {record.verificationTime ? (
                    <div className="text-green-600">
                      Vérifié à {record.verificationTime}
                    </div>
                  ) : (
                    <div className="text-red-600">
                      Non vérifié
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}