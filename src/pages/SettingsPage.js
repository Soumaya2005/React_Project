import React, { useState } from 'react';
import {
  Box,
  Card,
  CardContent,
  Grid,
  Typography,
  TextField,
  Button,
  Switch,
  FormControlLabel,
  Divider,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Alert,
} from '@mui/material';
import {
  Add,
  Edit,
  Delete,
  SaveAs,
} from '@mui/icons-material';

// Mock data
const mockArticles = [
  { id: 1, designation: 'Ordinateur', prix_unitaire: 5000, categorie_id: 1 },
  { id: 2, designation: 'Souris', prix_unitaire: 50, categorie_id: 1 },
  { id: 3, designation: 'Formation 1 jour', prix_unitaire: 1500, categorie_id: 3 },
];

const mockCategories = [
  { id: 1, nom: 'Informatique' },
  { id: 2, nom: 'Services' },
  { id: 3, nom: 'Formation' },
];

const SettingsPage = () => {
  const [articles, setArticles] = useState(mockArticles);
  const [categories, setCategories] = useState(mockCategories);
  const [openArticleDialog, setOpenArticleDialog] = useState(false);
  const [openCategoryDialog, setOpenCategoryDialog] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);
  const [successMessage, setSuccessMessage] = useState('');

  // Article Form
  const [articleForm, setArticleForm] = useState({
    designation: '',
    prix_unitaire: '',
    categorie_id: '',
  });

  // Category Form
  const [categoryForm, setCategoryForm] = useState({
    nom: '',
  });

  // Handle Article Dialog
  const handleOpenArticleDialog = (article = null) => {
    if (article) {
      setSelectedItem(article);
      setArticleForm({
        designation: article.designation,
        prix_unitaire: article.prix_unitaire,
        categorie_id: article.categorie_id,
      });
    } else {
      setSelectedItem(null);
      setArticleForm({ designation: '', prix_unitaire: '', categorie_id: '' });
    }
    setOpenArticleDialog(true);
  };

  const handleCloseArticleDialog = () => {
    setOpenArticleDialog(false);
    setSelectedItem(null);
  };

  const handleSaveArticle = () => {
    if (!articleForm.designation || !articleForm.prix_unitaire) {
      alert('Veuillez remplir tous les champs');
      return;
    }

    if (selectedItem) {
      setArticles(
        articles.map((a) =>
          a.id === selectedItem.id ? { ...a, ...articleForm } : a
        )
      );
      setSuccessMessage('Article modifié avec succès');
    } else {
      const newArticle = {
        id: Date.now(),
        ...articleForm,
        prix_unitaire: parseFloat(articleForm.prix_unitaire),
      };
      setArticles([...articles, newArticle]);
      setSuccessMessage('Article ajouté avec succès');
    }
    handleCloseArticleDialog();
    setTimeout(() => setSuccessMessage(''), 3000);
  };

  const handleDeleteArticle = (id) => {
    setArticles(articles.filter((a) => a.id !== id));
    setSuccessMessage('Article supprimé');
    setTimeout(() => setSuccessMessage(''), 3000);
  };

  // Handle Category Dialog
  const handleOpenCategoryDialog = (category = null) => {
    if (category) {
      setSelectedItem(category);
      setCategoryForm({ nom: category.nom });
    } else {
      setSelectedItem(null);
      setCategoryForm({ nom: '' });
    }
    setOpenCategoryDialog(true);
  };

  const handleCloseCategoryDialog = () => {
    setOpenCategoryDialog(false);
    setSelectedItem(null);
  };

  const handleSaveCategory = () => {
    if (!categoryForm.nom) {
      alert('Veuillez entrer un nom de catégorie');
      return;
    }

    if (selectedItem) {
      setCategories(
        categories.map((c) =>
          c.id === selectedItem.id ? { ...c, nom: categoryForm.nom } : c
        )
      );
      setSuccessMessage('Catégorie modifiée');
    } else {
      const newCategory = {
        id: Date.now(),
        nom: categoryForm.nom,
      };
      setCategories([...categories, newCategory]);
      setSuccessMessage('Catégorie ajoutée');
    }
    handleCloseCategoryDialog();
    setTimeout(() => setSuccessMessage(''), 3000);
  };

  const handleDeleteCategory = (id) => {
    setCategories(categories.filter((c) => c.id !== id));
    setSuccessMessage('Catégorie supprimée');
    setTimeout(() => setSuccessMessage(''), 3000);
  };

  return (
    <Box>
      <Box sx={{ mb: 3 }}>
        <Typography variant="h4" gutterBottom>
          ⚙️ Paramètres
        </Typography>
        <Typography variant="body2" color="textSecondary">
          Gérez les articles et catégories
        </Typography>
      </Box>

      {successMessage && (
        <Alert severity="success" sx={{ mb: 2 }} onClose={() => setSuccessMessage('')}>
          {successMessage}
        </Alert>
      )}

      {/* Articles Section */}
      <Grid container spacing={3}>
        <Grid item xs={12}>
          <Card>
            <CardContent>
              <Box
                sx={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  mb: 2,
                }}
              >
                <Typography variant="h6" sx={{ fontWeight: 600 }}>
                  📦 Articles
                </Typography>
                <Button
                  variant="contained"
                  startIcon={<Add />}
                  onClick={() => handleOpenArticleDialog()}
                >
                  Ajouter
                </Button>
              </Box>

              <TableContainer component={Paper}>
                <Table>
                  <TableHead sx={{ backgroundColor: '#f5f5f5' }}>
                    <TableRow>
                      <TableCell sx={{ fontWeight: 600 }}>Désignation</TableCell>
                      <TableCell sx={{ fontWeight: 600 }}>Catégorie</TableCell>
                      <TableCell sx={{ fontWeight: 600 }} align="right">
                        Prix Unitaire
                      </TableCell>
                      <TableCell sx={{ fontWeight: 600 }} align="center">
                        Actions
                      </TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {articles.map((article) => (
                      <TableRow key={article.id}>
                        <TableCell>{article.designation}</TableCell>
                        <TableCell>
                          {
                            categories.find((c) => c.id === article.categorie_id)
                              ?.nom
                          }
                        </TableCell>
                        <TableCell align="right">{article.prix_unitaire}€</TableCell>
                        <TableCell align="center">
                          <Button
                            size="small"
                            startIcon={<Edit />}
                            onClick={() => handleOpenArticleDialog(article)}
                          >
                            Éditer
                          </Button>
                          <Button
                            size="small"
                            color="error"
                            startIcon={<Delete />}
                            onClick={() => handleDeleteArticle(article.id)}
                          >
                            Supprimer
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            </CardContent>
          </Card>
        </Grid>

        {/* Categories Section */}
        <Grid item xs={12}>
          <Card>
            <CardContent>
              <Box
                sx={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  mb: 2,
                }}
              >
                <Typography variant="h6" sx={{ fontWeight: 600 }}>
                  🏷️ Catégories
                </Typography>
                <Button
                  variant="contained"
                  startIcon={<Add />}
                  onClick={() => handleOpenCategoryDialog()}
                >
                  Ajouter
                </Button>
              </Box>

              <TableContainer component={Paper}>
                <Table>
                  <TableHead sx={{ backgroundColor: '#f5f5f5' }}>
                    <TableRow>
                      <TableCell sx={{ fontWeight: 600 }}>Nom</TableCell>
                      <TableCell sx={{ fontWeight: 600 }} align="center">
                        Actions
                      </TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {categories.map((category) => (
                      <TableRow key={category.id}>
                        <TableCell>{category.nom}</TableCell>
                        <TableCell align="center">
                          <Button
                            size="small"
                            startIcon={<Edit />}
                            onClick={() => handleOpenCategoryDialog(category)}
                          >
                            Éditer
                          </Button>
                          <Button
                            size="small"
                            color="error"
                            startIcon={<Delete />}
                            onClick={() => handleDeleteCategory(category.id)}
                          >
                            Supprimer
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Article Dialog */}
      <Dialog open={openArticleDialog} onClose={handleCloseArticleDialog} maxWidth="sm" fullWidth>
        <DialogTitle>
          {selectedItem ? 'Éditer Article' : 'Ajouter Article'}
        </DialogTitle>
        <DialogContent>
          <Box sx={{ mt: 2 }}>
            <TextField
              fullWidth
              label="Désignation"
              value={articleForm.designation}
              onChange={(e) =>
                setArticleForm({ ...articleForm, designation: e.target.value })
              }
              sx={{ mb: 2 }}
            />
            <TextField
              fullWidth
              type="number"
              label="Prix Unitaire"
              value={articleForm.prix_unitaire}
              onChange={(e) =>
                setArticleForm({
                  ...articleForm,
                  prix_unitaire: e.target.value,
                })
              }
              sx={{ mb: 2 }}
            />
            <TextField
              fullWidth
              select
              label="Catégorie"
              value={articleForm.categorie_id}
              onChange={(e) =>
                setArticleForm({
                  ...articleForm,
                  categorie_id: e.target.value,
                })
              }
              SelectProps={{
                native: true,
              }}
            >
              <option value="">--Sélectionner--</option>
              {categories.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.nom}
                </option>
              ))}
            </TextField>
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseArticleDialog}>Annuler</Button>
          <Button
            onClick={handleSaveArticle}
            variant="contained"
            startIcon={<SaveAs />}
          >
            Enregistrer
          </Button>
        </DialogActions>
      </Dialog>

      {/* Category Dialog */}
      <Dialog
        open={openCategoryDialog}
        onClose={handleCloseCategoryDialog}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle>
          {selectedItem ? 'Éditer Catégorie' : 'Ajouter Catégorie'}
        </DialogTitle>
        <DialogContent>
          <Box sx={{ mt: 2 }}>
            <TextField
              fullWidth
              label="Nom de la Catégorie"
              value={categoryForm.nom}
              onChange={(e) =>
                setCategoryForm({ ...categoryForm, nom: e.target.value })
              }
            />
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseCategoryDialog}>Annuler</Button>
          <Button
            onClick={handleSaveCategory}
            variant="contained"
            startIcon={<SaveAs />}
          >
            Enregistrer
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default SettingsPage;
