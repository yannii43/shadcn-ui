import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Progress } from '@/components/ui/progress';
import { Camera, CheckCircle, AlertCircle, ArrowLeft } from 'lucide-react';
import { faceAPI, presenceAPI } from '@/lib/api';

export default function StudentFace() {
  const [searchParams] = useSearchParams();
  const sessionId = searchParams.get('sessionId');
  const qrToken = searchParams.get('qrToken');
  
  const [isCapturing, setIsCapturing] = useState(false);
  const [isVerifying, setIsVerifying] = useState(false);
  const [verificationResult, setVerificationResult] = useState<{
    success: boolean;
    score?: number;
    message: string;
  } | null>(null);
  const [error, setError] = useState('');
  const [step, setStep] = useState<'capture' | 'verify' | 'complete'>('capture');

  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!sessionId || !qrToken) {
      navigate('/student/scan');
    }
  }, [sessionId, qrToken, navigate]);

  const captureImage = async (): Promise<string> => {
    // Simuler la capture d'image pour le développement
    // En production, ceci utiliserait l'API Camera ou WebRTC
    return new Promise((resolve) => {
      setTimeout(() => {
        // Image base64 factice pour la démonstration
        const mockImageB64 = 'data:image/jpeg;base64,/9j/4AAQSkZJRgABAQEAYABgAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAABAAEDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAUEAEAAAAAAAAAAAAAAAAAAAAA/8QAFQEBAQAAAAAAAAAAAAAAAAAAAAX/xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oADAMBAAIRAxEAPwCdABmX/9k=';
        resolve(mockImageB64);
      }, 2000);
    });
  };

  const handleFaceCapture = async () => {
    if (!user) return;

    setError('');
    setIsCapturing(true);
    setStep('capture');

    try {
      // Étape 1: Capturer l'image
      const imageB64 = await captureImage();
      
      setIsCapturing(false);
      setIsVerifying(true);
      setStep('verify');

      // Étape 2: Vérifier l'identité faciale
      const faceResult = await faceAPI.faceVerify(imageB64, user.id);
      
      if (faceResult.verified && faceResult.score >= 0.75) {
        // Étape 3: Marquer la présence
        const presenceResult = await presenceAPI.markPresence(qrToken!, imageB64, user.id);
        
        setVerificationResult({
          success: true,
          score: faceResult.score,
          message: presenceResult.message || 'Présence validée avec succès !'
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
      const errorMessage = err instanceof Error && 'response' in err && err.response && 
        typeof err.response === 'object' && 'data' in err.response && 
        err.response.data && typeof err.response.data === 'object' && 'message' in err.response.data
        ? String(err.response.data.message)
        : 'Erreur lors de la vérification faciale';
      setError(errorMessage);
    } finally {
      setIsCapturing(false);
      setIsVerifying(false);
    }
  };

  const simulateFaceVerification = async () => {
    if (!user) return;

    setError('');
    setIsVerifying(true);
    setStep('verify');

    try {
      // Simuler une vérification réussie
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const mockImageB64 = 'mock_face_image_base64';
      await presenceAPI.markPresence(qrToken!, mockImageB64, user.id);
      
      setVerificationResult({
        success: true,
        score: 0.95,
        message: 'Présence validée avec succès ! (Mode simulation)'
      });
      setStep('complete');
    } catch (err: unknown) {
      const errorMessage = err instanceof Error && 'response' in err && err.response && 
        typeof err.response === 'object' && 'data' in err.response && 
        err.response.data && typeof err.response.data === 'object' && 'message' in err.response.data
        ? String(err.response.data.message)
        : 'Erreur lors de la simulation';
      setError(errorMessage);
    } finally {
      setIsVerifying(false);
    }
  };

  const getStepProgress = () => {
    switch (step) {
      case 'capture': return 33;
      case 'verify': return 66;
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
          onClick={() => navigate('/student/scan')}
          className="p-2"
        >
          <ArrowLeft className="h-4 w-4" />
        </Button>
        <div>
          <h1 className="text-xl font-bold text-gray-900">Vérification d'identité</h1>
          <p className="text-sm text-gray-600">Reconnaissance faciale + Géolocalisation</p>
        </div>
      </div>

      {/* Progress */}
      <div className="space-y-2">
        <div className="flex justify-between text-sm">
          <span className="text-blue-600 font-medium">
            {step === 'capture' && 'Reconnaissance faciale'}
            {step === 'verify' && 'Vérification en cours...'}
            {step === 'complete' && 'Terminé'}
          </span>
          <span className="text-gray-500">{getStepProgress()}%</span>
        </div>
        <Progress value={getStepProgress()} className="h-2" />
      </div>

      {/* Main Content */}
      <Card>
        <CardHeader className="text-center">
          <CardTitle className="flex items-center justify-center space-x-2">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
              step === 'complete' && verificationResult?.success 
                ? 'bg-green-100 text-green-600' 
                : 'bg-blue-100 text-blue-600'
            }`}>
              {step === 'complete' && verificationResult?.success ? (
                <CheckCircle className="h-5 w-5" />
              ) : (
                <Camera className="h-5 w-5" />
              )}
            </div>
            <span>
              {step === 'complete' && verificationResult?.success 
                ? 'Présence validée' 
                : 'Positionnez votre visage'
              }
            </span>
          </CardTitle>
          <CardDescription>
            {step === 'complete' && verificationResult?.success
              ? 'Votre présence a été enregistrée avec succès'
              : 'Regardez bien la caméra et restez immobile'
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

          {/* Camera Preview */}
          <div className="bg-gray-900 rounded-lg p-8 text-center">
            <div className="relative">
              <div className="w-48 h-48 mx-auto border-4 border-white/30 rounded-full flex items-center justify-center">
                {isCapturing || isVerifying ? (
                  <div className="animate-pulse">
                    <Camera className="h-16 w-16 text-white/50" />
                  </div>
                ) : (
                  <Camera className="h-16 w-16 text-white/50" />
                )}
              </div>
              
              {/* Scanning animation */}
              {(isCapturing || isVerifying) && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-48 h-1 bg-blue-500 animate-pulse"></div>
                </div>
              )}
            </div>
            
            <p className="text-white/70 text-sm mt-4">
              {isCapturing && 'Capture en cours...'}
              {isVerifying && 'Vérification faciale...'}
              {!isCapturing && !isVerifying && 'Caméra frontale'}
            </p>
          </div>

          {/* Action Buttons */}
          {step !== 'complete' && (
            <div className="space-y-3">
              <Button
                onClick={handleFaceCapture}
                disabled={isCapturing || isVerifying}
                className="w-full"
              >
                {isCapturing ? (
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
                  'Commencer l\'analyse'
                )}
              </Button>

              <Button
                variant="outline"
                onClick={simulateFaceVerification}
                disabled={isCapturing || isVerifying}
                className="w-full"
              >
                Simuler vérification faciale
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
                setStep('capture');
              }}
              variant="outline"
              className="w-full"
            >
              Réessayer
            </Button>
          )}
        </CardContent>
      </Card>
    </div>
  );
}