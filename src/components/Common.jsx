import { Link } from "react-router-dom";
import ArrowOutward from "@mui/icons-material/ArrowOutward";
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Skeleton,
  Stack,
  Typography,
} from "@mui/material";

export function Heading({ title, subtitle }) {
  return (
    <Box mb={3}>
      <Typography component="h1" variant="h4">
        {title}
      </Typography>
      <Typography color="text.secondary" mt={0.5}>
        {subtitle}
      </Typography>
    </Box>
  );
}

export function Stat({
  label,
  value,
  detail,
  icon: Icon,
  to,
  accent = "#087d70",
}) {
  return (
    <Card
      component={to ? Link : "div"}
      to={to}
      sx={{
        display: "block",
        textDecoration: "none",
        color: "inherit",
        position: "relative",
        overflow: "hidden",
        borderTop: `3px solid ${accent}`,
        "@media (hover:hover)": {
          "&:hover": {
            transform: "translateY(-4px)",
            boxShadow: "0 12px 26px #14233816",
            borderColor: accent,
          },
        },
        "&:focus-visible": { outline: `2px solid ${accent}`, outlineOffset: 3 },
      }}
    >
      <CardContent>
        {Icon && (
          <Stack
            direction="row"
            justifyContent="space-between"
            alignItems="center"
            mb={2}
          >
            <Box
              sx={{
                p: 1,
                borderRadius: 2,
                bgcolor: `${accent}15`,
                color: accent,
                display: "flex",
              }}
            >
              <Icon />
            </Box>
            {to && <ArrowOutward fontSize="small" sx={{ color: accent }} />}
          </Stack>
        )}
        <Typography color="text.secondary" variant="body2">
          {label}
        </Typography>
        <Typography variant="h4" my={1}>
          {value}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          {detail}
        </Typography>
      </CardContent>
    </Card>
  );
}

export function RiskChip({ value }) {
  return (
    <Chip
      size="small"
      label={value}
      color={
        value === "Critical"
          ? "error"
          : value === "At risk"
            ? "warning"
            : "success"
      }
      variant="filled"
      sx={{
        bgcolor:
          value === "Critical"
            ? "#fce8eb"
            : value === "At risk"
              ? "#fff1d5"
              : "#e0f3ed",
        color:
          value === "Critical"
            ? "#a51f32"
            : value === "At risk"
              ? "#805000"
              : "#08685d",
      }}
    />
  );
}

export function Feedback({ query, children }) {
  if (query.isPending)
    return (
      <Stack aria-busy="true" aria-label="Loading data" spacing={2}>
        {[1, 2, 3].map((i) => (
          <Skeleton key={i} variant="rounded" height={90} />
        ))}
      </Stack>
    );
  if (query.isError)
    return (
      <Alert
        severity="error"
        action={<Button onClick={() => query.refetch()}>Retry</Button>}
      >
        Unable to load data. Please try again.
      </Alert>
    );
  return children;
}
