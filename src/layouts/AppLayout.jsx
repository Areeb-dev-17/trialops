import { useState } from "react";
import {
  Box,
  Drawer,
  Stack,
  Typography,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  IconButton,
  Avatar,
  Button,
  Tooltip,
} from "@mui/material";
import DashboardOutlined from "@mui/icons-material/DashboardOutlined";
import LocalHospitalOutlined from "@mui/icons-material/LocalHospitalOutlined";
import AssignmentOutlined from "@mui/icons-material/AssignmentOutlined";
import MonitorHeartOutlined from "@mui/icons-material/MonitorHeartOutlined";
import MenuIcon from "@mui/icons-material/Menu";
import ChevronLeft from "@mui/icons-material/ChevronLeft";
import ChevronRight from "@mui/icons-material/ChevronRight";
import { NavLink, Outlet, useLocation } from "react-router-dom";
import HelpOutlineOutlined from "@mui/icons-material/HelpOutlineOutlined";
import HowItWorksDialog from "../components/HowItWorksDialog";
const nav = [
  ["/", "Overview", DashboardOutlined],
  ["/sites", "Research sites", LocalHospitalOutlined],
  ["/actions", "Corrective actions", AssignmentOutlined],
];

export default function AppLayout() {
  const [open, setOpen] = useState(false);
  const [compact, setCompact] = useState(false);
  const loc = useLocation();
  const [guideOpen, setGuideOpen] = useState(false);


  const sidebar = (small = false) => (
    <Stack
      height="100%"
      p={2}
      sx={{
        background: "linear-gradient(165deg,#0f172a,#16384a)",
        color: "white",
      }}
    >
      <Stack direction="row" alignItems="center" spacing={1.5} mb={5}>
        <MonitorHeartOutlined sx={{ color: "#62dfca", fontSize: 32 }} />
        {!small && <Typography variant="h6">TrialOps</Typography>}
      </Stack>
      {!small && (
        <Typography variant="overline" color="#b5c6d6" px={1}>
          Workspace
        </Typography>
      )}
      <List component="nav" aria-label="Main navigation">
        {nav.map(([to, label, Icon]) => (
          <Tooltip key={to} title={small ? label : ""} placement="right">
            <ListItemButton
              aria-label={label}
              component={NavLink}
              to={to}
              end
              selected={loc.pathname === to}
              onClick={() => setOpen(false)}
              sx={{
                borderRadius: 2,
                mb: 1,
                "&.Mui-selected": { bgcolor: "#285467" },
                "&:hover": { bgcolor: "#28465a" },
              }}
            >
              <ListItemIcon sx={{ color: "#b5d9db", minWidth: 38 }}>
                <Icon />
              </ListItemIcon>
              {!small && <ListItemText primary={label} />}
            </ListItemButton>
          </Tooltip>
        ))}
      </List>
      <Box flex={1} />
      <Tooltip title={small ? "Expand sidebar" : ""} placement="right" arrow>
        <Button
          aria-label={small ? "Expand sidebar" : "Collapse sidebar"}
          aria-expanded={!small}
          onClick={() => setCompact((v) => !v)}
          sx={{
            color: "white",
            display: { xs: "none", md: "flex" },
            alignSelf: "center",
            width: small ? 40 : "90%",
            minWidth: 0,
            gap: 1,
            py: 1,
            mb: 2,
            borderRadius: 2,
            textTransform: "none",
            bgcolor: "rgba(255, 255, 255, 0.05)",
            transition: "background-color 200ms ease",
            "&:hover": {
              bgcolor: "rgba(255, 255, 255, 0.12)",
            },
          }}
        >
          {small ? <ChevronRight /> : <ChevronLeft />}

          {!small && <Typography variant="body2">Collapse sidebar</Typography>}
        </Button>
      </Tooltip>
      <Tooltip title={small ? "How it works" : ""} placement="right" arrow>
        <Button
          onClick={() => setGuideOpen(true)}
          aria-label="How TrialOps works"
          fullWidth
          sx={{
            minWidth: 0,
            minHeight: 44,
            justifyContent: small ? "center" : "flex-start",
            gap: 1.5,
            px: small ? 0 : 1.5,
            py: 1.25,
            color: "#cbd5e1",
            borderRadius: 2,
            textTransform: "none",
            transition: "background-color 200ms ease",

            "&:hover": {
              bgcolor: "rgba(255,255,255,0.08)",
              color: "#ffffff",
            },
          }}
        >
          <HelpOutlineOutlined
            sx={{
              fontSize: 21,
              flexShrink: 0,
            }}
          />

          {!small && (
            <Typography variant="body2" fontWeight={500} noWrap>
              How it works
            </Typography>
          )}
        </Button>
      </Tooltip>
      <Stack direction="row" spacing={1} alignItems="center" mt={2}>
        <Avatar sx={{ bgcolor: "#087d70" }}>AM</Avatar>
        {!small && (
          <Box>
            <Typography variant="body2">Alex Morgan</Typography>
            <Typography variant="caption" color="#b5c6d6">
              Operations manager
            </Typography>
          </Box>
        )}
      </Stack>
    </Stack>
  );
  return (
    <>
    <Box sx={{ display: "flex", minHeight: "100vh" }}>
      <Button
        component="a"
        href="#main"
        sx={{
          position: "absolute",
          left: 8,
          top: -100,
          zIndex: 2000,
          "&:focus": { top: 8, bgcolor: "white" },
        }}
      >
        Skip to main content
      </Button>
      <Box
        sx={{
          width: compact ? 80 : 240,
          transition: "width 250ms",
          overflow: "hidden",
          flexShrink: 0,
          display: { xs: "none", md: "block" },
          position: "sticky",
          top: 0,
          height: "100vh",
        }}
      >
        {sidebar(compact)}
      </Box>
      <Drawer
        open={open}
        onClose={() => setOpen(false)}
        sx={{ "& .MuiDrawer-paper": { width: 240 } }}
      >
        {sidebar(false)}
      </Drawer>
      <Box flex={1} minWidth={0}>
        <Stack
          direction="row"
          alignItems="center"
          justifyContent="space-between"
          px={{ xs: 2, md: 4 }}
          py={1.5}
          bgcolor="white"
          borderBottom="1px solid #e1e7ed"
        >
          <Stack direction="row" alignItems="center" spacing={1}>
            <IconButton
              aria-label="Open navigation"
              onClick={() => setOpen(true)}
              sx={{ display: { md: "none" } }}
            >
              <MenuIcon />
            </IconButton>
            <Typography variant="body2" color="text.secondary">
              Clinical operations /{" "}
              {nav.find((n) => n[0] === loc.pathname)?.[1] || "Page"}
            </Typography>
          </Stack>
          <Typography variant="body2" fontWeight={600}>
            Diabetes trial · 001
          </Typography>
        </Stack>
        <Box
          component="main"
          id="main"
          tabIndex={-1}
          p={{ xs: 2, md: 4 }}
          maxWidth={1600}
          mx="auto"
        >
          <Outlet />
        </Box>
      </Box>
    </Box>
      <HowItWorksDialog
      open={guideOpen}
      onClose={() => setGuideOpen(false)}
    />
    </>
  );


}
