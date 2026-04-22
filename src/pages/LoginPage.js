import React, { useState } from 'react';
import {
  Box,
  Card,
  CardContent,
  Container,
  TextField,
  Button,
  Typography,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Alert,
  Grid,
} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const LoginPage = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('user');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      if (!email || !password) {
        setError('Veuillez remplir tous les champs');
        return;
      }

      await login(email, password, role);
      navigate(role === 'admin' ? '/dashboard-admin' : '/dashboard-user');
    } catch (err) {
      setError('Erreur lors de la connexion. Veuillez réessayer.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container maxWidth="sm">
      <Box
        sx={{
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <Card sx={{ width: '100%', boxShadow: 3 }}>
          <CardContent sx={{ p: 4 }}>
            <Box sx={{ textAlign: 'center', mb: 3 }}>
              <Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>
                📄 Gestion des Factures
              </Typography>
              <Typography variant="body2" color="textSecondary">
                Connectez-vous pour continuer
              </Typography>
            </Box>

            {error && (
              <Alert severity="error" sx={{ mb: 2 }}>
                {error}
              </Alert>
            )}

            <form onSubmit={handleLogin}>
              <TextField
                fullWidth
                label="Email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                margin="normal"
                placeholder="exemple@email.com"
              />

              <TextField
                fullWidth
                label="Mot de passe"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                margin="normal"
                placeholder="••••••••"
              />

              <FormControl fullWidth sx={{ mt: 2, mb: 3 }}>
                <InputLabel>Rôle</InputLabel>
                <Select
                  value={role}
                  label="Rôle"
                  onChange={(e) => setRole(e.target.value)}
                >
                  <MenuItem value="user">👤 Comptable / Agent</MenuItem>
                  <MenuItem value="admin">👨‍💼 Administrateur</MenuItem>
                </Select>
              </FormControl>

              <Button
                fullWidth
                variant="contained"
                size="large"
                type="submit"
                disabled={loading}
                sx={{ mb: 2 }}
              >
                {loading ? 'Connexion en cours...' : 'Se Connecter'}
              </Button>
            </form>

            <Alert severity="info" sx={{ mt: 2 }}>
              <Typography variant="body2" sx={{ mb: 1 }}>
                <strong>Comptes de test :</strong>
              </Typography>
              <Typography variant="caption" display="block">
                📧 Email: user@email.com | Rôle: Comptable
              </Typography>
              <Typography variant="caption" display="block">
                📧 Email: admin@email.com | Rôle: Administrateur
              </Typography>
              <Typography variant="caption" display="block">
                🔑 Mot de passe: password123
              </Typography>
            </Alert>
          </CardContent>
        </Card>
      </Box>
    </Container>
  );
};

export default LoginPage;
