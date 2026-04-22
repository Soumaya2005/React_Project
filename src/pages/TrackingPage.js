import React, { useState } from 'react';
import {
  Box,
  Card,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Stack,
  TextField,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Divider,
  Alert,
} from '@mui/material';
import { Edit, SaveAs, TrackChanges } from '@mui/icons-material';
import StatusBadge from '../components/StatusBadge';
import { formatCurrency, formatDate } from '../utils/formatters';

const mockInvoices = [
  {
    id: 1,
    numero: 'INV-2024-001',
    date_creation: '2024-01-15',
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
    montant_ttc: 800.00,
    statut: 'Rejetée',
    date_depot: '2024-01-21',
    date_encaissement: null,
    type_virement: null,
  },
];

const TrackingPage = () => {
  const [invoices, setInvoices] = useState(mockInvoices);
  const [openEditDialog, setOpenEditDialog] = useState(false);
  const [selectedInvoice, setSelectedInvoice] = useState(null);
  const [saved, setSaved] = useState(false);
  const [formData, setFormData] = useState({
    date_depot: '',
    date_encaissement: '',
    type_virement: '',
    statut: '',
  });

  const handleOpenEdit = (invoice) => {
    setSelectedInvoice(invoice);
    setFormData({
      date_depot: invoice.date_depot || '',
      date_encaissement: invoice.date_encaissement || '',
      type_virement: invoice.type_virement || '',
      statut: invoice.statut || '',
    });
    setOpenEditDialog(true);
  };

  const handleCloseEdit = () => {
    setOpenEditDialog(false);
    setSelectedInvoice(null);
  };

  const handleSaveChanges = () => {
    if (selectedInvoice) {
      setInvoices(invoices.map((inv) =>
        inv.id === selectedInvoice.id ? { ...inv, ...formData } : inv
      ));
    }
    handleCloseEdit();
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <Box>
      {/* Header */}
      <Box sx={{ mb: 3, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <Box>
          <Typography variant="h4" sx={{ fontWeight: 700 }}>Suivi des Factures</Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 0.3 }}>
            Gérez les dates de dépôt, encaissement et type de virement
          </Typography>
        </Box>
        <Box
          sx={{
            width: 48,
            height: 48,
            borderRadius: '14px',
            background: 'linear-gradient(135deg, #ec4899, #f472b6)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#fff',
          }}
        >
          <TrackChanges />
        </Box>
      </Box>

      {saved && (
        <Alert
          severity="success"
          sx={{ mb: 2, borderRadius: '12px' }}
          onClose={() => setSaved(false)}
        >
          Suivi mis à jour avec succès !
        </Alert>
      )}

      <Card>
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Numéro</TableCell>
                <TableCell>Date Création</TableCell>
                <TableCell>Date Dépôt</TableCell>
                <TableCell>Date Encaissement</TableCell>
                <TableCell>Type Virement</TableCell>
                <TableCell align="right">Montant</TableCell>
                <TableCell align="center">Statut</TableCell>
                <TableCell align="center">Action</TableCell>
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
                    <Typography variant="body2" color="text.secondary">
                      {formatDate(invoice.date_creation)}
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <Typography variant="body2">
                      {formatDate(invoice.date_depot)}
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <Typography variant="body2" color={invoice.date_encaissement ? 'success.main' : 'text.secondary'} sx={{ fontWeight: invoice.date_encaissement ? 600 : 400 }}>
                      {formatDate(invoice.date_encaissement)}
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <Typography variant="body2">
                      {invoice.type_virement || (
                        <Box component="span" sx={{ color: 'text.disabled', fontStyle: 'italic' }}>Non renseigné</Box>
                      )}
                    </Typography>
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
                    <Button
                      size="small"
                      startIcon={<Edit sx={{ fontSize: 16 }} />}
                      onClick={() => handleOpenEdit(invoice)}
                      sx={{
                        borderRadius: '8px',
                        fontSize: '0.75rem',
                        background: 'linear-gradient(135deg, #7c3aed, #a855f7)',
                        color: '#fff',
                        '&:hover': {
                          background: 'linear-gradient(135deg, #5b21b6, #7c3aed)',
                          boxShadow: '0 4px 12px rgba(124,58,237,0.3)',
                        },
                      }}
                    >
                      Éditer
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Card>

      {/* Edit Dialog */}
      <Dialog open={openEditDialog} onClose={handleCloseEdit} maxWidth="sm" fullWidth>
        <DialogTitle sx={{ pb: 1 }}>
          <Typography variant="h6" sx={{ fontWeight: 700 }}>Éditer le Suivi</Typography>
          {selectedInvoice && (
            <Typography variant="body2" color="text.secondary">{selectedInvoice.numero}</Typography>
          )}
        </DialogTitle>
        <Divider />
        <DialogContent sx={{ pt: 2.5 }}>
          {selectedInvoice && (
            <Stack spacing={2.5}>
              <TextField
                fullWidth
                label="Date de Dépôt"
                type="date"
                value={formData.date_depot}
                onChange={(e) => setFormData({ ...formData, date_depot: e.target.value })}
                InputLabelProps={{ shrink: true }}
              />
              <TextField
                fullWidth
                label="Date d'Encaissement"
                type="date"
                value={formData.date_encaissement}
                onChange={(e) => setFormData({ ...formData, date_encaissement: e.target.value })}
                InputLabelProps={{ shrink: true }}
              />
              <FormControl fullWidth>
                <InputLabel>Type de Virement</InputLabel>
                <Select
                  value={formData.type_virement}
                  label="Type de Virement"
                  onChange={(e) => setFormData({ ...formData, type_virement: e.target.value })}
                  sx={{ borderRadius: '10px' }}
                >
                  <MenuItem value="">-- Non renseigné --</MenuItem>
                  <MenuItem value="Virement bancaire">Virement bancaire</MenuItem>
                  <MenuItem value="Chèque">Chèque</MenuItem>
                  <MenuItem value="Espèces">Espèces</MenuItem>
                  <MenuItem value="Carte bancaire">Carte bancaire</MenuItem>
                </Select>
              </FormControl>
              <FormControl fullWidth>
                <InputLabel>Statut</InputLabel>
                <Select
                  value={formData.statut}
                  label="Statut"
                  onChange={(e) => setFormData({ ...formData, statut: e.target.value })}
                  sx={{ borderRadius: '10px' }}
                >
                  <MenuItem value="En attente">En attente</MenuItem>
                  <MenuItem value="Payée">Payée</MenuItem>
                  <MenuItem value="Rejetée">Rejetée</MenuItem>
                </Select>
              </FormControl>
            </Stack>
          )}
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2.5, gap: 1 }}>
          <Button variant="outlined" onClick={handleCloseEdit} fullWidth sx={{ borderRadius: '10px' }}>
            Annuler
          </Button>
          <Button
            variant="contained"
            startIcon={<SaveAs />}
            onClick={handleSaveChanges}
            fullWidth
            sx={{ borderRadius: '10px' }}
          >
            Enregistrer
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default TrackingPage;
