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
  Stack,
} from '@mui/material';
import {
  Description,
  AttachMoney,
  CheckCircle,
  HourglassEmpty,
  TrendingUp,
} from '@mui/icons-material';
import StatCard from '../components/StatCard';
import StatusBadge from '../components/StatusBadge';
import { formatCurrency, formatDate } from '../utils/formatters';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';

const mockInvoices = [
  { id: 1, numero: 'INV-2024-001', client: 'Entreprise A', montant_ttc: 1500.00, statut: 'Payée', date_creation: '2024-01-15' },
  { id: 2, numero: 'INV-2024-002', client: 'Entreprise B', montant_ttc: 2500.00, statut: 'En attente', date_creation: '2024-01-18' },
  { id: 3, numero: 'INV-2024-003', client: 'Entreprise C', montant_ttc: 800.00, statut: 'Rejetée', date_creation: '2024-01-20' },
  { id: 4, numero: 'INV-2024-004', client: 'Entreprise D', montant_ttc: 3200.00, statut: 'Payée', date_creation: '2024-01-22' },
  { id: 5, numero: 'INV-2024-005', client: 'Entreprise E', montant_ttc: 4100.00, statut: 'Payée', date_creation: '2024-02-05' },
  { id: 6, numero: 'INV-2024-006', client: 'Entreprise F', montant_ttc: 1900.00, statut: 'En attente', date_creation: '2024-02-10' },
];

const monthlyData = [
  { month: 'Jan', montant: 8000, count: 4 },
  { month: 'Fév', montant: 6000, count: 2 },
  { month: 'Mar', montant: 9500, count: 5 },
  { month: 'Avr', montant: 7200, count: 3 },
  { month: 'Mai', montant: 11000, count: 6 },
  { month: 'Juin', montant: 8800, count: 4 },
];

const PIE_COLORS = ['#10b981', '#f59e0b', '#ef4444'];

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <Box sx={{ background: '#fff', border: '1px solid rgba(124,58,237,0.15)', borderRadius: '10px', p: 1.5, boxShadow: '0 4px 16px rgba(0,0,0,0.1)' }}>
        <Typography variant="caption" sx={{ fontWeight: 700, color: '#5b21b6' }}>{label}</Typography>
        {payload.map((p, i) => (
          <Typography key={i} variant="caption" sx={{ display: 'block', color: p.color }}>
            {p.name}: {p.name === 'Montant (€)' ? formatCurrency(p.value) : p.value}
          </Typography>
        ))}
      </Box>
    );
  }
  return null;
};

