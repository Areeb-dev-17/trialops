import { useState } from "react";

import {
  Box,
  Stack,
  Typography,
  Button,
  IconButton,
  Chip,
  Tooltip,
} from "@mui/material";

import Close from "@mui/icons-material/Close";
import InsightsOutlined from "@mui/icons-material/InsightsOutlined";
import SearchOutlined from "@mui/icons-material/SearchOutlined";
import AssignmentTurnedInOutlined from "@mui/icons-material/AssignmentTurnedInOutlined";
import ArrowForwardOutlined from "@mui/icons-material/ArrowForwardOutlined";
import HelpOutlineOutlined from "@mui/icons-material/HelpOutlineOutlined";

import { useNavigate } from "react-router-dom";

import HowItWorksDialog from "../../components/HowItWorksDialog";

const features = [
  {
    title: "Monitor",
    description:
      "Track recruitment progress and identify at-risk research sites.",
    icon: InsightsOutlined,
  },
  {
    title: "Investigate",
    description:
      "Explore recruitment funnels and understand site-level bottlenecks.",
    icon: SearchOutlined,
  },
  {
    title: "Take action",
    description:
      "Assign corrective actions and track operational improvements.",
    icon: AssignmentTurnedInOutlined,
  },
];

export default function WelcomeBanner() {
  const navigate = useNavigate();

  const [visible, setVisible] = useState(true);
  const [guideOpen, setGuideOpen] = useState(false);

  if (!visible) return null;

  return (
    <>
      <Box
        component="section"
        aria-labelledby="welcome-title"
        sx={{
          position: "relative",
          overflow: "hidden",
          borderRadius: 1,
          p: { xs: 2.5, sm: 3, lg: 4 },
          color: "#ffffff",
          background:
            "linear-gradient(120deg, #0f172a 0%, #172b3b 60%, #134e4a 100%)",
          boxShadow: "0 8px 24px rgba(15, 23, 42, 0.12)",
        }}
      >
        {/* Decorative background */}
        <Box
          aria-hidden="true"
          sx={{
            position: "absolute",
            width: 320,
            height: 320,
            borderRadius: "50%",
            border: "1px solid rgba(94, 234, 212, 0.12)",
            right: -100,
            top: -160,
            pointerEvents: "none",
          }}
        />

        <Box
          aria-hidden="true"
          sx={{
            position: "absolute",
            width: 420,
            height: 420,
            borderRadius: "50%",
            border: "1px solid rgba(94, 234, 212, 0.08)",
            right: -150,
            top: -210,
            pointerEvents: "none",
          }}
        />

        <Tooltip title="Dismiss welcome section">
          <IconButton
            aria-label="Dismiss welcome section"
            onClick={() => setVisible(false)}
            sx={{
              position: "absolute",
              top: 12,
              right: 12,
              color: "#cbd5e1",
              "&:hover": {
                bgcolor: "rgba(255,255,255,0.1)",
              },
            }}
          >
            <Close fontSize="small" />
          </IconButton>
        </Tooltip>

        <Stack
          spacing={2.5}
          sx={{ position: "relative" }}
        >
          {/* Introduction */}
          <Box pr={4}>
            <Chip
              label="CLINICAL TRIAL OPERATIONS"
              size="small"
              sx={{
                bgcolor: "rgba(94,234,212,0.10)",
                color: "#5eead4",
                border: "1px solid rgba(94,234,212,0.2)",
                fontWeight: 700,
                fontSize: "0.65rem",
                letterSpacing: 1,
                mb: 2,
              }}
            />

            <Typography
              id="welcome-title"
              component="h2"
              sx={{
                fontSize: {
                  xs: "1.65rem",
                  sm: "2rem",
                  lg: "2.25rem",
                },
                fontWeight: 750,
                letterSpacing: "-0.8px",
                lineHeight: 1.2,
                mb: 1,
              }}
            >
              Welcome to TrialOps
            </Typography>

            <Typography
              sx={{
                color: "#cbd5e1",
                fontSize: {
                  xs: "0.875rem",
                  sm: "0.95rem",
                },
                maxWidth: 760,
                lineHeight: 1.8,
              }}
            >
              A centralized workspace for clinical trial
              operations managers to monitor patient
              recruitment, investigate research site
              performance and manage corrective actions.
            </Typography>
          </Box>

          {/* Workflow cards */}
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: {
                xs: "1fr",
                sm: "repeat(3, minmax(0, 1fr))",
              },
              gap: 1.5,
            }}
          >
            {features.map((feature, index) => {
              const Icon = feature.icon;

              return (
                <Box
                  key={feature.title}
                  sx={{
                    p: 2,
                    borderRadius: 3,
                    bgcolor: "rgba(255,255,255,0.05)",
                    border:
                      "1px solid rgba(255,255,255,0.10)",
                    transition:
                      "transform 200ms ease, background-color 200ms ease, border-color 200ms ease",

                    "&:hover": {
                      transform: "translateY(-3px)",
                      bgcolor: "rgba(255,255,255,0.09)",
                      borderColor:
                        "rgba(94,234,212,0.35)",
                    },

                    "@media (prefers-reduced-motion: reduce)": {
                      transition: "none",
                      "&:hover": {
                        transform: "none",
                      },
                    },
                  }}
                >
                  <Stack spacing={1.25}>
                    <Stack
                      direction="row"
                      alignItems="center"
                      justifyContent="space-between"
                    >
                      <Box
                        sx={{
                          width: 40,
                          height: 40,
                          display: "grid",
                          placeItems: "center",
                          borderRadius: 2,
                          bgcolor:
                            "rgba(94,234,212,0.10)",
                          color: "#5eead4",
                        }}
                      >
                        <Icon fontSize="small" />
                      </Box>

                      <Typography
                        variant="caption"
                        sx={{
                          color: "#94a3b8",
                          fontWeight: 600,
                        }}
                      >
                        0{index + 1}
                      </Typography>
                    </Stack>

                    <Typography
                      variant="subtitle1"
                      fontWeight={700}
                    >
                      {feature.title}
                    </Typography>

                    <Typography
                      variant="body2"
                      sx={{
                        color: "#cbd5e1",
                        lineHeight: 1.65,
                      }}
                    >
                      {feature.description}
                    </Typography>
                  </Stack>
                </Box>
              );
            })}
          </Box>

          {/* Navigation buttons */}
          <Stack
            direction={{ xs: "column", sm: "row" }}
            spacing={1.5}
          >
            <Button
              variant="contained"
              endIcon={<ArrowForwardOutlined />}
              onClick={() => navigate("/sites")}
              sx={{
                bgcolor: "#0d9488",
                color: "#ffffff",
                px: 2.5,
                py: 1.25,
                fontWeight: 600,
                borderRadius: 2,
                textTransform: "none",
                boxShadow: "none",
                "&:hover": {
                  bgcolor: "#0f766e",
                  boxShadow: "none",
                },
              }}
            >
              Explore research sites
            </Button>

            <Button
              variant="outlined"
              startIcon={<HelpOutlineOutlined />}
              onClick={() => setGuideOpen(true)}
              sx={{
                color: "#e2e8f0",
                borderColor: "rgba(255,255,255,0.25)",
                px: 2.5,
                py: 1.25,
                borderRadius: 2,
                textTransform: "none",
                "&:hover": {
                  borderColor: "#5eead4",
                  bgcolor: "rgba(255,255,255,0.05)",
                },
              }}
            >
              How it works
            </Button>
          </Stack>

          {/* Demo information */}
          <Stack
            direction="row"
            alignItems="center"
            spacing={1}
          >
            <Box
              sx={{
                width: 7,
                height: 7,
                borderRadius: "50%",
                bgcolor: "#5eead4",
                flexShrink: 0,
              }}
            />

            <Typography
              variant="caption"
              sx={{ color: "#cbd5e1" }}
            >
              Demo environment · Synthetic clinical trial data
            </Typography>
          </Stack>
        </Stack>
      </Box>

      <HowItWorksDialog
        open={guideOpen}
        onClose={() => setGuideOpen(false)}
      />
    </>
  );
}