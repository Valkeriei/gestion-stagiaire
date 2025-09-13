import { useState, useEffect } from "react";
import {
  Box,
  Paper,
  Typography,
  TextField,
  Button,
  MenuItem,
  Container,
  Card,
  CardContent,
  CardHeader,
  CircularProgress,
  Avatar,
  InputAdornment,
  Alert,
  Fade,
  Grow,
  Stack
} from "@mui/material";
import {
  Person,
  Email,
  Phone,
  SupervisorAccount,
  Add,
  CheckCircle,
  CalendarToday
} from "@mui/icons-material";
import { styled } from "@mui/material/styles";
import api from "../services/api";
import { useNavigate } from "react-router-dom";

// --- Blue palette
const BLUE1 = "#1e3c72";
const BLUE2 = "#2a5298";

// --- Blue gradient card header
const GradientCard = styled(Card)(({ theme }) => ({
  background: `linear-gradient(135deg, ${BLUE1} 0%, ${BLUE2} 100%)`,
  color: "white",
  borderRadius: theme.spacing(3),
  boxShadow: "0 20px 40px rgba(30, 60, 114, 0.3)"
}));

// --- Pretty textfields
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

// --- Blue gradient button
const GradientButton = styled(Button)(({ theme }) => ({
  background: `linear-gradient(135deg, ${BLUE1} 0%, ${BLUE2} 100%)`,
  borderRadius: theme.spacing(2),
  padding: theme.spacing(1.5, 4),
  textTransform: "none",
  fontSize: "1.1rem",
  fontWeight: 600,
  boxShadow: "0 8px 25px rgba(30, 60, 114, 0.4)",
  transition: "all 0.3s ease",
  "&:hover": {
    background: `linear-gradient(135deg, #152850 0%, ${BLUE1} 100%)`,
    transform: "translateY(-2px)",
    boxShadow: "0 12px 35px rgba(30, 60, 114, 0.5)"
  }
}));

const BackgroundContainer = styled(Box)({
  minHeight: "100vh",
  background: "linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)",
  padding: "40px 0"
});