const AdminDashboard = () => {
  const kpis = useMemo(() => {
    const total = mockInvoices.length;
    const totalCA = mockInvoices.reduce((s, i) => s + i.montant_ttc, 0);
    const paid = mockInvoices.filter((i) => i.statut === 'Payée').reduce((s, i) => s + i.montant_ttc, 0);
    const pending = mockInvoices.filter((i) => i.statut === 'En attente').reduce((s, i) => s + i.montant_ttc, 0);
    return { total, totalCA, paid, pending };
  }, []);

  const statusData = useMemo(() => [
    { name: 'Payées', value: mockInvoices.filter((i) => i.statut === 'Payée').reduce((s, i) => s + i.montant_ttc, 0) },
    { name: 'En attente', value: mockInvoices.filter((i) => i.statut === 'En attente').reduce((s, i) => s + i.montant_ttc, 0) },
    { name: 'Rejetées', value: mockInvoices.filter((i) => i.statut === 'Rejetée').reduce((s, i) => s + i.montant_ttc, 0) },
  ], []);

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
          Dashboard Administrateur
        </Typography>
        <Typography variant="body2" sx={{ opacity: 0.85, mt: 0.3 }}>
          Vue d'ensemble et analyse de toutes les factures
        </Typography>
      </Box>

      {/* KPI Cards */}
      <Grid container spacing={2.5} sx={{ mb: 3 }}>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard title="Total Factures" value={kpis.total} icon={<Description />} color="primary" />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard title="Chiffre d'Affaires" value={formatCurrency(kpis.totalCA)} icon={<TrendingUp />} color="secondary" trend={8} />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard title="Total Encaissé" value={formatCurrency(kpis.paid)} icon={<CheckCircle />} color="success" trend={25} />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard title="En Attente" value={formatCurrency(kpis.pending)} icon={<HourglassEmpty />} color="warning" />
        </Grid>
      </Grid>

      {/* Charts row 1 */}
      <Grid container spacing={2.5} sx={{ mb: 2.5 }}>
        {/* CA Mensuel */}
        <Grid item xs={12} md={8}>
          <Card>
            <CardContent>
              <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 2.5 }}>
                CA Mensuel
              </Typography>
              <ResponsiveContainer width="100%" height={260}>
                <LineChart data={monthlyData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(124,58,237,0.08)" />
                  <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#6b7280' }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 12, fill: '#6b7280' }} axisLine={false} tickLine={false} tickFormatter={(v) => `${v / 1000}k€`} />
                  <Tooltip content={<CustomTooltip />} />
                  <defs>
                    <linearGradient id="lineGradient" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="#7c3aed" />
                      <stop offset="100%" stopColor="#ec4899" />
                    </linearGradient>
                  </defs>
                  <Line
                    type="monotone"
                    dataKey="montant"
                    stroke="url(#lineGradient)"
                    strokeWidth={3}
                    dot={{ fill: '#7c3aed', strokeWidth: 2, r: 5 }}
                    activeDot={{ r: 7 }}
                    name="Montant (€)"
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>

        {/* Répartition par statut */}
        <Grid item xs={12} md={4}>
          <Card sx={{ height: '100%' }}>
            <CardContent>
              <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 2.5 }}>
                Répartition par Statut
              </Typography>
              <ResponsiveContainer width="100%" height={220}>
                <PieChart>
                  <Pie
                    data={statusData}
                    cx="50%"
                    cy="50%"
                    innerRadius={55}
                    outerRadius={85}
                    paddingAngle={4}
                    dataKey="value"
                  >
                    {statusData.map((_, index) => (
                      <Cell key={index} fill={PIE_COLORS[index]} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value) => formatCurrency(value)} />
                </PieChart>
              </ResponsiveContainer>
              <Stack spacing={0.8} sx={{ mt: 1 }}>
                {statusData.map((item, i) => (
                  <Box key={item.name} sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <Box sx={{ width: 10, height: 10, borderRadius: '3px', background: PIE_COLORS[i] }} />
                      <Typography variant="caption" color="text.secondary">{item.name}</Typography>
                    </Box>
                    <Typography variant="caption" sx={{ fontWeight: 700 }}>{formatCurrency(item.value)}</Typography>
                  </Box>
                ))}
              </Stack>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Nombre de factures par mois */}
      <Card sx={{ mb: 2.5 }}>
        <CardContent>
          <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 2.5 }}>
            Nombre de Factures par Mois
          </Typography>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={monthlyData} barSize={36}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(124,58,237,0.08)" />
              <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#6b7280' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 12, fill: '#6b7280' }} axisLine={false} tickLine={false} allowDecimals={false} />
              <Tooltip content={<CustomTooltip />} />
              <defs>
                <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#a855f7" />
                  <stop offset="100%" stopColor="#7c3aed" />
                </linearGradient>
              </defs>
              <Bar dataKey="count" fill="url(#barGradient)" name="Nombre de factures" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Recent invoices */}
      <Card>
        <CardContent sx={{ pb: 0 }}>
          <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 2 }}>
            Factures Récentes
          </Typography>
        </CardContent>
        <TableContainer>
          <Table size="small">
            <TableHead>
              <TableRow>
                <TableCell>Numéro</TableCell>
                <TableCell>Client</TableCell>
                <TableCell>Date</TableCell>
                <TableCell align="right">Montant</TableCell>
                <TableCell align="center">Statut</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {mockInvoices.map((invoice) => (
                <TableRow key={invoice.id}>
                  <TableCell>
                    <Typography variant="caption" sx={{ fontWeight: 700, color: '#7c3aed' }}>
                      {invoice.numero}
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <Typography variant="caption" sx={{ fontWeight: 500 }}>{invoice.client}</Typography>
                  </TableCell>
                  <TableCell>
                    <Typography variant="caption" color="text.secondary">{formatDate(invoice.date_creation)}</Typography>
                  </TableCell>
                  <TableCell align="right">
                    <Typography variant="caption" sx={{ fontWeight: 700 }}>{formatCurrency(invoice.montant_ttc)}</Typography>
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
    </Box>
  );
};

export default AdminDashboard;
