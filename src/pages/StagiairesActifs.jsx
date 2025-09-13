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
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Container,
  Box,
  Avatar,
  Fade,
  Card,
  CardHeader,
  InputAdornment,
  Chip,
  Stack,
  Grid
} from "@mui/material";
import {
  Person,
  Email,
  Phone,
  SupervisorAccount,
  NoteAdd,
  Visibility,
  CalendarToday,
  Archive,
  Delete,
  EventNote,
  Business,
  AccessTime
} from "@mui/icons-material";
import { styled } from "@mui/material/styles";
import api from "../services/api";

// --- Blue palette (same as AddStagiaire)
const BLUE1 = "#1e3c72";
const BLUE2 = "#2a5298";

// --- Styled components
const BackgroundContainer = styled(Box)({
  minHeight: "100vh",
  background: "linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)",
  padding: "40px 0"
});

const GradientCard = styled(Card)(({ theme }) => ({
  background: `linear-gradient(135deg, ${BLUE1} 0%, ${BLUE2} 100%)`,
  color: "white",
  borderRadius: theme.spacing(3),
  boxShadow: "0 20px 40px rgba(30, 60, 114, 0.3)"
}));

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
        case "info":
          return {
            background: `linear-gradient(135deg, #17a2b8 0%, #138496 100%)`,
            "&:hover": {
              background: `linear-gradient(135deg, #138496 0%, #117a8b 100%)`
            }
          };
        case "primary":
          return {
            background: `linear-gradient(135deg, ${BLUE1} 0%, ${BLUE2} 100%)`,
            "&:hover": {
              background: `linear-gradient(135deg, #152850 0%, ${BLUE1} 100%)`
            }
          };
        case "warning":
          return {
            background: `linear-gradient(135deg, #ffc107 0%, #ff9800 100%)`,
            "&:hover": {
              background: `linear-gradient(135deg, #ff9800 0%, #f57c00 100%)`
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

const StyledTextField = styled(TextField)(({ theme }) => ({
  "& .MuiOutlinedInput-root": {
    borderRadius: theme.spacing(2),
    backgroundColor: "rgba(255, 255, 255, 0.9)",
    transition: "all 0.3s ease",
    "&:hover": {
      backgroundColor: "#ffffff",
      transform: "translateY(-1px)",
      boxShadow: "0 4px 12px rgba(0, 0, 0, 0.1)"
    },
    "&.Mui-focused": {
      backgroundColor: "#ffffff",
      transform: "translateY(-1px)",
      boxShadow: "0 4px 12px rgba(30, 60, 114, 0.2)"
    }
  },
  "& .MuiInputLabel-root": {
    fontWeight: 600,
    color: theme.palette.text.primary
  }
}));

const StyledDialog = styled(Dialog)(({ theme }) => ({
  "& .MuiDialog-paper": {
    borderRadius: theme.spacing(3),
    background: "rgba(255, 255, 255, 0.95)",
    backdropFilter: "blur(10px)",
    boxShadow: "0 20px 40px rgba(30, 60, 114, 0.3)"
  }
}));

const StagiairesActifs = () => {
  const [stagiaires, setStagiaires] = useState([]);
  const [noteDialog, setNoteDialog] = useState({ open: false, stagiaireId: null, note: "" });
  const [viewNotesDialog, setViewNotesDialog] = useState({ open: false, stagiaireId: null, notes: [] });
  const [stagiaireNotes, setStagiaireNotes] = useState({});
  const [reunionDialog, setReunionDialog] = useState({ 
    open: false, 
    stagiaireId: null, 
    date: "", 
    heure: "", 
    sujet: "", 
    lieu: "" 
  });
  const [stagiaireReunions, setStagiaireReunions] = useState({});
  const [viewReunionsDialog, setViewReunionsDialog] = useState({ open: false, stagiaireId: null, reunions: [] });

  const fetchStagiaires = () => {
    api.get("/stagiaires/actifs")
      .then(res => setStagiaires(res.data))
      .catch(err => console.error(err));
  };

  useEffect(() => {
    fetchStagiaires();
  }, []);

  const handleArchive = (id) => {
    const stagiaire = stagiaires.find(s => s.id === id);
    
    if (!stagiaire) return;

    const updatedStagiaire = {
      nom: stagiaire.nom,
      prenom: stagiaire.prenom,
      email: stagiaire.email,
      telephone: stagiaire.telephone,
      dateDebut: stagiaire.dateDebut,
      dateFin: stagiaire.dateFin,
      encadrantId: stagiaire.encadrant.id,
      archived: true
    };

    api.put(`/stagiaires/${id}`, updatedStagiaire)
      .then(() => {
        fetchStagiaires();
        alert("Stagiaire archivé avec succès!");
      })
      .catch(err => {
        console.error(err);
        alert("Erreur lors de l'archivage");
      });
  };

  const handleDelete = (id) => {
    if (window.confirm("Voulez-vous vraiment supprimer ce stagiaire ?")) {
      api.delete(`/stagiaires/${id}`)
        .then(() => fetchStagiaires())
        .catch(err => console.error(err));
    }
  };

  const handleAddNote = (stagiaireId) => {
    setNoteDialog({ open: true, stagiaireId, note: "" });
  };

  const handleSaveNote = () => {
    if (!noteDialog.note.trim()) {
      alert("Veuillez saisir une note");
      return;
    }

    const newNote = {
      id: Date.now(),
      content: noteDialog.note,
      createdAt: new Date().toLocaleString('fr-FR')
    };

    setStagiaireNotes(prev => ({
      ...prev,
      [noteDialog.stagiaireId]: [
        ...(prev[noteDialog.stagiaireId] || []),
        newNote
      ]
    }));

    alert(`Note ajoutée pour le stagiaire`);
    setNoteDialog({ open: false, stagiaireId: null, note: "" });
  };

  const handleCloseNoteDialog = () => {
    setNoteDialog({ open: false, stagiaireId: null, note: "" });
  };

  const handleViewNotes = (stagiaireId) => {
    const notes = stagiaireNotes[stagiaireId] || [];
    setViewNotesDialog({ open: true, stagiaireId, notes });
  };

  const handleCloseViewNotesDialog = () => {
    setViewNotesDialog({ open: false, stagiaireId: null, notes: [] });
  };

  const getStagiaireName = (stagiaireId) => {
    const stagiaire = stagiaires.find(s => s.id === stagiaireId);
    return stagiaire ? `${stagiaire.prenom} ${stagiaire.nom}` : 'Stagiaire';
  };

  const handlePlanifierReunion = (stagiaireId) => {
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    
    setReunionDialog({ 
      open: true, 
      stagiaireId, 
      date: tomorrow.toISOString().split('T')[0],
      heure: "14:00",
      sujet: "",
      lieu: "Bureau" 
    });
  };

  const handleSaveReunion = () => {
    if (!reunionDialog.date || !reunionDialog.heure || !reunionDialog.sujet.trim()) {
      alert("Veuillez remplir tous les champs obligatoires (date, heure, sujet)");
      return;
    }

    const newReunion = {
      id: Date.now(),
      date: reunionDialog.date,
      heure: reunionDialog.heure,
      sujet: reunionDialog.sujet,
      lieu: reunionDialog.lieu,
      createdAt: new Date().toLocaleString('fr-FR'),
      statut: 'Planifiée'
    };

    setStagiaireReunions(prev => ({
      ...prev,
      [reunionDialog.stagiaireId]: [
        ...(prev[reunionDialog.stagiaireId] || []),
        newReunion
      ]
    }));

    alert(`Réunion planifiée pour le ${reunionDialog.date} à ${reunionDialog.heure}`);
    setReunionDialog({ 
      open: false, 
      stagiaireId: null, 
      date: "", 
      heure: "", 
      sujet: "", 
      lieu: "" 
    });
  };

  const handleCloseReunionDialog = () => {
    setReunionDialog({ 
      open: false, 
      stagiaireId: null, 
      date: "", 
      heure: "", 
      sujet: "", 
      lieu: "" 
    });
  };

  const handleViewReunions = (stagiaireId) => {
    const reunions = stagiaireReunions[stagiaireId] || [];
    setViewReunionsDialog({ open: true, stagiaireId, reunions });
  };

  const handleCloseViewReunionsDialog = () => {
    setViewReunionsDialog({ open: false, stagiaireId: null, reunions: [] });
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
                  background: `linear-gradient(135deg, ${BLUE1} 0%, ${BLUE2} 100%)`,
                  mx: "auto",
                  mb: 3,
                  boxShadow: "0 8px 25px rgba(30, 60, 114, 0.4)"
                }}
              >
                <Person sx={{ fontSize: 40 }} />
              </Avatar>

              <Typography
                variant="h2"
                component="h1"
                gutterBottom
                sx={{
                  background: `linear-gradient(135deg, ${BLUE1} 0%, ${BLUE2} 100%)`,
                  WebkitBackgroundClip: "text",
                  backgroundClip: "text",
                  color: "transparent",
                  fontWeight: "bold",
                  mb: 2
                }}
              >
                Stagiaires Actifs
              </Typography>
              <Typography variant="h6" color="text.secondary">
                Gérez vos stagiaires en cours de formation
              </Typography>
            </Box>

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
                    <TableCell align="center">Actions</TableCell>
                  </TableRow>
                </StyledTableHead>
                <TableBody>
                  {stagiaires.map(s => (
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
                            borderColor: BLUE1,
                            color: BLUE1,
                            fontWeight: 600
                          }}
                        />
                      </TableCell>
                      <TableCell>
                        <Stack direction="column" spacing={1} alignItems="flex-start">
                          <Stack direction="row" spacing={1} flexWrap="wrap">
                            <StyledButton
                              variant="contained"
                              color="info"
                              onClick={() => handleAddNote(s.id)}
                              size="small"
                              startIcon={<NoteAdd />}
                            >
                              Ajouter note
                            </StyledButton>
                            <StyledButton
                              variant="outlined"
                              color="info"
                              onClick={() => handleViewNotes(s.id)}
                              size="small"
                              startIcon={<Visibility />}
                              disabled={!stagiaireNotes[s.id] || stagiaireNotes[s.id].length === 0}
                            >
                              Notes ({stagiaireNotes[s.id]?.length || 0})
                            </StyledButton>
                          </Stack>
                          <Stack direction="row" spacing={1} flexWrap="wrap">
                            <StyledButton
                              variant="contained"
                              color="primary"
                              onClick={() => handlePlanifierReunion(s.id)}
                              size="small"
                              startIcon={<CalendarToday />}
                            >
                              Planifier réunion
                            </StyledButton>
                            <StyledButton
                              variant="outlined"
                              color="primary"
                              onClick={() => handleViewReunions(s.id)}
                              size="small"
                              startIcon={<EventNote />}
                              disabled={!stagiaireReunions[s.id] || stagiaireReunions[s.id].length === 0}
                            >
                              Réunions ({stagiaireReunions[s.id]?.length || 0})
                            </StyledButton>
                          </Stack>
                          <Stack direction="row" spacing={1} flexWrap="wrap">
                            <StyledButton
                              variant="contained"
                              color="warning"
                              onClick={() => handleArchive(s.id)}
                              size="small"
                              startIcon={<Archive />}
                            >
                              Archiver
                            </StyledButton>
                            <StyledButton
                              variant="contained"
                              color="error"
                              onClick={() => handleDelete(s.id)}
                              size="small"
                              startIcon={<Delete />}
                            >
                              Supprimer
                            </StyledButton>
                          </Stack>
                        </Stack>
                      </TableCell>
                    </StyledTableRow>
                  ))}
                </TableBody>
              </Table>
            </StyledTableContainer>
          </Box>
        </Fade>

        {/* Note Dialog */}
        <StyledDialog open={noteDialog.open} onClose={handleCloseNoteDialog} maxWidth="sm" fullWidth>
          <Box sx={{ background: `linear-gradient(135deg, ${BLUE1} 0%, ${BLUE2} 100%)`, p: 3 }}>
            <DialogTitle sx={{ color: 'white', fontWeight: 'bold', p: 0 }}>
              <NoteAdd sx={{ mr: 2, verticalAlign: 'middle' }} />
              Ajouter une note
            </DialogTitle>
          </Box>
          <DialogContent sx={{ p: 4 }}>
            <StyledTextField
              autoFocus
              margin="dense"
              label="Note"
              multiline
              rows={4}
              fullWidth
              variant="outlined"
              value={noteDialog.note}
              onChange={(e) => setNoteDialog({ ...noteDialog, note: e.target.value })}
              sx={{ mt: 2 }}
              placeholder="Saisissez votre note ici..."
            />
          </DialogContent>
          <DialogActions sx={{ p: 3, gap: 2 }}>
            <Button onClick={handleCloseNoteDialog} variant="outlined">
              Annuler
            </Button>
            <StyledButton onClick={handleSaveNote} variant="contained" color="primary">
              Sauvegarder
            </StyledButton>
          </DialogActions>
        </StyledDialog>

        {/* View Notes Dialog */}
        <StyledDialog open={viewNotesDialog.open} onClose={handleCloseViewNotesDialog} maxWidth="md" fullWidth>
          <Box sx={{ background: `linear-gradient(135deg, ${BLUE1} 0%, ${BLUE2} 100%)`, p: 3 }}>
            <DialogTitle sx={{ color: 'white', fontWeight: 'bold', p: 0 }}>
              <Visibility sx={{ mr: 2, verticalAlign: 'middle' }} />
              Notes pour {getStagiaireName(viewNotesDialog.stagiaireId)}
            </DialogTitle>
          </Box>
          <DialogContent sx={{ p: 4 }}>
            {viewNotesDialog.notes.length === 0 ? (
              <Box textAlign="center" py={4}>
                <Typography variant="h6" color="text.secondary">
                  Aucune note disponible pour ce stagiaire
                </Typography>
              </Box>
            ) : (
              <Stack spacing={3}>
                {viewNotesDialog.notes.map((note) => (
                  <Paper 
                    key={note.id} 
                    elevation={2} 
                    sx={{ 
                      p: 3, 
                      borderRadius: 3,
                      background: "rgba(30, 60, 114, 0.05)",
                      border: "1px solid rgba(30, 60, 114, 0.1)"
                    }}
                  >
                    <Typography variant="body1" sx={{ mb: 2, lineHeight: 1.6 }}>
                      {note.content}
                    </Typography>
                    <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 500 }}>
                      📅 Ajoutée le: {note.createdAt}
                    </Typography>
                  </Paper>
                ))}
              </Stack>
            )}
          </DialogContent>
          <DialogActions sx={{ p: 3 }}>
            <StyledButton onClick={handleCloseViewNotesDialog} variant="contained" color="primary">
              Fermer
            </StyledButton>
          </DialogActions>
        </StyledDialog>

        {/* Planifier Reunion Dialog */}
        <StyledDialog open={reunionDialog.open} onClose={handleCloseReunionDialog} maxWidth="sm" fullWidth>
          <Box sx={{ background: `linear-gradient(135deg, ${BLUE1} 0%, ${BLUE2} 100%)`, p: 3 }}>
            <DialogTitle sx={{ color: 'white', fontWeight: 'bold', p: 0 }}>
              <CalendarToday sx={{ mr: 2, verticalAlign: 'middle' }} />
              Planifier une réunion avec {getStagiaireName(reunionDialog.stagiaireId)}
            </DialogTitle>
          </Box>
          <DialogContent sx={{ p: 4 }}>
            <Stack spacing={3} sx={{ mt: 1 }}>
              <StyledTextField
                label="Date de la réunion"
                type="date"
                fullWidth
                variant="outlined"
                value={reunionDialog.date}
                onChange={(e) => setReunionDialog({ ...reunionDialog, date: e.target.value })}
                InputLabelProps={{ shrink: true }}
                required
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <CalendarToday color="action" />
                    </InputAdornment>
                  )
                }}
              />
              <StyledTextField
                label="Heure"
                type="time"
                fullWidth
                variant="outlined"
                value={reunionDialog.heure}
                onChange={(e) => setReunionDialog({ ...reunionDialog, heure: e.target.value })}
                InputLabelProps={{ shrink: true }}
                required
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <AccessTime color="action" />
                    </InputAdornment>
                  )
                }}
              />
              <StyledTextField
                label="Sujet de la réunion"
                fullWidth
                variant="outlined"
                value={reunionDialog.sujet}
                onChange={(e) => setReunionDialog({ ...reunionDialog, sujet: e.target.value })}
                placeholder="Ex: Point d'avancement du projet, évaluation mensuelle..."
                required
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <EventNote color="action" />
                    </InputAdornment>
                  )
                }}
              />
              <StyledTextField
                label="Lieu"
                fullWidth
                variant="outlined"
                value={reunionDialog.lieu}
                onChange={(e) => setReunionDialog({ ...reunionDialog, lieu: e.target.value })}
                placeholder="Ex: Bureau, Salle de réunion A, Visioconférence..."
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Business color="action" />
                    </InputAdornment>
                  )
                }}
              />
            </Stack>
          </DialogContent>
          <DialogActions sx={{ p: 3, gap: 2 }}>
            <Button onClick={handleCloseReunionDialog} variant="outlined">
              Annuler
            </Button>
            <StyledButton onClick={handleSaveReunion} variant="contained" color="primary">
              Planifier
            </StyledButton>
          </DialogActions>
        </StyledDialog>

        {/* View Reunions Dialog */}
        <StyledDialog open={viewReunionsDialog.open} onClose={handleCloseViewReunionsDialog} maxWidth="md" fullWidth>
          <Box sx={{ background: `linear-gradient(135deg, ${BLUE1} 0%, ${BLUE2} 100%)`, p: 3 }}>
            <DialogTitle sx={{ color: 'white', fontWeight: 'bold', p: 0 }}>
              <EventNote sx={{ mr: 2, verticalAlign: 'middle' }} />
              Réunions planifiées pour {getStagiaireName(viewReunionsDialog.stagiaireId)}
            </DialogTitle>
          </Box>
          <DialogContent sx={{ p: 4 }}>
            {viewReunionsDialog.reunions.length === 0 ? (
              <Box textAlign="center" py={4}>
                <Typography variant="h6" color="text.secondary">
                  Aucune réunion planifiée pour ce stagiaire
                </Typography>
              </Box>
            ) : (
              <Stack spacing={3}>
                {viewReunionsDialog.reunions.map((reunion) => (
                  <Paper 
                    key={reunion.id} 
                    elevation={2} 
                    sx={{ 
                      p: 3, 
                      borderRadius: 3,
                      background: `linear-gradient(135deg, rgba(30, 60, 114, 0.05) 0%, rgba(42, 82, 152, 0.05) 100%)`,
                      border: `1px solid rgba(30, 60, 114, 0.2)`
                    }}
                  >
                    <Typography variant="h6" sx={{ mb: 2, color: BLUE1, fontWeight: 'bold' }}>
                      📅 {reunion.sujet}
                    </Typography>
                    <Grid container spacing={2}>
                      <Grid item xs={12} sm={6}>
                        <Typography variant="body1" sx={{ mb: 1 }}>
                          <strong>📅 Date:</strong> {new Date(reunion.date).toLocaleDateString('fr-FR')}
                        </Typography>
                      </Grid>
                      <Grid item xs={12} sm={6}>
                        <Typography variant="body1" sx={{ mb: 1 }}>
                          <strong>🕐 Heure:</strong> {reunion.heure}
                        </Typography>
                      </Grid>
                      <Grid item xs={12} sm={6}>
                        <Typography variant="body1" sx={{ mb: 1 }}>
                          <strong>📍 Lieu:</strong> {reunion.lieu || 'Non spécifié'}
                        </Typography>
                      </Grid>
                      <Grid item xs={12} sm={6}>
                        <Chip
                          label={reunion.statut}
                          color="success"
                          variant="outlined"
                          size="small"
                        />
                      </Grid>
                    </Grid>
                    <Typography variant="caption" color="text.secondary" sx={{ mt: 2, display: 'block', fontWeight: 500 }}>
                      Planifiée le: {reunion.createdAt}
                    </Typography>
                  </Paper>
                ))}
              </Stack>
            )}
          </DialogContent>
          <DialogActions sx={{ p: 3 }}>
            <StyledButton onClick={handleCloseViewReunionsDialog} variant="contained" color="primary">
              Fermer
            </StyledButton>
          </DialogActions>
        </StyledDialog>
      </Container>
    </BackgroundContainer>
  );
};

export default StagiairesActifs;