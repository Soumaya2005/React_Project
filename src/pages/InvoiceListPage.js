import React, { useState, useMemo } from 'react';
import {
  Box,
  Card,
  CardContent,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  TextField,
  MenuItem,
  Button,
  Typography,
  Stack,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Grid,
  InputAdornment,
  Chip,
  Divider,
} from '@mui/material';
import {
  Download,
  Visibility,
  Search,
  FilterList,
  Receipt,
  CalendarToday,
} from '@mui/icons-material';
import StatusBadge from '../components/StatusBadge';
import { formatCurrency, formatDate } from '../utils/formatters';

const mockInvoices = [
  {
    id: 1,
    numero: 'INV-2024-001',
    date_creation: '2024-01-15',
    client: 'Entreprise A',
    montant_ttc: 1500.00,
    statut: 'Payée',
    date_depot: '2024-01-16',
    date_encaissement: '2024-01-20',
    type_virement: 'Virement bancaire',
  },
  {
    id: 2,
    numero: 'INV-2024-002',
    date_creation: '2024-01-18',
    client: 'Entreprise B',
    montant_ttc: 2500.00,
    statut: 'En attente',
    date_depot: '2024-01-19',
    date_encaissement: null,
    type_virement: null,
  },
  {
    id: 3,
    numero: 'INV-2024-003',
    date_creation: '2024-01-20',
    client: 'Entreprise C',
    montant_ttc: 800.00,
    statut: 'Rejetée',
    date_depot: '2024-01-21',
    date_encaissement: null,
    type_virement: null,
  },
  {
    id: 4,
    numero: 'INV-2024-004',
    date_creation: '2024-02-03',
    client: 'Entreprise D',
    montant_ttc: 3200.00,
    statut: 'Payée',
    date_depot: '2024-02-04',
    date_encaissement: '2024-02-10',
    type_virement: 'Chèque',
  },
];

const STATUTS = ['Payée', 'En attente', 'Rejetée'];