function AddStagiaire() {
  const navigate = useNavigate();

  const [stagiaire, setStagiaire] = useState({
    nom: "",
    prenom: "",
    email: "",
    telephone: "",
    encadrantId: "",
    dateDebut: "",
    dateFin: ""
  });

  const [encadrants, setEncadrants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    let mounted = true;
    api
      .get("/encadrants")
      .then((res) => {
        if (!mounted) return;
        setEncadrants(Array.isArray(res.data) ? res.data : []);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Failed to load encadrants:", err);
        if (!mounted) return;
        setEncadrants([]);
        setLoading(false);
      });
    return () => {
      mounted = false;
    };
  }, []);

  const handleChange = (e) => {
    setStagiaire((s) => ({ ...s, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validation des dates
    if (stagiaire.dateDebut && stagiaire.dateFin) {
      const debut = new Date(stagiaire.dateDebut);
      const fin = new Date(stagiaire.dateFin);
      
      if (fin <= debut) {
        alert("La date de fin doit être postérieure à la date de début.");
        return;
      }
    }
    
    setSubmitting(true);
    try {
      await api.post("/stagiaires", stagiaire);
      setSubmitting(false);
      setSuccess(true);
      setTimeout(() => navigate("/actifs"), 2000);
    } catch (err) {
      console.error(err);
      setSubmitting(false);
      alert("Erreur lors de l'ajout du stagiaire.");
    }
  };

  if (loading) {
    return (
      <BackgroundContainer>
        <Container maxWidth="sm">
          <Fade in>
            <Paper
              elevation={10}
              sx={{
                p: 6,
                borderRadius: 4,
                textAlign: "center",
                background: "rgba(255, 255, 255, 0.95)",
                backdropFilter: "blur(10px)"
              }}
            >
              <CircularProgress size={60} sx={{ color: BLUE1, mb: 3 }} />
              <Typography variant="h6" color="text.secondary">
                Chargement des données...
              </Typography>
            </Paper>
          </Fade>
        </Container>
      </BackgroundContainer>
    );
  }

  if (success) {
    return (
      <BackgroundContainer
        sx={{
          background: "linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)"
        }}
      >
        <Container maxWidth="sm">
          <Grow in>
            <Paper
              elevation={10}
              sx={{
                p: 6,
                borderRadius: 4,
                textAlign: "center",
                background: "rgba(255, 255, 255, 0.95)",
                backdropFilter: "blur(10px)"
              }}
            >
              <Avatar
                sx={{
                  width: 80,
                  height: 80,
                  bgcolor: "success.main",
                  mx: "auto",
                  mb: 3
                }}
              >
                <CheckCircle sx={{ fontSize: 50 }} />
              </Avatar>
              <Typography variant="h4" gutterBottom fontWeight="bold">
                Succès!
              </Typography>
              <Typography variant="body1" color="text.secondary">
                Le stagiaire a été ajouté avec succès
              </Typography>
            </Paper>
          </Grow>
        </Container>
      </BackgroundContainer>
    );
  }

  return (
    <BackgroundContainer>
      <Container maxWidth="sm">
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
                <Add sx={{ fontSize: 40 }} />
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
                Nouveau Stagiaire
              </Typography>
            </Box>

            {/* Card */}
            <Paper
              elevation={12}
              sx={{
                borderRadius: 4,
                overflow: "hidden",
                background: "rgba(255, 255, 255, 0.95)",
                backdropFilter: "blur(10px)"
              }}
            >
              <GradientCard sx={{ borderRadius: 0, mb: 0 }}>
                <CardHeader
                  title="Informations personnelles"
                  subheader="Remplissez tous les champs requis"
                  sx={{
                    "& .MuiCardHeader-title": { fontSize: "1.5rem", fontWeight: "bold" },
                    "& .MuiCardHeader-subheader": { color: "rgba(255, 255, 255, 0.8)" }
                  }}
                />
              </GradientCard>

              <CardContent sx={{ p: 5 }}>
                {/* STRICTLY VERTICAL LAYOUT */}
                <Box component="form" onSubmit={handleSubmit}>
                  <Stack spacing={3}>
                    <StyledTextField
                      fullWidth
                      label="Nom"
                      name="nom"
                      value={stagiaire.nom}
                      onChange={handleChange}
                      required
                      InputProps={{
                        startAdornment: (
                          <InputAdornment position="start">
                            <Person color="action" />
                          </InputAdornment>
                        )
                      }}
                    />

                    <StyledTextField
                      fullWidth
                      label="Prénom"
                      name="prenom"
                      value={stagiaire.prenom}
                      onChange={handleChange}
                      required
                      InputProps={{
                        startAdornment: (
                          <InputAdornment position="start">
                            <Person color="action" />
                          </InputAdornment>
                        )
                      }}
                    />

                    <StyledTextField
                      fullWidth
                      label="Adresse email"
                      name="email"
                      type="email"
                      value={stagiaire.email}
                      onChange={handleChange}
                      required
                      InputProps={{
                        startAdornment: (
                          <InputAdornment position="start">
                            <Email color="action" />
                          </InputAdornment>
                        )
                      }}
                    />

                    <StyledTextField
                      fullWidth
                      label="Numéro de téléphone"
                      name="telephone"
                      value={stagiaire.telephone}
                      onChange={handleChange}
                      required
                      InputProps={{
                        startAdornment: (
                          <InputAdornment position="start">
                            <Phone color="action" />
                          </InputAdornment>
                        )
                      }}
                    />

                    <StyledTextField
                      fullWidth
                      select
                      label="Encadrant"
                      name="encadrantId"
                      value={stagiaire.encadrantId}
                      onChange={handleChange}
                      SelectProps={{ displayEmpty: true }}
                      InputProps={{
                        startAdornment: (
                          <InputAdornment position="start">
                            <SupervisorAccount color="action" />
                          </InputAdornment>
                        )
                      }}
                    >
                      <MenuItem value="">
                        <em>Sélectionner un encadrant</em>
                      </MenuItem>
                      {encadrants.map((enc) => (
                        <MenuItem key={enc.id} value={enc.id}>
                          {enc.nom} {enc.prenom}
                        </MenuItem>
                      ))}
                    </StyledTextField>

                    <StyledTextField
                      fullWidth
                      label="Date de début"
                      name="dateDebut"
                      type="date"
                      value={stagiaire.dateDebut}
                      onChange={handleChange}
                      required
                      InputLabelProps={{
                        shrink: true,
                      }}
                      InputProps={{
                        startAdornment: (
                          <InputAdornment position="start">
                            <CalendarToday color="action" />
                          </InputAdornment>
                        )
                      }}
                    />

                    <StyledTextField
                      fullWidth
                      label="Date de fin"
                      name="dateFin"
                      type="date"
                      value={stagiaire.dateFin}
                      onChange={handleChange}
                      required
                      InputLabelProps={{
                        shrink: true,
                      }}
                      inputProps={{
                        min: stagiaire.dateDebut || undefined
                      }}
                      InputProps={{
                        startAdornment: (
                          <InputAdornment position="start">
                            <CalendarToday color="action" />
                          </InputAdornment>
                        )
                      }}
                    />

                    <GradientButton
                      type="submit"
                      fullWidth
                      size="large"
                      disabled={submitting}
                      startIcon={
                        submitting ? (
                          <CircularProgress size={20} color="inherit" />
                        ) : (
                          <Add />
                        )
                      }
                    >
                      {submitting ? "Ajout en cours..." : "Ajouter le stagiaire"}
                    </GradientButton>

                    <Alert
                      severity="info"
                      sx={{
                        borderRadius: 2,
                        backgroundColor: "rgba(30, 60, 114, 0.1)",
                        "& .MuiAlert-icon": { color: BLUE1 }
                      }}
                    >
                      Les champs marqués d'un astérisque (*) sont obligatoires
                    </Alert>
                  </Stack>
                </Box>
              </CardContent>
            </Paper>

            <Box textAlign="center" mt={4}>
              <Typography variant="body2" color="text.secondary">
                Une fois ajouté, le stagiaire recevra un email de bienvenue avec ses informations de connexion
              </Typography>
            </Box>
          </Box>
        </Fade>
      </Container>
    </BackgroundContainer>
  );
}

export default AddStagiaire;