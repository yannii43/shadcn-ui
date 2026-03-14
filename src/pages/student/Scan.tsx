import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { QrCode, Scan, CheckCircle } from 'lucide-react';
import { qrAPI } from '@/lib/api';

export default function StudentScan() {
  const [qrToken, setQrToken] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleQRScan = async () => {
    if (!qrToken.trim()) {
      setError('Veuillez entrer un token QR valide');
      return;
    }

    setError('');
    setIsLoading(true);

    try {
      const response = await qrAPI.validateQR(qrToken);
      
      if (response.valid && response.session_id) {
        // Rediriger vers la vérification faciale avec l'ID de session
        navigate(`/student/face?sessionId=${response.session_id}&qrToken=${qrToken}`);
      } else {
        setError(response.message || 'QR Code invalide ou expiré');
      }
    } catch (err: unknown) {
      const errorMessage = err instanceof Error && 'response' in err && err.response && 
        typeof err.response === 'object' && 'data' in err.response && 
        err.response.data && typeof err.response.data === 'object' && 'message' in err.response.data
        ? String(err.response.data.message)
        : 'Erreur lors de la validation du QR Code';
      setError(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  const simulateQRDetection = () => {
    // Simuler la détection d'un QR code pour le développement
    const mockToken = `mock_qr_${Date.now()}`;
    setQrToken(mockToken);
  };

  return (
    <div className="max-w-md mx-auto space-y-6">
      {/* Header */}
      <div className="text-center space-y-2">
        <div className="mx-auto w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center">
          <QrCode className="h-8 w-8 text-orange-600" />
        </div>
        <h1 className="text-2xl font-bold text-gray-900">Scanner QR Code</h1>
        <p className="text-gray-600">
          Scannez le QR code affiché en salle pour commencer la vérification de présence
        </p>
      </div>

      {/* QR Scanner Card */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Scan className="h-5 w-5" />
            <span>Détection QR Code</span>
          </CardTitle>
          <CardDescription>
            Positionnez le QR code dans le cadre ou entrez le token manuellement
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {error && (
            <Alert variant="destructive">
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          {/* QR Scanner Simulation */}
          <div className="bg-gray-900 rounded-lg p-8 text-center">
            <div className="border-2 border-dashed border-white/30 rounded-lg p-8">
              <QrCode className="h-16 w-16 text-white/50 mx-auto mb-4" />
              <p className="text-white/70 text-sm">
                Cadre de détection QR Code
              </p>
            </div>
          </div>

          {/* Manual Input */}
          <div className="space-y-2">
            <Label htmlFor="qr-token">Token QR (manuel)</Label>
            <Input
              id="qr-token"
              type="text"
              placeholder="Entrez le token QR"
              value={qrToken}
              onChange={(e) => setQrToken(e.target.value)}
              disabled={isLoading}
            />
          </div>

          {/* Action Buttons */}
          <div className="space-y-3">
            <Button
              onClick={handleQRScan}
              disabled={isLoading || !qrToken.trim()}
              className="w-full"
            >
              {isLoading ? (
                <div className="flex items-center space-x-2">
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                  <span>Validation...</span>
                </div>
              ) : (
                <div className="flex items-center space-x-2">
                  <CheckCircle className="h-4 w-4" />
                  <span>Valider QR Code</span>
                </div>
              )}
            </Button>

            <Button
              variant="outline"
              onClick={simulateQRDetection}
              disabled={isLoading}
              className="w-full"
            >
              <div className="flex items-center space-x-2">
                <QrCode className="h-4 w-4" />
                <span>Simuler QR détecté</span>
              </div>
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Instructions */}
      <Card className="bg-blue-50 border-blue-200">
        <CardContent className="pt-6">
          <div className="flex items-start space-x-3">
            <div className="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-xs font-bold">
              1
            </div>
            <div className="flex-1">
              <h3 className="font-medium text-blue-900">Étape 1: QR Code</h3>
              <p className="text-sm text-blue-700">
                Scannez le QR code affiché sur l'écran de la salle de classe
              </p>
            </div>
          </div>
          <div className="flex items-start space-x-3 mt-4">
            <div className="w-6 h-6 bg-gray-300 text-gray-600 rounded-full flex items-center justify-center text-xs font-bold">
              2
            </div>
            <div className="flex-1">
              <h3 className="font-medium text-gray-700">Étape 2: Reconnaissance faciale</h3>
              <p className="text-sm text-gray-600">
                Après validation, vous serez dirigé vers la vérification faciale
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}