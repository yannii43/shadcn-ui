import React, { useState, useEffect } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { QrCode, Clock, MapPin, Users, Wifi } from 'lucide-react';

export default function TabletDisplay() {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const currentSession = {
    subject: 'Gestion Budgétaire',
    professor: 'M. Diouf',
    room: 'A302',
    startTime: '08:00',
    endTime: '10:00',
    qrCode: 'QR_GESTION_20251008_0800',
    studentsPresent: 2,
    totalStudents: 5,
    isActive: true,
  };

  const nextSession = {
    subject: 'Mathématiques Avancées',
    professor: 'Dr. Martin',
    startTime: '10:15',
    endTime: '12:15',
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 to-indigo-700 p-8">
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Header */}
        <div className="text-center text-white space-y-2">
          <h1 className="text-4xl font-bold">Salle {currentSession.room}</h1>
          <div className="text-2xl font-mono">
            {currentTime.toLocaleTimeString('fr-FR')}
          </div>
          <div className="text-lg opacity-90">
            {currentTime.toLocaleDateString('fr-FR', { 
              weekday: 'long', 
              year: 'numeric', 
              month: 'long', 
              day: 'numeric' 
            })}
          </div>
        </div>

        {/* Current Session */}
        <Card className="bg-white/95 backdrop-blur">
          <CardContent className="p-8">
            <div className="text-center space-y-6">
              <div className="flex items-center justify-center space-x-3">
                <Badge className="bg-green-100 text-green-800 text-lg px-4 py-2">
                  Cours en cours
                </Badge>
                <Badge variant="outline" className="text-lg px-4 py-2">
                  {currentSession.startTime} - {currentSession.endTime}
                </Badge>
              </div>

              <h2 className="text-3xl font-bold text-gray-900">
                {currentSession.subject}
              </h2>
              
              <p className="text-xl text-gray-600">
                {currentSession.professor}
              </p>

              {/* QR Code */}
              <div className="bg-gray-900 rounded-2xl p-8 inline-block">
                <div className="bg-white p-6 rounded-xl">
                  <QrCode className="h-48 w-48 text-gray-900" />
                </div>
              </div>

              <div className="space-y-2">
                <p className="text-lg font-semibold text-gray-900">
                  Scannez ce QR code pour marquer votre présence
                </p>
                <p className="text-sm text-gray-600 font-mono bg-gray-100 px-4 py-2 rounded">
                  {currentSession.qrCode}
                </p>
              </div>

              {/* Attendance Stats */}
              <div className="flex items-center justify-center space-x-8 pt-4">
                <div className="text-center">
                  <div className="text-3xl font-bold text-green-600">
                    {currentSession.studentsPresent}
                  </div>
                  <div className="text-sm text-gray-600">Présents</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-600">
                    {currentSession.totalStudents}
                  </div>
                  <div className="text-sm text-gray-600">Total</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-orange-600">
                    {Math.round((currentSession.studentsPresent / currentSession.totalStudents) * 100)}%
                  </div>
                  <div className="text-sm text-gray-600">Taux</div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Next Session */}
        <Card className="bg-white/80 backdrop-blur">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-semibold text-gray-900">Cours suivant</h3>
                <p className="text-gray-600">{nextSession.subject}</p>
                <p className="text-sm text-gray-500">{nextSession.professor}</p>
              </div>
              <div className="text-right">
                <div className="text-2xl font-bold text-gray-900">
                  {nextSession.startTime}
                </div>
                <div className="text-sm text-gray-600">
                  {nextSession.startTime} - {nextSession.endTime}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Instructions */}
        <Card className="bg-white/80 backdrop-blur">
          <CardContent className="p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Comment marquer sa présence ?
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
              <div className="text-center p-4 bg-blue-50 rounded-lg">
                <QrCode className="h-8 w-8 text-blue-600 mx-auto mb-2" />
                <div className="font-medium">1. Scanner le QR</div>
                <div className="text-gray-600">Utilisez votre app mobile</div>
              </div>
              <div className="text-center p-4 bg-green-50 rounded-lg">
                <Users className="h-8 w-8 text-green-600 mx-auto mb-2" />
                <div className="font-medium">2. Vérification faciale</div>
                <div className="text-gray-600">Authentification biométrique</div>
              </div>
              <div className="text-center p-4 bg-orange-50 rounded-lg">
                <Clock className="h-8 w-8 text-orange-600 mx-auto mb-2" />
                <div className="font-medium">3. Présence validée</div>
                <div className="text-gray-600">Confirmation automatique</div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Footer */}
        <div className="text-center text-white/80 space-y-2">
          <div className="flex items-center justify-center space-x-2">
            <Wifi className="h-4 w-4" />
            <span className="text-sm">Système connecté</span>
          </div>
          <div className="text-xs">
            Plateforme de gestion des présences • Version 1.0
          </div>
        </div>
      </div>
    </div>
  );
}