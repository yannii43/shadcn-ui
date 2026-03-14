import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Progress } from '@/components/ui/progress';
import { Camera, CheckCircle, AlertCircle, Clock, BookOpen } from 'lucide-react';
import { faceAPI, presenceAPI } from '@/lib/api';

export default function StudentEndSession() {
  const [searchParams] = useSearchParams();
  const sessionId = searchParams.get('sessionId');
  
  const [isVerifying, setIsVerifying] = useState(false);
  const [verificationResult, setVerificationResult] = useState<{
    success: boolean;
    score?: number;
    message: string;
    attendanceStatus?: 'present_full' | 'present_partial' | 'absent';
  } | null>(null);
  const [error, setError] = useState('');
  const [timeRemaining, setTimeRemaining] = useState(300); // 5 minutes en secondes

  const { user } = useAuth();
  const navigate = useNavigate();

  const currentSession = {
    id: sessionId || '1',
    subject: 'Gestion Budgétaire',
    room: 'A302',
    endTime: '10:00',
    isEnding: true,
  };

  useEffect(() => {
    if (!sessionId) {
      navigate('/student');
      return;
    }

    // Décompte automatique
    const timer = setInterval(() => {
      setTimeRemaining((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          handleAutoVerification();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [sessionId, navigate]);

  const captureImage = async (): Promise<string> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const mockImageB64 = 'data:image/jpeg;base64,/9j/4AAQSkZJRgABAQEAYABgAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAABAAEDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAUEAEAAAAAAAAAAAAAAAAAAAAA/8QAFQEBAQAAAAAAAAAAAAAAAAAAAAX/xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oADAMBAAIRAxEAPwCdABmX/9k=';
        resolve(mockImageB64);
      }, 1500);
    });
  };

  const handleFinalVerification = async () => {
    if (!user) return;

    setError('');
    setIsVerifying(true);

    try {
      // Capturer l'image pour vérification finale
      const imageB64 = await captureImage();
      
      // Vérifier l'identité faciale
      const faceResult = await faceAPI.faceVerify(imageB64, user.id);
      
      if (faceResult.verified && faceResult.score >= 0.75) {
        // Marquer la présence jusqu'à la fin du cours
        const finalResult = await presenceAPI.markFinalPresence(sessionId!, imageB64, user.id);
        
        setVerificationResult({
          success: true,
          score: faceResult.score,
          message: 'Présence confirmée jusqu\'à la fin du cours !',
          attendanceStatus: 'present_full'
        });
      } else {
        setVerificationResult({
          success: false,
          score: faceResult.score,
          message: `Vérification échouée. Présence marquée comme partielle.`,
          attendanceStatus: 'present_partial'
        });
      }
    } catch (err: unknown) {
      const errorMessage = err instanceof Error ? err.message : 'Erreur lors de la vérification finale';
      setError(errorMessage);
      setVerificationResult({
        success: false,
        message: 'Erreur technique. Présence marquée comme partielle.',
        attendanceStatus: 'present_partial'
      });
    } finally {
      setIsVerifying(false);
    }
  };

  const handleAutoVerification = async () => {
    if (!user) return;

    // Vérification automatique en fin de cours
    try {
      const autoResult = await presenceAPI.autoFinalCheck(sessionId!, user.id);
      
      setVerificationResult({
        success: false,
        message: 'Temps écoulé. Vérification automatique effectuée.',
        attendanceStatus: 'present_partial'
      });
    } catch (error) {
      setVerificationResult({
        success: false,
        message: 'Temps écoulé. Présence marquée comme partielle.',
        attendanceStatus: 'present_partial'
      });
    }
  };

  const simulateFinalVerification = async () => {
    if (!user) return;

    setError('');
    setIsVerifying(true);

    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      setVerificationResult({
        success: true,
        score: 0.92,
        message: 'Présence confirmée jusqu\'à la fin du cours ! (Simulation)',
        attendanceStatus: 'present_full'
      });
    } catch (err: unknown) {
      const errorMessage = err instanceof Error ? err.message : 'Erreur lors de la simulation';
      setError(errorMessage);
    } finally {
      setIsVerifying(false);
    }
  };

  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  const getAttendanceStatusColor = (status?: string) => {
    switch (status) {
      case 'present_full': return 'text-green-600';
      case 'present_partial': return 'text-orange-600';
      case 'absent': return 'text-red-600';
      default: return 'text-gray-600';
    }
  };

  const getAttendanceStatusLabel = (status?: string) => {
    switch (status) {
      case 'present_full': return 'Présent jusqu\'à la fin';
      case 'present_partial': return 'Présence partielle';
      case 'absent': return 'Absent';
      default: return 'En attente';
    }
  };

  return (
    <div className="max-w-md mx-auto space-y-6">
      {/* Header */}
      <div className="text-center space-y-2">
        <div className="mx-auto w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center">
          <BookOpen className="h-8 w-8 text-blue-600" />
        </div>
        <h1 className="text-2xl font-bold text-gray-900">Fin de cours</h1>
        <p className="text-gray-600">{currentSession.subject} - Salle {currentSession.room}</p>
      </div>

      {/* Countdown */}
      {!verificationResult && (
        <Card className="bg-red-50 border-red-200">
          <CardContent className="p-6 text-center">
            <div className="flex items-center justify-center space-x-2 mb-3">
              <Clock className="h-5 w-5 text-red-600" />
              <span className="font-medium text-red-900">Vérification finale requise</span>
            </div>
            <div className="text-3xl font-bold text-red-600 mb-2">
              {formatTime(timeRemaining)}
            </div>
            <p className="text-sm text-red-700">
              Confirmez votre présence avant la fin du décompte
            </p>
            <Progress 
              value={(300 - timeRemaining) / 300 * 100} 
              className="mt-3 h-2" 
            />
          </CardContent>
        </Card>
      )}

      {/* Main Content */}
      <Card>
        <CardHeader className="text-center">
          <CardTitle className="flex items-center justify-center space-x-2">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
              verificationResult?.success 
                ? 'bg-green-100 text-green-600' 
                : verificationResult
                ? 'bg-orange-100 text-orange-600'
                : 'bg-blue-100 text-blue-600'
            }`}>
              {verificationResult?.success ? (
                <CheckCircle className="h-5 w-5" />
              ) : verificationResult ? (
                <AlertCircle className="h-5 w-5" />
              ) : (
                <Camera className="h-5 w-5" />
              )}
            </div>
            <span>Vérification finale</span>
          </CardTitle>
          <CardDescription>
            {verificationResult
              ? 'Vérification terminée'
              : 'Confirmez votre présence jusqu\'à la fin du cours'
            }
          </CardDescription>
        </CardHeader>
        
        <CardContent className="space-y-4">
          {error && (
            <Alert variant="destructive">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          {verificationResult && (
            <Alert variant={verificationResult.success ? "default" : "destructive"}>
              <AlertDescription>
                <div className="space-y-2">
                  <div>{verificationResult.message}</div>
                  {verificationResult.score && (
                    <div className="text-sm">
                      Score de confiance: {Math.round(verificationResult.score * 100)}%
                    </div>
                  )}
                  {verificationResult.attendanceStatus && (
                    <div className={`text-sm font-medium ${getAttendanceStatusColor(verificationResult.attendanceStatus)}`}>
                      Statut: {getAttendanceStatusLabel(verificationResult.attendanceStatus)}
                    </div>
                  )}
                </div>
              </AlertDescription>
            </Alert>
          )}

          {/* Camera Preview */}
          <div className="bg-gray-900 rounded-lg p-8 text-center">
            <div className="relative">
              <div className="w-48 h-48 mx-auto border-4 border-white/30 rounded-full flex items-center justify-center">
                {isVerifying ? (
                  <div className="animate-pulse">
                    <Camera className="h-16 w-16 text-white/50" />
                  </div>
                ) : (
                  <Camera className="h-16 w-16 text-white/50" />
                )}
              </div>
              
              {/* Scanning animation */}
              {isVerifying && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-48 h-1 bg-blue-500 animate-pulse"></div>
                </div>
              )}
            </div>
            
            <p className="text-white/70 text-sm mt-4">
              {isVerifying ? 'Vérification en cours...' : 'Caméra frontale'}
            </p>
          </div>

          {/* Action Buttons */}
          {!verificationResult && (
            <div className="space-y-3">
              <Button
                onClick={handleFinalVerification}
                disabled={isVerifying}
                className="w-full"
              >
                {isVerifying ? (
                  <div className="flex items-center space-x-2">
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                    <span>Vérification...</span>
                  </div>
                ) : (
                  'Confirmer ma présence'
                )}
              </Button>

              <Button
                variant="outline"
                onClick={simulateFinalVerification}
                disabled={isVerifying}
                className="w-full"
              >
                Simuler vérification finale
              </Button>
            </div>
          )}

          {/* Completion Actions */}
          {verificationResult && (
            <div className="space-y-3">
              <Button
                onClick={() => navigate('/student')}
                className="w-full"
              >
                Retour à l'accueil
              </Button>
              
              <Button
                variant="outline"
                onClick={() => navigate('/student/history')}
                className="w-full"
              >
                Voir mes présences
              </Button>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Instructions */}
      <Card className="bg-blue-50 border-blue-200">
        <CardContent className="p-4">
          <h3 className="font-medium text-blue-900 mb-2">Vérification de fin de cours</h3>
          <div className="text-sm text-blue-800 space-y-1">
            <p>• Confirmez votre présence avant la fin du décompte</p>
            <p>• La reconnaissance faciale valide votre présence complète</p>
            <p>• Sans confirmation, votre présence sera marquée comme partielle</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}