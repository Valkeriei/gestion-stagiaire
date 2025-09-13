import { useEffect, useState } from "react";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableContainer, 
  TableHead, 
  TableRow, 
  Paper, 
  Button, 
  Typography,
  Container,
  Box,
  Avatar,
  Fade,
  Chip,
  Stack,
  Alert,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions
} from "@mui/material";
import {
  Archive,
  Person,
  Email,
  Phone,
  SupervisorAccount,
  RestoreFromTrash,
  DeleteForever,
  Warning,
  CheckCircle
} from "@mui/icons-material";
import { styled } from "@mui/material/styles";
import api from "../services/api";

// --- Blue palette (same as other components)
const BLUE1 = "#1e3c72";
const BLUE2 = "#2a5298";

// --- Styled components
const BackgroundContainer = styled(Box)({
  minHeight: "100vh",
  background: "linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)",
  padding: "40px 0"
});

const StyledTableContainer = styled(TableContainer)(({ theme }) => ({
  borderRadius: theme.spacing(3),
  overflow: "hidden",
  background: "rgba(255, 255, 255, 0.95)",
  backdropFilter: "blur(10px)",
  boxShadow: "0 20px 40px rgba(30, 60, 114, 0.15)"
}));

const StyledTableHead = styled(TableHead)(({ theme }) => ({
  background: `linear-gradient(135deg, ${BLUE1} 0%, ${BLUE2} 100%)`,
  "& .MuiTableCell-head": {
    color: "white",
    fontWeight: "bold",
    fontSize: "1rem",
    padding: theme.spacing(2)
  }
}));

const StyledTableRow = styled(TableRow)(({ theme }) => ({
  transition: "all 0.3s ease",
  "&:hover": {
    backgroundColor: "rgba(30, 60, 114, 0.05)",
    transform: "translateX(4px)",
    boxShadow: "0 4px 12px rgba(30, 60, 114, 0.1)"
  },
  "&:nth-of-type(even)": {
    backgroundColor: "rgba(245, 247, 250, 0.5)"
  }
}));

const StyledButton = styled(Button)(({ theme, variant, color }) => {
  const getStyles = () => {
    if (variant === "contained") {
      switch (color) {
        case "success":
          return {
            background: `linear-gradient(135deg, #28a745 0%, #20c997 100%)`,
            "&:hover": {
              background: `linear-gradient(135deg, #218838 0%, #1e7e6e 100%)`
            }
          };
        case "error":
          return {
            background: `linear-gradient(135deg, #dc3545 0%, #c82333 100%)`,
            "&:hover": {
              background: `linear-gradient(135deg, #c82333 0%, #a71e2a 100%)`
            }
          };
        default:
          return {};
      }
    }
    return {};
  };

  return {
    borderRadius: theme.spacing(2),
    textTransform: "none",
    fontWeight: 600,
    padding: theme.spacing(0.5, 2),
    transition: "all 0.3s ease",
    boxShadow: variant === "contained" ? "0 4px 12px rgba(0, 0, 0, 0.2)" : "none",
    "&:hover": {
      transform: "translateY(-1px)",
      boxShadow: variant === "contained" ? "0 6px 16px rgba(0, 0, 0, 0.3)" : "none"
    },
    ...getStyles()
  };
});

const StyledDialog = styled(Dialog)(({ theme }) => ({
  "& .MuiDialog-paper": {
    borderRadius: theme.spacing(3),
    background: "rgba(255, 255, 255, 0.95)",
    backdropFilter: "blur(10px)",
    boxShadow: "0 20px 40px rgba(30, 60, 114, 0.3)"
  }
}));

const ArchivedChip = styled(Chip)(({ theme }) => ({
  background: "linear-gradient(135deg, #6c757d 0%, #495057 100%)",
  color: "white",
  fontWeight: "bold",
  "& .MuiChip-icon": {
    color: "white"
  }
}));

