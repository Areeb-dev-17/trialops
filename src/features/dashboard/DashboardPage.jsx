import BusinessOutlined from "@mui/icons-material/BusinessOutlined";
import GroupsOutlined from "@mui/icons-material/GroupsOutlined";
import WarningAmberOutlined from "@mui/icons-material/WarningAmberOutlined";
import AssignmentOutlined from "@mui/icons-material/AssignmentOutlined";
import {
  Box,
  Card,
  CardContent,
  Typography,
  Stack,
  Button,
  LinearProgress,
  Paper,
} from "@mui/material";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import { Link } from "react-router-dom";
import { useSites, useActions } from "../../lib/queries";
import { risk, totals, shortfall } from "../../data/metrics";
import { Heading, Stat, Feedback, RiskChip } from "../../components/Common";
import WelcomeBanner from "./WelcomeBanner";

export default function DashboardPage() {
  const q = useSites(),
    a = useActions();
  return (
    <>
      <Heading
        title="Clinical trial overview"
        subtitle="Monitor recruitment performance and resolve operational risks."
      />
      <Feedback query={q}>
        {q.data && (
          <Dashboard sites={q.data} actions={a.data} actionError={a.isError} />
        )}
      </Feedback>
    </>
  );
}

function Dashboard({ sites, actions, actionError }) {
  const t = totals(sites),
    health = ["On track", "At risk", "Critical"].map((name, i) => ({
      name,
      value: sites.filter((s) => risk(s) === name).length,
      color: ["#087d70", "#d39a36", "#c94b59"][i],
    }));
  const trend = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"].map((month, i) => ({
    month,
    Planned: Math.round((t.expected * (i + 1)) / 6),
    Actual: Math.round((t.enrolled * (i + 1)) / 6),
  }));
  return (
    <Stack spacing={3}>
        <WelcomeBanner />
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            sm: "1fr 1fr",
            lg: "repeat(4,1fr)",
          },
          gap: 2,
        }}
      >
        <Stat
          icon={BusinessOutlined}
          to="/sites"
          accent="#2563eb"
          label="Active sites"
          value={sites.length}
          detail="Across 4 regions"
        />
        <Stat
          icon={GroupsOutlined}
          to="/sites"
          label="Patient enrollment"
          value={`${t.enrolled} / ${t.target}`}
          detail={`${Math.round((t.enrolled / t.target) * 100)}% of final target`}
        />
        <Stat
          icon={WarningAmberOutlined}
          to="/sites"
          accent="#946000"
          label="Sites requiring attention"
          value={health[1].value + health[2].value}
          detail={`${health[2].value} critical sites`}
        />
        <Stat
          icon={AssignmentOutlined}
          to="/actions"
          accent="#7045b8"
          label="Open actions"
          value={
            actionError
              ? "Unavailable"
              : actions
                ? actions.filter((a) => a.status !== "Resolved").length
                : "…"
          }
          detail="Operational follow-ups"
        />
      </Box>
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", lg: "2fr 1fr" },
          gap: 2,
        }}
      >
        <Card>
          <CardContent>
            <Typography variant="h6" component="h2">
              Recruitment progress
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Illustrative cumulative trend · {t.enrolled} actual vs{" "}
              {t.expected} planned
            </Typography>
            <Box
              height={260}
              role="img"
              aria-label={`Illustrative enrollment trend ending at ${t.enrolled} actual and ${t.expected} planned`}
            >
              <ResponsiveContainer>
                <AreaChart data={trend}>
                  <defs>
                    <linearGradient id="actualFill" x1="0" y1="0" x2="0" y2="1">
                      <stop
                        offset="0%"
                        stopColor="#0d9488"
                        stopOpacity={0.32}
                      />
                      <stop
                        offset="100%"
                        stopColor="#0d9488"
                        stopOpacity={0.02}
                      />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="month" axisLine={false} tickLine={false} />
                  <YAxis axisLine={false} tickLine={false} />
                  <Tooltip
                    contentStyle={{
                      borderRadius: 12,
                      border: "1px solid #e2e8f0",
                      boxShadow: "0 8px 24px #14233815",
                    }}
                  />
                  <Legend />
                  <Area
                    type="monotone"
                    fill="none"
                    dataKey="Planned"
                    stroke="#8294a8"
                    strokeDasharray="5 4"
                    isAnimationActive={false}
                  />
                  <Area
                    type="monotone"
                    fill="url(#actualFill)"
                    dataKey="Actual"
                    stroke="#087d70"
                    strokeWidth={3}
                    isAnimationActive={false}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </Box>
          </CardContent>
        </Card>
        <Card>
          <CardContent>
            <Typography variant="h6" component="h2">
              Site health
            </Typography>
            <Box
              height={180}
              position="relative"
              role="img"
              aria-label={health.map((h) => `${h.name}: ${h.value}`).join(", ")}
            >
              <ResponsiveContainer>
                <PieChart>
                  <Pie
                    data={health}
                    dataKey="value"
                    nameKey="name"
                    isAnimationActive={true}
                    innerRadius="58%"
                    outerRadius="82%"
                    paddingAngle={4}
                    cornerRadius={6}
                    stroke="none"
                    animationDuration={600}
                  >
                    {health.map((h) => (
                      <Cell key={h.name} fill={h.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    content={<SiteHealthTooltip />}
                    position={{ x: 8, y: 8 }}
                    wrapperStyle={{
                      zIndex: 10,
                      outline: "none",
                      pointerEvents: "none",
                    }}
                    isAnimationActive={true}
                  />
                </PieChart>
              </ResponsiveContainer>
              <Box
                sx={{
                  position: "absolute",
                  top: "50%",
                  left: "50%",
                  transform: "translate(-50%,-50%)",
                  textAlign: "center",
                  pointerEvents: "none",
                }}
              >
                <Typography variant="h5" fontWeight={750}>
                  {sites.length}
                </Typography>
                <Typography variant="caption">Sites</Typography>
              </Box>
            </Box>
            {health.map((h) => (
              <Stack
                key={h.name}
                direction="row"
                justifyContent="space-between"
                mb={1}
              >
                <RiskChip value={h.name} />
                <Typography>{h.value}</Typography>
              </Stack>
            ))}
          </CardContent>
        </Card>
      </Box>
      <Card>
        <CardContent>
          <Stack
            direction="row"
            justifyContent="space-between"
            alignItems="center"
            mb={2}
          >
            <Typography variant="h6" component="h2">
              Sites requiring attention
            </Typography>
            <Button component={Link} to="/sites">
              View all sites
            </Button>
          </Stack>
          {sites
            .filter((s) => risk(s) !== "On track")
            .sort((a, b) => shortfall(b) - shortfall(a))
            .map((s) => (
              <Stack
                key={s.id}
                direction={{ xs: "column", sm: "row" }}
                alignItems={{ sm: "center" }}
                spacing={2}
                py={1.5}
                borderBottom="1px solid #e5eaf0"
              >
                <Box flex={1}>
                  <Typography fontWeight={600}>{s.name}</Typography>
                  <Typography variant="caption">
                    {s.region} · {s.enrolled} / {s.expected} expected
                  </Typography>
                </Box>
                <Box width={{ xs: "100%", sm: 130 }}>
                  <LinearProgress
                    variant="determinate"
                    value={Math.min(100, (s.enrolled / s.expected) * 100)}
                  />
                </Box>
                <RiskChip value={risk(s)} />
                <Button component={Link} to={`/sites?site=${s.id}`}>
                  Investigate
                </Button>
              </Stack>
            ))}
        </CardContent>
      </Card>
    </Stack>
  );
}

function SiteHealthTooltip({ active, payload }) {
  if (!active || !payload?.length) return null;

  const { name, value, payload: data } = payload[0];

  return (
    <Paper
      elevation={4}
      sx={{
        px: 2,
        py: 1.5,
        borderRadius: 2,
        border: "1px solid",
        borderColor: "divider",
        minWidth: 140,
        pointerEvents: "none",
      }}
    >
      <Stack direction="row" alignItems="center" spacing={1}>
        <Box
          sx={{
            width: 10,
            height: 10,
            borderRadius: "50%",
            bgcolor: data?.fill || "primary.main",
          }}
        />

        <Typography variant="body2" fontWeight={600}>
          {name}
        </Typography>
      </Stack>

      <Typography variant="h6" fontWeight={700} mt={0.5}>
        {value} sites
      </Typography>
    </Paper>
  );
}
