import {
    Box,
    Stack,
    Typography,
    Chip,
    Card,
    CardContent,
    CircularProgress,
    Alert,
    Button,
  } from "@mui/material";
  
  import { Link } from "react-router-dom";
  import { useActions } from "../../lib/queries";
  
  const STATUS_COLORS = {
    Open: "warning",
    "In progress": "info",
    Resolved: "success",
  };
  
  export default function SiteActions({ siteId }) {
    const query = useActions();
  
    if (query.isPending) {
      return (
        <Stack
          direction="row"
          alignItems="center"
          spacing={2}
          py={2}
          role="status"
        >
          <CircularProgress size={24} />
  
          <Typography
            variant="body2"
            color="text.secondary"
          >
            Loading corrective actions...
          </Typography>
        </Stack>
      );
    }
  
    if (query.isError) {
      return (
        <Alert
          severity="error"
          action={
            <Button
              color="inherit"
              size="small"
              onClick={() => query.refetch()}
            >
              Retry
            </Button>
          }
        >
          Unable to load corrective actions.
        </Alert>
      );
    }
  
    const actions = (query.data || []).filter(
      (action) => action.siteId === siteId,
    );
  
    const open = actions.filter(
      (action) => action.status !== "Resolved",
    ).length;
  
    const resolved = actions.filter(
      (action) => action.status === "Resolved",
    ).length;
  
    const stats = [
      {
        label: "Total",
        value: actions.length,
        color: "text.primary",
      },
      {
        label: "Open",
        value: open,
        color: "warning.main",
      },
      {
        label: "Resolved",
        value: resolved,
        color: "success.main",
      },
    ];
  
    return (
      <Stack spacing={2}>
        <Box>
          <Typography
            variant="h6"
            component="h2"
            fontWeight={700}
          >
            Corrective action history
          </Typography>
  
          <Typography
            variant="body2"
            color="text.secondary"
            mt={0.5}
          >
            Track operational follow-ups for this site.
          </Typography>
        </Box>
  
        <Box
          display="grid"
          gridTemplateColumns="repeat(3, minmax(0, 1fr))"
          gap={1}
        >
          {stats.map(({ label, value, color }) => (
            <Box
              key={label}
              sx={{
                p: 1.5,
                border: "1px solid",
                borderColor: "divider",
                borderRadius: 2,
                bgcolor: "background.paper",
              }}
            >
              <Typography
                variant="caption"
                color="text.secondary"
              >
                {label}
              </Typography>
  
              <Typography
                variant="h5"
                fontWeight={700}
                color={color}
              >
                {value}
              </Typography>
            </Box>
          ))}
        </Box>
  
        {!actions.length ? (
          <Alert severity="info">
            No corrective actions assigned to this site.
          </Alert>
        ) : (
          <Stack
            spacing={1.5}
            sx={{
              maxHeight: 340,
              overflowY: "auto",
              pr: 0.5,
            }}
          >
            {actions.map((action) => (
              <Card
                key={action.id}
                variant="outlined"
                sx={{
                  flexShrink: 0,
                  transition: "border-color 200ms ease",
                  "&:hover": {
                    borderColor: "primary.main",
                  },
                  "@media (prefers-reduced-motion: reduce)": {
                    transition: "none",
                  },
                }}
              >
                <CardContent>
                  <Stack spacing={1.5}>
                    <Stack
                      direction="row"
                      alignItems="center"
                      justifyContent="space-between"
                      flexWrap="wrap"
                      gap={1}
                    >
                      <Chip
                        size="small"
                        label={action.status}
                        color={
                          STATUS_COLORS[action.status] ||
                          "default"
                        }
                      />
  
                      <Chip
                        size="small"
                        label={`${action.priority} priority`}
                        variant="outlined"
                      />
                    </Stack>
  
                    <Typography
                      variant="body2"
                      fontWeight={600}
                      sx={{ overflowWrap: "anywhere" }}
                    >
                      {action.description}
                    </Typography>
  
                    <Stack spacing={0.5}>
                      <Typography
                        variant="caption"
                        color="text.secondary"
                      >
                        Assigned to: {action.assignee}
                      </Typography>
  
                      <Typography
                        variant="caption"
                        color="text.secondary"
                      >
                        Due date: {action.due}
                      </Typography>
                    </Stack>
                  </Stack>
                </CardContent>
              </Card>
            ))}
          </Stack>
        )}
  
        {actions.length > 0 && (
          <Button
            component={Link}
            to="/actions"
            variant="outlined"
            fullWidth
          >
            Manage corrective actions
          </Button>
        )}
      </Stack>
    );
  }