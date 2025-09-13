import { Link, useNavigate, useLocation } from "react-router-dom";
import {
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  Toolbar,
  Box,
  Button,
  Divider,
  useTheme,
  useMediaQuery,
  Typography
} from "@mui/material";
import LogoutIcon from "@mui/icons-material/Logout";
import DashboardIcon from "@mui/icons-material/Dashboard";
import GroupIcon from "@mui/icons-material/Group";
import ArchiveIcon from "@mui/icons-material/Archive";
import PersonAddIcon from "@mui/icons-material/PersonAdd";

const drawerWidth = 240;

const Sidebar = ({ mobileOpen, handleDrawerToggle }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login", { replace: true });
  };

  const menuItems = [
    { text: "Dashboard", icon: <DashboardIcon />, path: "/" },
    { text: "Stagiaires Actifs", icon: <GroupIcon />, path: "/actifs" },
    { text: "Stagiaires Archives", icon: <ArchiveIcon />, path: "/archives" },
    { text: "Ajouter Stagiaire", icon: <PersonAddIcon />, path: "/add" },
  ];

  const drawerContent = (
    <>
      <Toolbar sx={{ background: "linear-gradient(135deg, #1565c0, #1e88e5)" }}>
        <Typography variant="h6" sx={{ color: "white", fontWeight: "bold" }}>
          🎓 Gestion
        </Typography>
      </Toolbar>

      <Box
        sx={{
          overflow: "auto",
          display: "flex",
          flexDirection: "column",
          height: "100%",
          bgcolor: "linear-gradient(135deg, #1565c0, #1e88e5)",
        }}
      >
        <List>
          {menuItems.map((item) => (
            <ListItem key={item.text} disablePadding>
              <ListItemButton
                component={Link}
                to={item.path}
                onClick={isMobile ? handleDrawerToggle : undefined}
                sx={{
                  color: "white",
                  py: 1.5,
                  px: 2,
                  "&:hover": {
                    backgroundColor: "rgba(255,255,255,0.15)",
                  },
                  ...(location.pathname === item.path && {
                    backgroundColor: "rgba(255,255,255,0.25)",
                    borderLeft: "4px solid #fff",
                  }),
                }}
              >
                {item.icon}
                <ListItemText
                  primary={item.text}
                  sx={{ ml: 2, fontWeight: "500" }}
                />
              </ListItemButton>
            </ListItem>
          ))}
        </List>

        <Box sx={{ mt: "auto", p: 2 }}>
          <Divider sx={{ borderColor: "rgba(255,255,255,0.2)", mb: 2 }} />
          <Button
            fullWidth
            variant="contained"
            startIcon={<LogoutIcon />}
            onClick={handleLogout}
            sx={{
              borderRadius: 3,
              fontWeight: "bold",
              backgroundColor: "#e53935",
              "&:hover": { backgroundColor: "#b71c1c" },
            }}
          >
            Se déconnecter
          </Button>
        </Box>
      </Box>
    </>
  );

  return (
    <Box component="nav" sx={{ width: { md: drawerWidth }, flexShrink: { md: 0 } }}>
      {/* Mobile drawer */}
      <Drawer
        variant="temporary"
        open={mobileOpen}
        onClose={handleDrawerToggle}
        ModalProps={{ keepMounted: true }}
        sx={{
          display: { xs: "block", md: "none" },
          "& .MuiDrawer-paper": {
            boxSizing: "border-box",
            width: drawerWidth,
            background: "linear-gradient(135deg, #1565c0, #1e88e5)",
          },
        }}
      >
        {drawerContent}
      </Drawer>

      {/* Desktop drawer */}
      <Drawer
        variant="permanent"
        sx={{
          display: { xs: "none", md: "block" },
          "& .MuiDrawer-paper": {
            boxSizing: "border-box",
            width: drawerWidth,
            background: "linear-gradient(135deg, #1565c0, #1e88e5)",
            color: "white",
          },
        }}
        open
      >
        {drawerContent}
      </Drawer>
    </Box>
  );
};

export default Sidebar;
