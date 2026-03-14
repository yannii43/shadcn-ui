import React from 'react';
import { useParams } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Calendar, Clock, MapPin, Users, CheckCircle, XCircle, QrCode } from 'lucide-react';

export default function AdminSessionDetail() {
  const { id } = useParams();

  // Mock data - en production, ceci viendrait de l'API
  const session = {
    id: id || '1',
    title: 'Mathématiques Avancées',
    subject: 'Mathématiques',
    professor: 'Dr. Martin',
    room: 'A101',
    date: '2025-10-08',
    startTime: '08:00',
    endTime: '10:00',
    status: 'completed' as const,
    maxStudents: 28,
    qrCode: 'QR_MATH_20251008_0800',
  };

  const students = [
    { id: '1', name: 'Alice Dupont', email: 'alice@example.com', status: 'present', verifiedAt: '08:05' },
    { id: '2', name: 'Bob Martin', email: 'bob@example.com', status: 'present', verifiedAt: '08:03' },
    { id: '3', name: 'Claire Rousseau', email: 'claire@example.com', status: 'present', verifiedAt: '08:07' },
    { id: '4', name: 'David Leroy', email: 'david@example.com', status: 'absent', verifiedAt: null },
    { id: '5', name: 'Emma Bernard', email: 'emma@example.com', status: 'present', verifiedAt: '08:12' },
  ];

  const presentCount = students.filter(s => s.status === 'present').length;
  const attendanceRate = Math.round((presentCount / students.length) * 100);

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

  const getStudentStatusIcon = (status: 'present' | 'absent') => {
    return status === 'present' ? (
      <CheckCircle className="h-5 w-5 text-green-600" />
    ) : (
      <XCircle className="h-5 w-5 text-red-600" />
    );
  };

  return (
    <div className="space-y-6">
      {/* Session Header */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-2xl">{session.title}</CardTitle>
              <CardDescription className="text-lg mt-2">
                {session.professor} • {session.subject}
              </CardDescription>
            </div>
            {getStatusBadge(session.status)}
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="flex items-center space-x-2">
              <Calendar className="h-4 w-4 text-gray-500" />
              <span className="text-sm">
                {new Date(session.date).toLocaleDateString('fr-FR')}
              </span>
            </div>
            <div className="flex items-center space-x-2">
              <Clock className="h-4 w-4 text-gray-500" />
              <span className="text-sm">{session.startTime} - {session.endTime}</span>
            </div>
            <div className="flex items-center space-x-2">
              <MapPin className="h-4 w-4 text-gray-500" />
              <span className="text-sm">Salle {session.room}</span>
            </div>
            <div className="flex items-center space-x-2">
              <Users className="h-4 w-4 text-gray-500" />
              <span className="text-sm">{students.length}/{session.maxStudents} étudiants</span>
            </div>
          </div>
        </CardContent>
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
            <div className="text-3xl font-bold text-red-600">{students.length - presentCount}</div>
            <div className="text-sm text-gray-600">Absents</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6 text-center">
            <div className="text-3xl font-bold text-blue-600">{attendanceRate}%</div>
            <div className="text-sm text-gray-600">Taux de présence</div>
          </CardContent>
        </Card>
      </div>

      {/* QR Code Info */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <QrCode className="h-5 w-5" />
            <span>QR Code de la séance</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="bg-gray-100 p-4 rounded-lg font-mono text-sm">
            {session.qrCode}
          </div>
          <p className="text-sm text-gray-600 mt-2">
            Ce code QR était affiché en salle pour permettre aux étudiants de marquer leur présence.
          </p>
        </CardContent>
      </Card>

      {/* Students List */}
      <Card>
        <CardHeader>
          <CardTitle>Liste des étudiants</CardTitle>
          <CardDescription>
            Statut de présence pour cette séance
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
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
                    <div className="text-sm text-gray-600">{student.email}</div>
                  </div>
                </div>
                
                <div className="flex items-center space-x-4">
                  {student.verifiedAt && (
                    <div className="text-sm text-gray-600">
                      Vérifié à {student.verifiedAt}
                    </div>
                  )}
                  <div className="flex items-center space-x-2">
                    {getStudentStatusIcon(student.status)}
                    <span className={`text-sm font-medium ${
                      student.status === 'present' ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {student.status === 'present' ? 'Présent' : 'Absent'}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Actions */}
      <div className="flex space-x-4">
        <Button variant="outline">
          Exporter la liste
        </Button>
        <Button variant="outline">
          Envoyer un rappel
        </Button>
      </div>
    </div>
  );
}