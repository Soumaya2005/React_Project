import React, { useMemo } from 'react';
import {
  Box,
  Card,
  CardContent,
  Grid,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Button,
  Stack,
  LinearProgress,
} from '@mui/material';
import {
  Description,
  AttachMoney,
  Schedule,
  TrendingUp,
  ArrowForward,
} from '@mui/icons-material';
import StatCard from '../components/StatCard';
import StatusBadge from '../components/StatusBadge';
import { formatCurrency, formatDate } from '../utils/formatters';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const mockInvoices = [
  { id: 1, numero: 'INV-2024-001', date_creation: '2024-01-15', montant_ttc: 1500.00, statut: 'Payée' },
  { id: 2, numero: 'INV-2024-002', date_creation: '2024-01-18', montant_ttc: 2500.00, statut: 'En attente' },
  { id: 3, numero: 'INV-2024-003', date_creation: '2024-01-20', montant_ttc: 800.00, statut: 'Rejetée' },
  { id: 4, numero: 'INV-2024-004', date_creation: '2024-02-03', montant_ttc: 3200.00, statut: 'Payée' },
];

const UserDashboard = () => {
  const navigate = useNavigate();
  const { user } = useAuth();

  const kpis = useMemo(() => {
    const total = mockInvoices.length;
    const paid = mockInvoices.filter((i) => i.statut === 'Payée');
    const pending = mockInvoices.filter((i) => i.statut === 'En attente');
    const rejected = mockInvoices.filter((i) => i.statut === 'Rejetée');
    const paidAmount = paid.reduce((s, i) => s + i.montant_ttc, 0);
    const pendingAmount = pending.reduce((s, i) => s + i.montant_ttc, 0);
    const avg = mockInvoices.reduce((s, i) => s + i.montant_ttc, 0) / total;
    return { total, paid: paid.length, pending: pending.length, rejected: rejected.length, paidAmount, pendingAmount, avg };
  }, []);

  const recentInvoices = mockInvoices.slice(0, 5);

  const paymentRate = Math.round((kpis.paid / kpis.total) * 100);

  return (
    <Box>
      {/* Header */}
      <Box
        sx={{
          mb: 3,
          p: 3,
          borderRadius: '16px',
          background: 'linear-gradient(135deg, #7c3aed 0%, #a855f7 50%, #ec4899 100%)',
          color: '#fff',
        }}
      >
        <Typography variant="h5" sx={{ fontWeight: 700 }}>
          Bonjour, {user?.name || 'Comptable'} 👋
        </Typography>
        <Typography variant="body2" sx={{ opacity: 0.85, mt: 0.3 }}>
          Voici un résumé de vos activités de facturation
        </Typography>
      </Box>

      {/* KPI Cards */}
      <Grid container spacing={2.5} sx={{ mb: 3 }}>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Factures Créées"
            value={kpis.total}
            icon={<Description />}
            color="primary"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Montant Encaissé"
            value={formatCurrency(kpis.paidAmount)}
            icon={<AttachMoney />}
            color="success"
            trend={12}
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="En Attente"
            value={formatCurrency(kpis.pendingAmount)}
            icon={<Schedule />}
            color="warning"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Montant Moyen"
            value={formatCurrency(kpis.avg)}
            icon={<TrendingUp />}
            color="info"
          />
        </Grid>
      </Grid>

      <Grid container spacing={2.5} sx={{ mb: 3 }}>
        {/* Payment rate */}
        <Grid item xs={12} md={4}>
          <Card sx={{ height: '100%' }}>
            <CardContent>
              <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 2 }}>
                Taux de recouvrement
              </Typography>
              <Box sx={{ mb: 1.5 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
                  <Typography variant="caption" color="text.secondary">Payées</Typography>
                  <Typography variant="caption" sx={{ fontWeight: 700, color: '#10b981' }}>{paymentRate}%</Typography>
                </Box>
                <LinearProgress
                  variant="determinate"
                  value={paymentRate}
                  sx={{
                    height: 8,
                    borderRadius: 4,
                    background: '#f3e8ff',
                    '& .MuiLinearProgress-bar': {
                      background: 'linear-gradient(90deg, #10b981, #34d399)',
                      borderRadius: 4,
                    },
                  }}
                />
              </Box>
              <Stack spacing={1} sx={{ mt: 2 }}>
                {[
                  { label: 'Payées', count: kpis.paid, color: '#10b981' },
                  { label: 'En attente', count: kpis.pending, color: '#f59e0b' },
                  { label: 'Rejetées', count: kpis.rejected, color: '#ef4444' },
                ].map(({ label, count, color }) => (
                  <Box key={label} sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <Box sx={{ width: 8, height: 8, borderRadius: '50%', background: color }} />
                      <Typography variant="caption" color="text.secondary">{label}</Typography>
                    </Box>
                    <Typography variant="caption" sx={{ fontWeight: 700 }}>{count}</Typography>
                  </Box>
                ))}
              </Stack>
            </CardContent>
          </Card>
        </Grid>

        {/* Recent invoices */}
        <Grid item xs={12} md={8}>
          <Card sx={{ height: '100%' }}>
            <CardContent sx={{ pb: 0 }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>
                  Factures Récentes
                </Typography>
                <Button
                  size="small"
                  endIcon={<ArrowForward sx={{ fontSize: 14 }} />}
                  onClick={() => navigate('/invoices')}
                  sx={{ fontSize: '0.75rem', color: '#7c3aed', borderRadius: '8px' }}
                >
                  Voir tout
                </Button>
              </Box>
            </CardContent>
            <TableContainer>
              <Table size="small">
                <TableHead>
                  <TableRow>
                    <TableCell>Numéro</TableCell>
                    <TableCell>Date</TableCell>
                    <TableCell align="right">Montant</TableCell>
                    <TableCell align="center">Statut</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {recentInvoices.map((invoice) => (
                    <TableRow key={invoice.id}>
                      <TableCell>
                        <Typography variant="caption" sx={{ fontWeight: 700, color: '#7c3aed' }}>
                          {invoice.numero}
                        </Typography>
                      </TableCell>
                      <TableCell>
                        <Typography variant="caption" color="text.secondary">
                          {formatDate(invoice.date_creation)}
                        </Typography>
                      </TableCell>
                      <TableCell align="right">
                        <Typography variant="caption" sx={{ fontWeight: 700 }}>
                          {formatCurrency(invoice.montant_ttc)}
                        </Typography>
                      </TableCell>
                      <TableCell align="center">
                        <StatusBadge status={invoice.statut} />
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};

export default UserDashboard;
