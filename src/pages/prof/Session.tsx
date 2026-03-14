import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { QrCode, Users, Clock, CheckCircle, XCircle, Play, Square } from 'lucide-react';

export default function ProfSession() {
  const [sessionActive, setSessionActive] = useState(true);

  const currentSession = {
    id: '1',
    subject: 'Gestion Budgétaire',
    room: 'A302',
    startTime: '08:00',
    endTime: '10:00',
    qrCode: 'QR_GESTION_20251008_0800',
    totalStudents: 5,
  };

  const students = [
    { id: '1', name: 'Alice Martin', status: 'present', verifiedAt: '08:05' },
    { id: '2', name: 'Bob Dupont', status: 'present', verifiedAt: '08:03' },
    { id: '3', name: 'Claire Rousseau', status: 'absent', verifiedAt: null },
    { id: '4', name: 'David Leroy', status: 'absent', verifiedAt: null },
    { id: '5', name: 'Emma Bernard', status: 'absent', verifiedAt: null },
  ];

  const presentCount = students.filter(s => s.status === 'present').length;
  const attendanceRate = Math.round((presentCount / students.length) * 100);

  const toggleSession = () => {
    setSessionActive(!sessionActive);
  };

  const getStudentStatusIcon = (status: 'present' | 'absent') => {
    return status === 'present' ? (
      <CheckCircle className="h-5 w-5 text-green-600" />
    ) : (
      <XCircle className="h-5 w-5 text-gray-400" />
    );
  };

  return (
    <div className="space-y-6">
      {/* Session Header */}
      <Card className={sessionActive ? 'bg-blue-50 border-blue-200' : ''}>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-xl">{currentSession.subject}</CardTitle>
              <CardDescription className="text-base mt-1">
                Salle {currentSession.room} • {currentSession.startTime} - {currentSession.endTime}
              </CardDescription>
            </div>
            <div className="flex items-center space-x-3">
              {sessionActive ? (
                <Badge className="bg-green-100 text-green-800">Séance active</Badge>
              ) : (
                <Badge variant="secondary">Séance arrêtée</Badge>
              )}
              <Button
                onClick={toggleSession}
                variant={sessionActive ? "destructive" : "default"}
                size="sm"
              >
                {sessionActive ? (
                  <>
                    <Square className="h-4 w-4 mr-2" />
                    Arrêter
                  </>
                ) : (
                  <>
                    <Play className="h-4 w-4 mr-2" />
                    Démarrer
                  </>
                )}
              </Button>
            </div>
          </div>
        </CardHeader>
        
        {sessionActive && (
          <CardContent>
            <div className="bg-blue-600 text-white rounded-lg p-4">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-semibold">Séance en cours</h3>
                <div className="text-sm">
                  {new Date().toLocaleTimeString('fr-FR', { 
                    hour: '2-digit', 
                    minute: '2-digit' 
                  })}
                </div>
              </div>
              <div className="text-sm opacity-90">
                Les étudiants peuvent maintenant scanner le QR code pour marquer leur présence
              </div>
            </div>
          </CardContent>
        )}
      </Card>

      {/* Attendance Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardContent className="p-6 text-center">
            <div className="text-3xl font-bold text-green-600">{presentCount}</div>
            <div className="text-sm text-gray-600">Présents</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6 text-center">
            <div className="text-3xl font-bold text-gray-400">{students.length - presentCount}</div>
            <div className="text-sm text-gray-600">En attente</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6 text-center">
            <div className="text-3xl font-bold text-blue-600">{attendanceRate}%</div>
            <div className="text-sm text-gray-600">Taux actuel</div>
          </CardContent>
        </Card>
      </div>

      {/* QR Code */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <QrCode className="h-5 w-5" />
            <span>QR Code de la séance</span>
          </CardTitle>
          <CardDescription>
            Affichez ce code en salle pour que les étudiants puissent marquer leur présence
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-center p-8 bg-gray-900 rounded-lg">
            <div className="bg-white p-8 rounded-lg">
              <QrCode className="h-32 w-32 text-gray-900" />
            </div>
          </div>
          <div className="mt-4 text-center">
            <div className="font-mono text-sm bg-gray-100 p-2 rounded">
              {currentSession.qrCode}
            </div>
            <p className="text-xs text-gray-600 mt-2">
              Code unique pour cette séance
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Students List */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Users className="h-5 w-5" />
            <span>Liste des étudiants ({students.length})</span>
          </CardTitle>
          <CardDescription>
            Suivi en temps réel des présences
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {students.map((student) => (
              <div key={student.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-4">
                  <Avatar>
                    <AvatarImage src="" />
                    <AvatarFallback>
                      {student.name.split(' ').map(n => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="font-medium text-gray-900">{student.name}</div>
                    {student.verifiedAt && (
                      <div className="text-sm text-gray-600">
                        Vérifié à {student.verifiedAt}
                      </div>
                    )}
                  </div>
                </div>
                
                <div className="flex items-center space-x-2">
                  {getStudentStatusIcon(student.status)}
                  <span className={`text-sm font-medium ${
                    student.status === 'present' ? 'text-green-600' : 'text-gray-500'
                  }`}>
                    {student.status === 'present' ? 'Présent' : 'En attente'}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Session Actions */}
      <div className="flex space-x-4">
        <Button variant="outline">
          <Clock className="h-4 w-4 mr-2" />
          Historique des séances
        </Button>
        <Button variant="outline">
          Exporter la liste
        </Button>
        {sessionActive && (
          <Button>
            Envoyer un rappel
          </Button>
        )}
      </div>
    </div>
  );
}