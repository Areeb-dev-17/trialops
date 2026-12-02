import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Box,
    Stack,
    Typography,
    Button,
    IconButton,
    Divider,
  } from "@mui/material";
  
  import Close from "@mui/icons-material/Close";
  import DashboardOutlined from "@mui/icons-material/DashboardOutlined";
  import SearchOutlined from "@mui/icons-material/SearchOutlined";
  import AssignmentOutlined from "@mui/icons-material/AssignmentOutlined";
  import TaskAltOutlined from "@mui/icons-material/TaskAltOutlined";
  import TrendingUpOutlined from "@mui/icons-material/TrendingUpOutlined";
  import ArrowForward from "@mui/icons-material/ArrowForward";
  
  import { useNavigate } from "react-router-dom";
  
  const steps = [
    {
      title: "Monitor recruitment",
      description:
        "Review trial KPIs and identify at-risk research sites.",
      icon: DashboardOutlined,
      path: "/",
      label: "Open Dashboard",
    },
    {
      title: "Investigate research sites",
      description:
        "Explore recruitment funnels and identify potential bottlenecks.",
      icon: SearchOutlined,
      path: "/sites?site=SITE-001",
      label: "Open Research Sites",
    },
    {
      title: "Assign corrective actions",
      description:
        "Assign operational follow-ups to site coordinators.",
      icon: AssignmentOutlined,
      path: "/sites?site=SITE-001",
      label: "Investigate a site",
    },
    {
      title: "Track and resolve actions",
      description:
        "Manage action status across all research sites.",
      icon: TaskAltOutlined,
      path: "/actions",
      label: "Open Corrective Actions",
    },
  ];
  
  export default function HowItWorksDialog({
    open,
    onClose,
  }) {
    const navigate = useNavigate();
  
    const handleNavigate = (path) => {
      onClose();
      navigate(path);
    };
  
    return (
      <Dialog
        open={open}
        onClose={onClose}
        fullWidth
        maxWidth="md"
        aria-labelledby="workflow-dialog-title"
        slotProps={{
          paper: {
            sx: {
              width: 780,
              borderRadius: "16px",
              maxHeight: "90dvh",
              m: { xs: 2, sm: 3 },
              boxShadow:
                "0 20px 60px rgba(15, 23, 42, 0.20)",
            },
          },
        }}
      >
        {/* Header */}
  
        <DialogTitle
          component="div"
          sx={{ px: 3, py: 2.5 }}
        >
          <Stack
            direction="row"
            alignItems="flex-start"
            justifyContent="space-between"
          >
            <Box>
              <Typography
                variant="caption"
                color="primary.main"
                sx={{
                  fontWeight: 700,
                  letterSpacing: 1.2,
                }}
              >
                APPLICATION GUIDE
              </Typography>
  
              <Typography
                id="workflow-dialog-title"
                variant="h5"
                component="h2"
                fontWeight={700}
                mt={0.5}
              >
                How TrialOps works
              </Typography>
  
              <Typography
                variant="body2"
                color="text.secondary"
                mt={0.5}
              >
                From recruitment monitoring to operational
                improvements.
              </Typography>
            </Box>
  
            <IconButton
              onClick={onClose}
              aria-label="Close application guide"
              size="small"
              sx={{
                borderRadius: "8px",
                bgcolor: "action.hover",
              }}
            >
              <Close fontSize="small" />
            </IconButton>
          </Stack>
        </DialogTitle>
  
        <Divider />
  
        {/* Main content */}
  
        <DialogContent
          sx={{
            px: { xs: 2, sm: 3 },
            py: 2.5,
          }}
        >
          <Stack spacing={2}>
            {/* Product introduction */}
  
            <Box
              sx={{
                bgcolor: "action.hover",
                borderRadius: "10px",
                p: 2,
              }}
            >
              <Typography
                variant="subtitle2"
                fontWeight={700}
                mb={0.5}
              >
                Designed for clinical trial operations
                managers
              </Typography>
  
              <Typography
                variant="body2"
                color="text.secondary"
                lineHeight={1.6}
              >
                Monitor recruitment, investigate
                underperforming sites and coordinate
                corrective actions in one workspace.
              </Typography>
            </Box>
  
            {/* Workflow cards */}
  
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: {
                  xs: "1fr",
                  sm: "repeat(2, minmax(0, 1fr))",
                },
                gap: 1.5,
              }}
            >
              {steps.map((step, index) => {
                const Icon = step.icon;
  
                return (
                  <Box
                    key={step.title}
                    sx={{
                      p: 2,
                      border: "1px solid",
                      borderColor: "divider",
                      borderRadius: "12px",
                      display: "flex",
                      flexDirection: "column",
                      transition:
                        "border-color 200ms ease, background-color 200ms ease",
  
                      "&:hover": {
                        borderColor: "primary.main",
                        bgcolor: "action.hover",
                      },
  
                      "@media (prefers-reduced-motion: reduce)": {
                        transition: "none",
                      },
                    }}
                  >
                    <Stack
                      direction="row"
                      alignItems="center"
                      justifyContent="space-between"
                      mb={1.5}
                    >
                      <Box
                        sx={{
                          width: 38,
                          height: 38,
                          display: "grid",
                          placeItems: "center",
                          borderRadius: "10px",
                          bgcolor:
                            "rgba(13, 148, 136, 0.10)",
                          color: "primary.main",
                        }}
                      >
                        <Icon fontSize="small" />
                      </Box>
  
                      <Typography
                        variant="caption"
                        color="text.secondary"
                        fontWeight={600}
                      >
                        0{index + 1}
                      </Typography>
                    </Stack>
  
                    <Typography
                      variant="subtitle2"
                      fontWeight={700}
                      mb={0.5}
                    >
                      {step.title}
                    </Typography>
  
                    <Typography
                      variant="body2"
                      color="text.secondary"
                      lineHeight={1.6}
                      sx={{ flexGrow: 1 }}
                    >
                      {step.description}
                    </Typography>
  
                    <Button
                      size="small"
                      endIcon={
                        <ArrowForward
                          sx={{ fontSize: "14px !important" }}
                        />
                      }
                      onClick={() =>
                        handleNavigate(step.path)
                      }
                      sx={{
                        alignSelf: "flex-start",
                        justifyContent: "flex-start",
                        px: 0,
                        mt: 1,
                        fontWeight: 600,
                        textTransform: "none",
                        borderRadius: "6px",
                      }}
                    >
                      {step.label}
                    </Button>
                  </Box>
                );
              })}
            </Box>
  
            {/* Final workflow step */}
  
            <Box
              sx={{
                p: 2,
                border: "1px solid",
                borderColor: "divider",
                borderRadius: "12px",
              }}
            >
              <Stack
                direction="row"
                alignItems="flex-start"
                spacing={1.5}
              >
                <Box
                  sx={{
                    width: 40,
                    height: 40,
                    flexShrink: 0,
                    display: "grid",
                    placeItems: "center",
                    borderRadius: "10px",
                    bgcolor:
                      "rgba(13, 148, 136, 0.10)",
                    color: "primary.main",
                  }}
                >
                  <TrendingUpOutlined fontSize="small" />
                </Box>
  
                <Box flex={1}>
                  <Typography
                    variant="subtitle2"
                    fontWeight={700}
                  >
                    05 · Measure recruitment improvements
                  </Typography>
  
                  <Typography
                    variant="body2"
                    color="text.secondary"
                    mt={0.5}
                  >
                    Record actual new patient enrollments
                    and review updated dashboard metrics.
                  </Typography>
  
                  <Button
                    size="small"
                    endIcon={<ArrowForward />}
                    onClick={() =>
                      handleNavigate("/sites?site=SITE-001")
                    }
                    sx={{
                      px: 0,
                      mt: 0.5,
                      textTransform: "none",
                    }}
                  >
                    Update enrollment
                  </Button>
                </Box>
              </Stack>
            </Box>
          </Stack>
        </DialogContent>
  
        <Divider />
  
        {/* Footer */}
  
        <DialogActions
          sx={{
            px: 3,
            py: 2,
            flexWrap: "wrap",
            gap: 1,
          }}
        >
          <Typography
            variant="caption"
            color="text.secondary"
            sx={{
              mr: "auto",
              flexBasis: { xs: "100%", sm: "auto" },
            }}
          >
            Synthetic data · Changes saved locally
          </Typography>
  
          <Button
            onClick={onClose}
            sx={{
              borderRadius: "8px",
              textTransform: "none",
            }}
          >
            Close
          </Button>
  
          <Button
            variant="contained"
            endIcon={<ArrowForward />}
            onClick={() =>
              handleNavigate("/sites?site=SITE-001")
            }
            sx={{
              borderRadius: "8px",
              textTransform: "none",
              px: 2,
              boxShadow: "none",
            }}
          >
            Start exploring
          </Button>
        </DialogActions>
      </Dialog>
    );
  }