import React, { useState } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Alert,
  Stack,
  Divider,
  Chip,
} from '@mui/material';
import { Check, Close, Verified, HourglassEmpty } from '@mui/icons-material';
import { formatCurrency, formatDate } from '../utils/formatters';

const mockPendingInvoices = [
  { id: 1, numero: 'INV-2024-005', date_creation: '2024-01-22', client: 'Entreprise E', montant_ttc: 3500.00, statut: 'En attente' },
  { id: 2, numero: 'INV-2024-006', date_creation: '2024-01-23', client: 'Entreprise F', montant_ttc: 2200.00, statut: 'En attente' },
  { id: 3, numero: 'INV-2024-007', date_creation: '2024-01-24', client: 'Entreprise G', montant_ttc: 1800.00, statut: 'En attente' },
];

const ValidationPage = () => {
  const [invoices, setInvoices] = useState(mockPendingInvoices);
  const [openConfirmDialog, setOpenConfirmDialog] = useState(false);
  const [selectedInvoice, setSelectedInvoice] = useState(null);
  const [actionType, setActionType] = useState(null);
  const [successMessage, setSuccessMessage] = useState('');

  const handleOpenConfirm = (invoice, action) => {
    setSelectedInvoice(invoice);
    setActionType(action);
    setOpenConfirmDialog(true);
  };

  const handleCloseConfirm = () => {
    setOpenConfirmDialog(false);
    setSelectedInvoice(null);
    setActionType(null);
  };

  const handleConfirmAction = () => {
    if (selectedInvoice) {
      setInvoices(invoices.filter((inv) => inv.id !== selectedInvoice.id));
      setSuccessMessage(
        actionType === 'approve'
          ? `Facture ${selectedInvoice.numero} validée avec succès !`
          : `Facture ${selectedInvoice.numero} rejetée.`
      );
    }
    handleCloseConfirm();
    setTimeout(() => setSuccessMessage(''), 4000);
  };

  const totalEnAttente = invoices.reduce((s, i) => s + i.montant_ttc, 0);

  return (
    <Box>
      {/* Header */}
      <Box sx={{ mb: 3, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <Box>
          <Typography variant="h4" sx={{ fontWeight: 700 }}>Validation des Factures</Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 0.3 }}>
            Approuver ou rejeter les factures soumises
          </Typography>
        </Box>
        <Box
          sx={{
            width: 48,
            height: 48,
            borderRadius: '14px',
            background: 'linear-gradient(135deg, #10b981, #34d399)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#fff',
          }}
        >
          <Verified />
        </Box>
      </Box>

      {successMessage && (
        <Alert
          severity={successMessage.includes('validée') ? 'success' : 'warning'}
          sx={{ mb: 2, borderRadius: '12px' }}
          onClose={() => setSuccessMessage('')}
        >
          {successMessage}
        </Alert>
      )}

      {/* Summary banner */}
      {invoices.length > 0 && (
        <Card
          sx={{
            mb: 3,
            background: 'linear-gradient(135deg, #fffbeb 0%, #fef3c7 100%)',
            border: '1px solid #fde68a',
          }}
        >
          <CardContent sx={{ py: 2, display: 'flex', alignItems: 'center', gap: 2 }}>
            <HourglassEmpty sx={{ color: '#d97706', fontSize: 28 }} />
            <Box>
              <Typography variant="body2" sx={{ fontWeight: 700, color: '#92400e' }}>
                {invoices.length} facture(s) en attente de validation
              </Typography>
              <Typography variant="caption" sx={{ color: '#b45309' }}>
                Montant total : {formatCurrency(totalEnAttente)}
              </Typography>
            </Box>
          </CardContent>
        </Card>
      )}

      <Card>
        {invoices.length === 0 ? (
          <CardContent sx={{ textAlign: 'center', py: 8 }}>
            <Verified sx={{ fontSize: 56, color: '#a855f7', mb: 2 }} />
            <Typography variant="h6" sx={{ fontWeight: 600, color: 'text.secondary' }}>
              Toutes les factures ont été traitées
            </Typography>
            <Typography variant="body2" color="text.disabled" sx={{ mt: 0.5 }}>
              Aucune facture en attente de validation
            </Typography>
          </CardContent>
        ) : (
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Numéro</TableCell>
                  <TableCell>Client</TableCell>
                  <TableCell>Date</TableCell>
                  <TableCell align="right">Montant</TableCell>
                  <TableCell align="center">Statut</TableCell>
                  <TableCell align="center">Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {invoices.map((invoice) => (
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
                      <Typography variant="body2" color="text.secondary">
                        {formatDate(invoice.date_creation)}
                      </Typography>
                    </TableCell>
                    <TableCell align="right">
                      <Typography variant="body2" sx={{ fontWeight: 700 }}>
                        {formatCurrency(invoice.montant_ttc)}
                      </Typography>
                    </TableCell>
                    <TableCell align="center">
                      <Chip
                        label="En attente"
                        size="small"
                        sx={{
                          background: '#fffbeb',
                          color: '#d97706',
                          border: '1px solid #fde68a',
                          fontWeight: 600,
                          fontSize: '0.72rem',
                          borderRadius: '8px',
                        }}
                      />
                    </TableCell>
                    <TableCell align="center">
                      <Stack direction="row" spacing={1} justifyContent="center">
                        <Button
                          size="small"
                          startIcon={<Check sx={{ fontSize: 16 }} />}
                          onClick={() => handleOpenConfirm(invoice, 'approve')}
                          sx={{
                            borderRadius: '8px',
                            fontSize: '0.75rem',
                            background: 'linear-gradient(135deg, #10b981, #34d399)',
                            color: '#fff',
                            '&:hover': {
                              background: 'linear-gradient(135deg, #059669, #10b981)',
                              boxShadow: '0 4px 12px rgba(16,185,129,0.35)',
                            },
                          }}
                        >
                          Valider
                        </Button>
                        <Button
                          size="small"
                          startIcon={<Close sx={{ fontSize: 16 }} />}
                          onClick={() => handleOpenConfirm(invoice, 'reject')}
                          sx={{
                            borderRadius: '8px',
                            fontSize: '0.75rem',
                            background: 'linear-gradient(135deg, #ef4444, #f87171)',
                            color: '#fff',
                            '&:hover': {
                              background: 'linear-gradient(135deg, #dc2626, #ef4444)',
                              boxShadow: '0 4px 12px rgba(239,68,68,0.35)',
                            },
                          }}
                        >
                          Rejeter
                        </Button>
                      </Stack>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        )}
      </Card>

      {/* Confirmation Dialog */}
      <Dialog open={openConfirmDialog} onClose={handleCloseConfirm} maxWidth="xs" fullWidth>
        <DialogTitle sx={{ pb: 1 }}>
          <Typography variant="h6" sx={{ fontWeight: 700 }}>
            {actionType === 'approve' ? 'Confirmer la Validation' : 'Confirmer le Rejet'}
          </Typography>
        </DialogTitle>
        <Divider />
        <DialogContent sx={{ pt: 2.5 }}>
          {selectedInvoice && (
            <Box>
              <Box
                sx={{
                  p: 2,
                  borderRadius: '12px',
                  background: actionType === 'approve'
                    ? 'linear-gradient(135deg, #f0fdf4, #dcfce7)'
                    : 'linear-gradient(135deg, #fef2f2, #fee2e2)',
                  border: actionType === 'approve'
                    ? '1px solid #bbf7d0'
                    : '1px solid #fecaca',
                  mb: 2,
                }}
              >
                <Typography variant="body2" sx={{ fontWeight: 600, mb: 1 }}>
                  {selectedInvoice.numero}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {selectedInvoice.client}
                </Typography>
                <Typography variant="body2" sx={{ fontWeight: 700, mt: 0.5 }}>
                  {formatCurrency(selectedInvoice.montant_ttc)}
                </Typography>
              </Box>
              <Typography variant="body2" color="text.secondary">
                {actionType === 'approve'
                  ? 'Cette facture sera marquée comme validée.'
                  : 'Cette facture sera marquée comme rejetée.'}
              </Typography>
            </Box>
          )}
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2.5, gap: 1 }}>
          <Button variant="outlined" onClick={handleCloseConfirm} fullWidth sx={{ borderRadius: '10px' }}>
            Annuler
          </Button>
          <Button
            variant="contained"
            onClick={handleConfirmAction}
            fullWidth
            sx={{
              borderRadius: '10px',
              background: actionType === 'approve'
                ? 'linear-gradient(135deg, #10b981, #34d399)'
                : 'linear-gradient(135deg, #ef4444, #f87171)',
              '&:hover': {
                background: actionType === 'approve'
                  ? 'linear-gradient(135deg, #059669, #10b981)'
                  : 'linear-gradient(135deg, #dc2626, #ef4444)',
              },
            }}
          >
            {actionType === 'approve' ? 'Valider' : 'Rejeter'}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default ValidationPage;