const InvoiceListPage = () => {
  const [invoices] = useState(mockInvoices);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('');
  const [openDetail, setOpenDetail] = useState(false);
  const [selectedInvoice, setSelectedInvoice] = useState(null);

  const filteredInvoices = useMemo(() => {
    return invoices.filter((inv) => {
      const matchSearch =
        inv.numero.toLowerCase().includes(searchTerm.toLowerCase()) ||
        inv.client.toLowerCase().includes(searchTerm.toLowerCase());
      const matchStatus = !filterStatus || inv.statut === filterStatus;
      return matchSearch && matchStatus;
    });
  }, [invoices, searchTerm, filterStatus]);

  const counts = useMemo(() => ({
    total: invoices.length,
    payee: invoices.filter((i) => i.statut === 'Payée').length,
    attente: invoices.filter((i) => i.statut === 'En attente').length,
    rejetee: invoices.filter((i) => i.statut === 'Rejetée').length,
  }), [invoices]);

  const handleViewDetail = (invoice) => {
    setSelectedInvoice(invoice);
    setOpenDetail(true);
  };

  const handleDownloadPDF = (invoice) => {
    console.log('PDF pour :', invoice.numero);
  };

  return (
    <Box>
      {/* Header */}
      <Box sx={{ mb: 3, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <Box>
          <Typography variant="h4" sx={{ fontWeight: 700, color: 'text.primary' }}>
            Factures
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 0.3 }}>
            Historique et suivi de toutes vos factures
          </Typography>
        </Box>
        <Box
          sx={{
            width: 48,
            height: 48,
            borderRadius: '14px',
            background: 'linear-gradient(135deg, #7c3aed, #ec4899)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#fff',
          }}
        >
          <Receipt />
        </Box>
      </Box>

      {/* Status quick filters */}
      <Stack direction="row" spacing={1.5} sx={{ mb: 3, flexWrap: 'wrap', gap: 1 }}>
        {[
          { label: `Toutes (${counts.total})`, value: '' },
          { label: `Payées (${counts.payee})`, value: 'Payée' },
          { label: `En attente (${counts.attente})`, value: 'En attente' },
          { label: `Rejetées (${counts.rejetee})`, value: 'Rejetée' },
        ].map((f) => (
          <Chip
            key={f.value}
            label={f.label}
            onClick={() => setFilterStatus(f.value)}
            variant={filterStatus === f.value ? 'filled' : 'outlined'}
            sx={{
              fontWeight: 600,
              borderRadius: '10px',
              cursor: 'pointer',
              ...(filterStatus === f.value
                ? {
                    background: 'linear-gradient(135deg, #7c3aed, #a855f7)',
                    color: '#fff',
                    border: 'none',
                  }
                : {
                    borderColor: 'rgba(124,58,237,0.3)',
                    color: '#7c3aed',
                  }),
            }}
          />
        ))}
      </Stack>

      {/* Search + Filter bar */}
      <Card sx={{ mb: 3 }}>
        <CardContent sx={{ py: 2 }}>
          <Grid container spacing={2} alignItems="center">
            <Grid item xs={12} sm={8}>
              <TextField
                fullWidth
                placeholder="Rechercher par numéro ou client..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                size="small"
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Search sx={{ color: '#a855f7', fontSize: 20 }} />
                    </InputAdornment>
                  ),
                }}
              />
            </Grid>
            <Grid item xs={12} sm={4}>
              <TextField
                fullWidth
                select
                label="Statut"
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                size="small"
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <FilterList sx={{ color: '#a855f7', fontSize: 20 }} />
                    </InputAdornment>
                  ),
                }}
              >
                <MenuItem value="">Tous les statuts</MenuItem>
                {STATUTS.map((s) => (
                  <MenuItem key={s} value={s}>{s}</MenuItem>
                ))}
              </TextField>
            </Grid>
          </Grid>
        </CardContent>
      </Card>

      {/* Table */}
      <Card>
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Numéro</TableCell>
                <TableCell>Client</TableCell>
                <TableCell>Date</TableCell>
                <TableCell align="right">Montant TTC</TableCell>
                <TableCell align="center">Statut</TableCell>
                <TableCell align="center">Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {filteredInvoices.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={6} align="center" sx={{ py: 6, color: 'text.secondary' }}>
                    Aucune facture trouvée
                  </TableCell>
                </TableRow>
              ) : (
                filteredInvoices.map((invoice) => (
                  <TableRow key={invoice.id}>
                    <TableCell>
                      <Typography variant="body2" sx={{ fontWeight: 700, color: '#7c3aed' }}>
                        {invoice.numero}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2" sx={{ fontWeight: 500 }}>
                        {invoice.client}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                        <CalendarToday sx={{ fontSize: 13, color: 'text.secondary' }} />
                        <Typography variant="body2" color="text.secondary">
                          {formatDate(invoice.date_creation)}
                        </Typography>
                      </Box>
                    </TableCell>
                    <TableCell align="right">
                      <Typography variant="body2" sx={{ fontWeight: 700 }}>
                        {formatCurrency(invoice.montant_ttc)}
                      </Typography>
                    </TableCell>
                    <TableCell align="center">
                      <StatusBadge status={invoice.statut} />
                    </TableCell>
                    <TableCell align="center">
                      <Stack direction="row" spacing={0.5} justifyContent="center">
                        <Button
                          size="small"
                          startIcon={<Visibility sx={{ fontSize: 16 }} />}
                          onClick={() => handleViewDetail(invoice)}
                          sx={{
                            borderRadius: '8px',
                            fontSize: '0.75rem',
                            color: '#7c3aed',
                            border: '1px solid rgba(124,58,237,0.3)',
                            '&:hover': { background: 'rgba(124,58,237,0.06)' },
                          }}
                        >
                          Voir
                        </Button>
                        <Button
                          size="small"
                          startIcon={<Download sx={{ fontSize: 16 }} />}
                          onClick={() => handleDownloadPDF(invoice)}
                          sx={{
                            borderRadius: '8px',
                            fontSize: '0.75rem',
                            color: '#10b981',
                            border: '1px solid rgba(16,185,129,0.3)',
                            '&:hover': { background: 'rgba(16,185,129,0.06)' },
                          }}
                        >
                          PDF
                        </Button>
                      </Stack>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </TableContainer>
        <Box sx={{ px: 2, py: 1.5, borderTop: '1px solid rgba(124,58,237,0.08)' }}>
          <Typography variant="caption" color="text.secondary">
            {filteredInvoices.length} facture(s) affichée(s) sur {invoices.length}
          </Typography>
        </Box>
      </Card>

      {/* Detail Dialog */}
      <Dialog open={openDetail} onClose={() => setOpenDetail(false)} maxWidth="sm" fullWidth>
        <DialogTitle sx={{ pb: 1 }}>
          <Typography variant="h6" sx={{ fontWeight: 700 }}>Détails de la Facture</Typography>
          {selectedInvoice && (
            <Typography variant="body2" color="text.secondary">{selectedInvoice.numero}</Typography>
          )}
        </DialogTitle>
        <Divider />
        <DialogContent sx={{ pt: 2 }}>
          {selectedInvoice && (
            <Stack spacing={2}>
              {[
                { label: 'Client', value: selectedInvoice.client },
                { label: 'Montant TTC', value: formatCurrency(selectedInvoice.montant_ttc) },
                { label: 'Date de création', value: formatDate(selectedInvoice.date_creation) },
                { label: 'Date de dépôt', value: formatDate(selectedInvoice.date_depot) },
                { label: "Date d'encaissement", value: formatDate(selectedInvoice.date_encaissement) },
                { label: 'Type de virement', value: selectedInvoice.type_virement || '-' },
              ].map(({ label, value }) => (
                <Box key={label} sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Typography variant="body2" color="text.secondary">{label}</Typography>
                  <Typography variant="body2" sx={{ fontWeight: 600 }}>{value}</Typography>
                </Box>
              ))}
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Typography variant="body2" color="text.secondary">Statut</Typography>
                <StatusBadge status={selectedInvoice.statut} />
              </Box>
            </Stack>
          )}
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button onClick={() => setOpenDetail(false)} variant="outlined">Fermer</Button>
          <Button
            startIcon={<Download />}
            variant="contained"
            onClick={() => handleDownloadPDF(selectedInvoice)}
          >
            Télécharger PDF
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default InvoiceListPage;