const StagiairesArchives = () => {
  const [stagiaires, setStagiaires] = useState([]);
  const [confirmDialog, setConfirmDialog] = useState({
    open: false,
    type: '', // 'restore' or 'delete'
    stagiaireId: null,
    stagiaireName: ''
  });

  const fetchStagiaires = () => {
    api.get("/stagiaires/archives")
      .then(res => setStagiaires(res.data))
      .catch(err => console.error(err));
  };

  useEffect(() => {
    fetchStagiaires();
  }, []);

  const handleRestoreClick = (stagiaire) => {
    setConfirmDialog({
      open: true,
      type: 'restore',
      stagiaireId: stagiaire.id,
      stagiaireName: `${stagiaire.prenom} ${stagiaire.nom}`
    });
  };

  const handleDeleteClick = (stagiaire) => {
    setConfirmDialog({
      open: true,
      type: 'delete',
      stagiaireId: stagiaire.id,
      stagiaireName: `${stagiaire.prenom} ${stagiaire.nom}`
    });
  };

  const handleRestore = () => {
    const stagiaire = stagiaires.find(s => s.id === confirmDialog.stagiaireId);
    
    if (!stagiaire) {
      alert("Stagiaire non trouvé");
      return;
    }

    const updatedStagiaire = {
      nom: stagiaire.nom,
      prenom: stagiaire.prenom,
      email: stagiaire.email,
      telephone: stagiaire.telephone,
      dateDebut: stagiaire.dateDebut,
      dateFin: stagiaire.dateFin,
      encadrantId: stagiaire.encadrant.id,
      archived: false
    };

    api.put(`/stagiaires/${confirmDialog.stagiaireId}`, updatedStagiaire)
      .then(() => {
        fetchStagiaires();
        alert("Stagiaire restauré avec succès!");
        setConfirmDialog({ open: false, type: '', stagiaireId: null, stagiaireName: '' });
      })
      .catch(err => {
        console.error(err);
        alert("Erreur lors de la restauration");
      });
  };

  const handleDelete = () => {
    api.delete(`/stagiaires/${confirmDialog.stagiaireId}`)
      .then(() => {
        fetchStagiaires();
        alert("Stagiaire supprimé définitivement");
        setConfirmDialog({ open: false, type: '', stagiaireId: null, stagiaireName: '' });
      })
      .catch(err => {
        console.error(err);
        alert("Erreur lors de la suppression");
      });
  };

  const handleCloseDialog = () => {
    setConfirmDialog({ open: false, type: '', stagiaireId: null, stagiaireName: '' });
  };

  const handleConfirm = () => {
    if (confirmDialog.type === 'restore') {
      handleRestore();
    } else if (confirmDialog.type === 'delete') {
      handleDelete();
    }
  };

  return (
    <BackgroundContainer>
      <Container maxWidth="xl">
        <Fade in>
          <Box>
            {/* Header */}
            <Box textAlign="center" mb={6}>
              <Avatar
                sx={{
                  width: 80,
                  height: 80,
                  background: `linear-gradient(135deg, #6c757d 0%, #495057 100%)`,
                  mx: "auto",
                  mb: 3,
                  boxShadow: "0 8px 25px rgba(108, 117, 125, 0.4)"
                }}
              >
                <Archive sx={{ fontSize: 40 }} />
              </Avatar>

              <Typography
                variant="h2"
                component="h1"
                gutterBottom
                sx={{
                  background: `linear-gradient(135deg, #6c757d 0%, #495057 100%)`,
                  WebkitBackgroundClip: "text",
                  backgroundClip: "text",
                  color: "transparent",
                  fontWeight: "bold",
                  mb: 2
                }}
              >
                Stagiaires Archivés
              </Typography>
              <Typography variant="h6" color="text.secondary">
                Gérez vos anciens stagiaires - Restaurez ou supprimez définitivement
              </Typography>
            </Box>

            {/* Info Alert */}
            {stagiaires.length > 0 && (
              <Alert 
                severity="info" 
                sx={{ 
                  mb: 4, 
                  borderRadius: 3,
                  backgroundColor: "rgba(30, 60, 114, 0.1)",
                  border: `1px solid rgba(30, 60, 114, 0.2)`,
                  "& .MuiAlert-icon": { color: BLUE1 }
                }}
              >
                <Typography variant="body1">
                  <strong>{stagiaires.length}</strong> stagiaire{stagiaires.length > 1 ? 's' : ''} archivé{stagiaires.length > 1 ? 's' : ''} trouvé{stagiaires.length > 1 ? 's' : ''}. 
                  Vous pouvez les restaurer pour les remettre en activité ou les supprimer définitivement.
                </Typography>
              </Alert>
            )}

            {/* Main Table */}
            <StyledTableContainer component={Paper} elevation={12}>
              <Table>
                <StyledTableHead>
                  <TableRow>
                    <TableCell><Person sx={{ mr: 1, verticalAlign: 'middle' }} />Nom</TableCell>
                    <TableCell><Person sx={{ mr: 1, verticalAlign: 'middle' }} />Prénom</TableCell>
                    <TableCell><Email sx={{ mr: 1, verticalAlign: 'middle' }} />Email</TableCell>
                    <TableCell><Phone sx={{ mr: 1, verticalAlign: 'middle' }} />Téléphone</TableCell>
                    <TableCell><SupervisorAccount sx={{ mr: 1, verticalAlign: 'middle' }} />Encadrant</TableCell>
                    <TableCell align="center">Statut</TableCell>
                    <TableCell align="center">Actions</TableCell>
                  </TableRow>
                </StyledTableHead>
                <TableBody>
                  {stagiaires.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={7}>
                        <Box textAlign="center" py={6}>
                          <Archive sx={{ fontSize: 64, color: "text.disabled", mb: 2 }} />
                          <Typography variant="h6" color="text.secondary" gutterBottom>
                            Aucun stagiaire archivé
                          </Typography>
                          <Typography variant="body2" color="text.secondary">
                            Les stagiaires archivés apparaîtront ici
                          </Typography>
                        </Box>
                      </TableCell>
                    </TableRow>
                  ) : (
                    stagiaires.map(s => (
                      <StyledTableRow key={s.id}>
                        <TableCell>
                          <Typography variant="body1" fontWeight="600">
                            {s.nom}
                          </Typography>
                        </TableCell>
                        <TableCell>
                          <Typography variant="body1" fontWeight="600">
                            {s.prenom}
                          </Typography>
                        </TableCell>
                        <TableCell>
                          <Typography variant="body2" color="text.secondary">
                            {s.email}
                          </Typography>
                        </TableCell>
                        <TableCell>
                          <Typography variant="body2">
                            {s.telephone}
                          </Typography>
                        </TableCell>
                        <TableCell>
                          <Chip
                            label={`${s.encadrant?.nom} ${s.encadrant?.prenom}`}
                            variant="outlined"
                            size="small"
                            sx={{
                              borderColor: "#6c757d",
                              color: "#6c757d",
                              fontWeight: 600
                            }}
                          />
                        </TableCell>
                        <TableCell align="center">
                          <ArchivedChip
                            icon={<Archive />}
                            label="Archivé"
                            size="small"
                          />
                        </TableCell>
                        <TableCell>
                          <Stack direction="row" spacing={1} justifyContent="center">
                            <StyledButton
                              variant="contained"
                              color="success"
                              onClick={() => handleRestoreClick(s)}
                              size="small"
                              startIcon={<RestoreFromTrash />}
                            >
                              Restaurer
                            </StyledButton>
                            <StyledButton
                              variant="contained"
                              color="error"
                              onClick={() => handleDeleteClick(s)}
                              size="small"
                              startIcon={<DeleteForever />}
                            >
                              Supprimer
                            </StyledButton>
                          </Stack>
                        </TableCell>
                      </StyledTableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </StyledTableContainer>
          </Box>
        </Fade>

        {/* Confirmation Dialog */}
        <StyledDialog open={confirmDialog.open} onClose={handleCloseDialog} maxWidth="sm" fullWidth>
          <Box sx={{ 
            background: confirmDialog.type === 'restore' 
              ? `linear-gradient(135deg, #28a745 0%, #20c997 100%)` 
              : `linear-gradient(135deg, #dc3545 0%, #c82333 100%)`, 
            p: 3 
          }}>
            <DialogTitle sx={{ color: 'white', fontWeight: 'bold', p: 0, display: 'flex', alignItems: 'center' }}>
              {confirmDialog.type === 'restore' ? (
                <>
                  <RestoreFromTrash sx={{ mr: 2 }} />
                  Confirmer la restauration
                </>
              ) : (
                <>
                  <Warning sx={{ mr: 2 }} />
                  Confirmer la suppression définitive
                </>
              )}
            </DialogTitle>
          </Box>
          <DialogContent sx={{ p: 4 }}>
            <Box textAlign="center">
              <Avatar
                sx={{
                  width: 64,
                  height: 64,
                  mx: "auto",
                  mb: 3,
                  backgroundColor: confirmDialog.type === 'restore' ? 'success.main' : 'error.main'
                }}
              >
                {confirmDialog.type === 'restore' ? <CheckCircle sx={{ fontSize: 32 }} /> : <Warning sx={{ fontSize: 32 }} />}
              </Avatar>
              
              <Typography variant="h6" gutterBottom>
                {confirmDialog.type === 'restore' 
                  ? `Restaurer ${confirmDialog.stagiaireName} ?`
                  : `Supprimer définitivement ${confirmDialog.stagiaireName} ?`
                }
              </Typography>
              
              <Typography variant="body1" color="text.secondary" sx={{ mb: 2 }}>
                {confirmDialog.type === 'restore' 
                  ? "Ce stagiaire sera remis dans la liste des stagiaires actifs et pourra à nouveau accéder au système."
                  : "Cette action est irréversible. Toutes les données de ce stagiaire seront définitivement supprimées."
                }
              </Typography>

              {confirmDialog.type === 'delete' && (
                <Alert severity="error" sx={{ mt: 3, textAlign: 'left' }}>
                  <Typography variant="body2">
                    <strong>Attention :</strong> Cette suppression est définitive et ne peut pas être annulée.
                  </Typography>
                </Alert>
              )}
            </Box>
          </DialogContent>
          <DialogActions sx={{ p: 3, gap: 2 }}>
            <Button onClick={handleCloseDialog} variant="outlined" size="large">
              Annuler
            </Button>
            <StyledButton 
              onClick={handleConfirm} 
              variant="contained" 
              color={confirmDialog.type === 'restore' ? 'success' : 'error'}
              size="large"
              startIcon={confirmDialog.type === 'restore' ? <RestoreFromTrash /> : <DeleteForever />}
            >
              {confirmDialog.type === 'restore' ? 'Restaurer' : 'Supprimer définitivement'}
            </StyledButton>
          </DialogActions>
        </StyledDialog>
      </Container>
    </BackgroundContainer>
  );
};

export default StagiairesArchives;