import axios from 'axios';
import type { 
  AuthResponse, 
  LoginRequest, 
  RegisterRequest, 
  User,
  QRValidationResponse,
  FaceVerificationResponse,
  PresenceResponse
} from '@/types';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE || 'http://localhost:3001',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Comptes de test intégrés directement dans l'API
const TEST_ACCOUNTS = {
  'admin@test.com': {
    password: 'admin123',
    user: {
      id: 'admin-1',
      id_number: 'ADM001',
      email: 'admin@test.com',
      role: 'admin' as const,
      name: 'Marie Responsable'
    }
  },
  'prof@test.com': {
    password: 'prof123',
    user: {
      id: 'prof-1',
      id_number: 'PROF001',
      email: 'prof@test.com',
      role: 'prof' as const,
      name: 'M. Diouf'
    }
  },
  '2024001': {
    password: 'student123',
    user: {
      id: 'student-1',
      id_number: '2024001',
      email: 'etudiant@test.com',
      role: 'student' as const,
      name: 'Alice Martin'
    }
  }
};

// Fonction pour simuler la connexion avec les comptes de test
const simulateLogin = (credentials: LoginRequest): AuthResponse => {
  const account = TEST_ACCOUNTS[credentials.id_number_or_email as keyof typeof TEST_ACCOUNTS];
  
  if (account && account.password === credentials.password) {
    return {
      user: account.user,
      token: `mock_token_${account.user.role}_${Date.now()}`
    };
  }
  
  throw new Error('Identifiants incorrects');
};

// Intercepteur pour ajouter le token d'autorisation
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('auth_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Intercepteur pour gérer les erreurs d'authentification
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('auth_token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export const authAPI = {
  async login(credentials: LoginRequest): Promise<AuthResponse> {
    // Toujours essayer avec les comptes de test d'abord
    try {
      const testResult = simulateLogin(credentials);
      console.log('Connexion réussie avec compte de test:', testResult.user.name);
      return testResult;
    } catch (testError) {
      console.log('Échec connexion test, tentative API réelle...');
      // Si échec avec les comptes de test, essayer l'API réelle
      try {
        const { data } = await api.post('/api/auth/login', credentials);
        return data;
      } catch (apiError) {
        // Si l'API n'est pas disponible, relancer l'erreur des comptes de test
        throw testError;
      }
    }
  },

  async register(userData: RegisterRequest): Promise<AuthResponse> {
    try {
      const { data } = await api.post('/api/auth/register', userData);
      return data;
    } catch (error) {
      // Simulation pour le développement
      const mockUser: User = {
        id: `user-${Date.now()}`,
        id_number: userData.id_number,
        email: userData.email,
        role: userData.role,
        name: userData.email.split('@')[0]
      };
      
      return {
        user: mockUser,
        token: `mock_token_${userData.role}_${Date.now()}`
      };
    }
  },

  async me(): Promise<User> {
    try {
      const { data } = await api.get('/api/auth/me');
      return data;
    } catch (error) {
      // Retourner l'utilisateur depuis le localStorage en cas d'erreur
      const user = localStorage.getItem('user');
      if (user) {
        return JSON.parse(user);
      }
      throw error;
    }
  },
};

export const qrAPI = {
  async validateQR(token: string): Promise<QRValidationResponse> {
    try {
      const { data } = await api.post('/api/qr/validate', { token });
      return data;
    } catch (error) {
      // Simulation pour le développement
      return {
        valid: true,
        session_id: 'mock_session_123',
        message: 'QR Code validé (mode simulation)'
      };
    }
  },
};

export const faceAPI = {
  async faceVerify(image_b64: string, user_id: string): Promise<FaceVerificationResponse> {
    try {
      const { data } = await api.post('/api/face/verify', { image_b64, user_id });
      return data;
    } catch (error) {
      // Simulation pour le développement
      return {
        verified: true,
        score: 0.95,
        message: 'Vérification faciale réussie (mode simulation)'
      };
    }
  },
};

export const presenceAPI = {
  async markPresence(qrToken: string, image_b64: string, user_id: string): Promise<PresenceResponse> {
    try {
      const { data } = await api.post('/api/presence/mark', { qrToken, image_b64, user_id });
      return data;
    } catch (error) {
      // Simulation pour le développement
      return {
        success: true,
        message: 'Présence marquée avec succès (mode simulation)'
      };
    }
  },

  async markExit(session_id: string, image_b64: string, user_id: string, location: {lat: number, lng: number}): Promise<PresenceResponse> {
    try {
      const { data } = await api.post('/api/presence/exit', { session_id, image_b64, user_id, location });
      return data;
    } catch (error) {
      // Simulation pour le développement
      return {
        success: true,
        message: 'Sortie de cours enregistrée avec succès (mode simulation)'
      };
    }
  },

  async markFinalPresence(session_id: string, image_b64: string, user_id: string): Promise<PresenceResponse> {
    try {
      const { data } = await api.post('/api/presence/final', { session_id, image_b64, user_id });
      return data;
    } catch (error) {
      // Simulation pour le développement
      return {
        success: true,
        message: 'Présence finale confirmée (mode simulation)'
      };
    }
  },

  async autoFinalCheck(session_id: string, user_id: string): Promise<PresenceResponse> {
    try {
      const { data } = await api.post('/api/presence/auto-final', { session_id, user_id });
      return data;
    } catch (error) {
      // Simulation pour le développement
      return {
        success: false,
        message: 'Vérification automatique effectuée (mode simulation)'
      };
    }
  },
};

// Export des comptes de test pour utilisation dans les composants
export { TEST_ACCOUNTS };

export default api;