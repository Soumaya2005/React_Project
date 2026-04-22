export const formatCurrency = (amount) => {
  return new Intl.NumberFormat('fr-FR', {
    style: 'currency',
    currency: 'EUR',
  }).format(amount);
};

export const formatDate = (date) => {
  if (!date) return '-';
  return new Intl.DateTimeFormat('fr-FR', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(new Date(date));
};

export const formatDatetime = (date) => {
  return new Intl.DateTimeFormat('fr-FR', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(date));
};

export const getStatusColor = (status) => {
  const colors = {
    'En attente': 'warning',
    'Payée': 'success',
    'Rejetée': 'error',
    'Validée': 'info',
    'En cours': 'info',
  };
  return colors[status] || 'default';
};

export const getStatusLabel = (status) => {
  const labels = {
    'pending': 'En attente',
    'paid': 'Payée',
    'rejected': 'Rejetée',
    'validated': 'Validée',
    'draft': 'Brouillon',
  };
  return labels[status] || status;
};
