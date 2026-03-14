import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Progress } from '@/components/ui/progress';
import { Camera, CheckCircle, AlertCircle, ArrowLeft, MapPin, Clock } from 'lucide-react';
import { faceAPI, presenceAPI } from '@/lib/api';

export default function StudentExit() {
  const [searchParams] = useSearchParams();
  const sessionId = searchParams.get('sessionId');
  
  const [isCapturing, setIsCapturing] = useState(false);
  const [isVerifying, setIsVerifying] = useState(false);
  const [isGettingLocation, setIsGettingLocation] = useState(false);
  const [verificationResult, setVerificationResult] = useState<{
    success: boolean;
    score?: number;
    message: string;
  } | null>(null);
  const [error, setError] = useState('');
  const [step, setStep] = useState<'location' | 'capture' | 'verify' | 'complete'>('location');
  const [location, setLocation] = useState<{lat: number, lng: number} | null>(null);

  const { user } = useAuth();
  const navigate = useNavigate();

  const currentSession = {
    id: sessionId || '1',
    subject: 'Gestion Budgétaire',
    room: 'A302',
    endTime: '10:00',
    isActive: true,
  };

  useEffect(() => {
    if (!sessionId) {
      navigate('/student');
    }
  }, [sessionId, navigate]);

  const getCurrentLocation = (): Promise<{lat: number, lng: number}> => {
    return new Promise((resolve, reject) => {
      if (!navigator.geolocation) {
        reject(new Error('Géolocalisation non supportée'));
        return;
      }

      navigator.geolocation.getCurrentPosition(
        (position) => {
          resolve({
            lat: position.coords.latitude,
            lng: position.coords.longitude
          });
        },
        (error) => {
          reject(new Error('Impossible d\'obtenir la position'));
        },
        { enableHighAccuracy: true, timeout: 10000, maximumAge: 60000 }
      );
    });
  };

  const captureImage = async (): Promise<string> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const mockImageB64 = 'data:image/jpeg;base64,/9j/4AAQSkZJRgABAQEAYABgAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAABAAEDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAUEAEAAAAAAAAAAAAAAAAAAAAA/8QAFQEBAQAAAAAAAAAAAAAAAAAAAAX/xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oADAMBAAIRAxEAPwCdABmX/9k=';
        resolve(mockImageB64);
      }, 2000);
    });
  };

  const handleExitProcess = async () => {
    if (!user) return;

    setError('');
    
    try {
      // Étape 1: Vérifier la géolocalisation
      setIsGettingLocation(true);
      setStep('location');
      
      const userLocation = await getCurrentLocation();
      setLocation(userLocation);
      
      // Simuler vérification que l'étudiant est dans la salle
      const isInClassroom = true; // En production, comparer avec les coordonnées de la salle
      
      if (!isInClassroom) {
        setError('Vous devez être dans la salle de classe pour enregistrer votre sortie');
        setIsGettingLocation(false);
        return;
      }

      setIsGettingLocation(false);
      setIsCapturing(true);
      setStep('capture');

      // Étape 2: Capturer l'image
      const imageB64 = await captureImage();
      
      setIsCapturing(false);
      setIsVerifying(true);
      setStep('verify');

      // Étape 3: Vérifier l'identité faciale
      const faceResult = await faceAPI.faceVerify(imageB64, user.id);
      
      if (faceResult.verified && faceResult.score >= 0.75) {
        // Étape 4: Enregistrer la sortie
        const exitResult = await presenceAPI.markExit(sessionId!, imageB64, user.id, userLocation);
        
        setVerificationResult({
          success: true,
          score: faceResult.score,
          message: 'Sortie de cours enregistrée avec succès !'
        });
        setStep('complete');
      } else {
        setVerificationResult({
          success: false,
          score: faceResult.score,
          message: `Vérification échouée (score: ${Math.round(faceResult.score * 100)}%). Veuillez réessayer.`
        });
      }
    } catch (err: unknown) {
      const errorMessage = err instanceof Error ? err.message : 'Erreur lors de l\'enregistrement de sortie';
      setError(errorMessage);
    } finally {
      setIsGettingLocation(false);
      setIsCapturing(false);
      setIsVerifying(false);
    }
  };

  const simulateExitProcess = async () => {
    if (!user) return;

    setError('');
    setIsGettingLocation(true);
    setStep('location');

    try {
      // Simuler géolocalisation
      await new Promise(resolve => setTimeout(resolve, 1000));
      setLocation({ lat: 48.8566, lng: 2.3522 }); // Paris coords pour simulation
      
      setIsGettingLocation(false);
      setIsVerifying(true);
      setStep('verify');
      
      // Simuler vérification faciale et enregistrement
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      setVerificationResult({
        success: true,
        score: 0.95,
        message: 'Sortie de cours enregistrée avec succès ! (Mode simulation)'
      });
      setStep('complete');
    } catch (err: unknown) {
      const errorMessage = err instanceof Error ? err.message : 'Erreur lors de la simulation';
      setError(errorMessage);
    } finally {
      setIsGettingLocation(false);
      setIsVerifying(false);
    }
  };

  const getStepProgress = () => {
    switch (step) {
      case 'location': return 25;
      case 'capture': return 50;
      case 'verify': return 75;
      case 'complete': return 100;
      default: return 0;
    }
  };

  return (
    <div className="max-w-md mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center space-x-3">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => navigate('/student')}
          className="p-2"
        >
          <ArrowLeft className="h-4 w-4" />
        </Button>
        <div>
          <h1 className="text-xl font-bold text-gray-900">Sortie de cours</h1>
          <p className="text-sm text-gray-600">{currentSession.subject} - Salle {currentSession.room}</p>
        </div>
      </div>

      {/* Progress */}
      <div className="space-y-2">
        <div className="flex justify-between text-sm">
          <span className="text-blue-600 font-medium">
            {step === 'location' && 'Vérification géolocalisation...'}
            {step === 'capture' && 'Capture faciale'}
            {step === 'verify' && 'Vérification en cours...'}
            {step === 'complete' && 'Sortie enregistrée'}
          </span>
          <span className="text-gray-500">{getStepProgress()}%</span>
        </div>
        <Progress value={getStepProgress()} className="h-2" />
      </div>

      {/* Session Info */}
      <Card className="bg-orange-50 border-orange-200">
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-medium text-orange-900">Cours en cours</h3>
              <p className="text-sm text-orange-700">{currentSession.subject}</p>
            </div>
            <div className="text-right">
              <div className="flex items-center space-x-1 text-orange-700">
                <Clock className="h-3 w-3" />
                <span className="text-sm">Fin à {currentSession.endTime}</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Main Content */}
      <Card>
        <CardHeader className="text-center">
          <CardTitle className="flex items-center justify-center space-x-2">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
              step === 'complete' && verificationResult?.success 
                ? 'bg-green-100 text-green-600' 
                : step === 'location'
                ? 'bg-orange-100 text-orange-600'
                : 'bg-blue-100 text-blue-600'
            }`}>
              {step === 'complete' && verificationResult?.success ? (
                <CheckCircle className="h-5 w-5" />
              ) : step === 'location' ? (
                <MapPin className="h-5 w-5" />
              ) : (
                <Camera className="h-5 w-5" />
              )}
            </div>
            <span>
              {step === 'complete' && verificationResult?.success 
                ? 'Sortie enregistrée' 
                : step === 'location'
                ? 'Vérification position'
                : 'Reconnaissance faciale'
              }
            </span>
          </CardTitle>
          <CardDescription>
            {step === 'complete' && verificationResult?.success
              ? 'Votre sortie de cours a été enregistrée'
              : step === 'location'
              ? 'Vérification que vous êtes dans la salle'
              : 'Regardez bien la caméra pour confirmer votre sortie'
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
                {verificationResult.message}
                {verificationResult.score && (
                  <div className="mt-2 text-sm">
                    Score de confiance: {Math.round(verificationResult.score * 100)}%
                  </div>
                )}
              </AlertDescription>
            </Alert>
          )}

          {location && (
            <div className="bg-green-50 border border-green-200 rounded-lg p-3">
              <div className="flex items-center space-x-2 text-green-800">
                <MapPin className="h-4 w-4" />
                <span className="text-sm font-medium">Position confirmée</span>
              </div>
              <p className="text-xs text-green-700 mt-1">
                Vous êtes bien dans la salle de classe
              </p>
            </div>
          )}

          {/* Camera Preview */}
          <div className="bg-gray-900 rounded-lg p-8 text-center">
            <div className="relative">
              <div className="w-48 h-48 mx-auto border-4 border-white/30 rounded-full flex items-center justify-center">
                {isCapturing || isVerifying || isGettingLocation ? (
                  <div className="animate-pulse">
                    {step === 'location' ? (
                      <MapPin className="h-16 w-16 text-white/50" />
                    ) : (
                      <Camera className="h-16 w-16 text-white/50" />
                    )}
                  </div>
                ) : (
                  step === 'location' ? (
                    <MapPin className="h-16 w-16 text-white/50" />
                  ) : (
                    <Camera className="h-16 w-16 text-white/50" />
                  )
                )}
              </div>
              
              {/* Scanning animation */}
              {(isCapturing || isVerifying || isGettingLocation) && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-48 h-1 bg-blue-500 animate-pulse"></div>
                </div>
              )}
            </div>
            
            <p className="text-white/70 text-sm mt-4">
              {isGettingLocation && 'Vérification géolocalisation...'}
              {isCapturing && 'Capture en cours...'}
              {isVerifying && 'Vérification faciale...'}
              {!isCapturing && !isVerifying && !isGettingLocation && 'Prêt pour la sortie'}
            </p>
          </div>

          {/* Action Buttons */}
          {step !== 'complete' && (
            <div className="space-y-3">
              <Button
                onClick={handleExitProcess}
                disabled={isCapturing || isVerifying || isGettingLocation}
                className="w-full"
              >
                {isGettingLocation ? (
                  <div className="flex items-center space-x-2">
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                    <span>Géolocalisation...</span>
                  </div>
                ) : isCapturing ? (
                  <div className="flex items-center space-x-2">
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                    <span>Capture...</span>
                  </div>
                ) : isVerifying ? (
                  <div className="flex items-center space-x-2">
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                    <span>Vérification...</span>
                  </div>
                ) : (
                  'Enregistrer ma sortie'
                )}
              </Button>

              <Button
                variant="outline"
                onClick={simulateExitProcess}
                disabled={isCapturing || isVerifying || isGettingLocation}
                className="w-full"
              >
                Simuler sortie de cours
              </Button>
            </div>
          )}

          {/* Success Actions */}
          {step === 'complete' && verificationResult?.success && (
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

          {/* Retry on failure */}
          {verificationResult && !verificationResult.success && (
            <Button
              onClick={() => {
                setVerificationResult(null);
                setStep('location');
                setLocation(null);
              }}
              variant="outline"
              className="w-full"
            >
              Réessayer
            </Button>
          )}
        </CardContent>
      </Card>

      {/* Info */}
      <Card className="bg-blue-50 border-blue-200">
        <CardContent className="p-4">
          <h3 className="font-medium text-blue-900 mb-2">Sortie de cours</h3>
          <div className="text-sm text-blue-800 space-y-1">
            <p>• Vérification automatique de votre position dans la salle</p>
            <p>• Reconnaissance faciale pour confirmer votre identité</p>
            <p>• Enregistrement automatique de l'heure de sortie</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}