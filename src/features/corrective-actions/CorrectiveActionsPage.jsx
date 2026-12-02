import { useState } from "react";
import {
  Stack,
  Card,
  CardContent,
  Typography,
  TextField,
  MenuItem,
  Box,
  Alert,
  Chip,
  Button,
} from "@mui/material";
import { Link } from "react-router-dom";
import { useActions, useSites, useActionMutation } from "../../lib/queries";
import { Heading, Feedback, Stat } from "../../components/Common";

export default function CorrectiveActionsPage() {
  const q = useActions(),
    sites = useSites(),
    mutation = useActionMutation(true),
    [search, setSearch] = useState(""),
    [status, setStatus] = useState("All");
  const actions = q.data || [],
    name = (id) => sites.data?.find((s) => s.id === id)?.name || id,
    rows = actions.filter(
      (a) =>
        (status === "All" || a.status === status) &&
        `${a.description} ${name(a.siteId)} ${a.assignee}`
          .toLowerCase()
          .includes(search.toLowerCase()),
    );
  return (
    <>
      <Heading
        title="Corrective actions"
        subtitle="Track follow-ups and resolve operational issues."
      />
      <Feedback query={q}>
        <Stack spacing={2}>
          <Box display="grid" gridTemplateColumns="repeat(3,1fr)" gap={2}>
            {["Open", "In progress", "Resolved"].map((s) => (
              <Stat
                key={s}
                label={s}
                value={actions.filter((a) => a.status === s).length}
              />
            ))}
          </Box>
          <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
            <TextField
              label="Search actions"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              fullWidth
            />
            <TextField
              select
              label="Status"
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              sx={{ minWidth: 150 }}
            >
              {["All", "Open", "In progress", "Resolved"].map((s) => (
                <MenuItem key={s} value={s}>
                  {s}
                </MenuItem>
              ))}
            </TextField>
          </Stack>
          {mutation.isError && (
            <Alert severity="error">
              Unable to update status. Please retry.
            </Alert>
          )}
          {mutation.isSuccess && (
            <Alert severity="success" role="status">
              Action status updated.
            </Alert>
          )}
          {!rows.length && (
            <Card>
              <CardContent>
                <Typography>
                  {actions.length
                    ? "No matching actions."
                    : "No corrective actions yet."}
                </Typography>
                {!actions.length && (
                  <Button component={Link} to="/sites">
                    Investigate research sites
                  </Button>
                )}
              </CardContent>
            </Card>
          )}
          {rows.map((a) => (
            <Card key={a.id}>
              <CardContent>
                <Stack
                  direction={{ xs: "column", sm: "row" }}
                  justifyContent="space-between"
                  spacing={2}
                >
                  <Box>
                    <Typography fontWeight={700}>{a.description}</Typography>
                    <Typography color="text.secondary" variant="body2">
                      {name(a.siteId)} · {a.assignee} · Due {a.due}
                    </Typography>
                    <Chip
                      sx={{ mt: 1 }}
                      size="small"
                      label={`${a.priority} priority`}
                      color={a.priority === "High" ? "error" : "default"}
                    />
                    {a.status !== "Resolved" &&
                      a.due < new Date().toISOString().slice(0, 10) && (
                        <Chip
                          sx={{ ml: 1, mt: 1 }}
                          size="small"
                          label="Overdue"
                          color="warning"
                        />
                      )}
                  </Box>
                  <TextField
                    select
                    size="small"
                    label="Action status"
                    value={a.status}
                    disabled={mutation.isPending}
                    onChange={(e) =>
                      mutation.mutate({ id: a.id, status: e.target.value })
                    }
                    sx={{ minWidth: 150 }}
                  >
                    {["Open", "In progress", "Resolved"].map((s) => (
                      <MenuItem key={s} value={s}>
                        {s}
                      </MenuItem>
                    ))}
                  </TextField>
                </Stack>
              </CardContent>
            </Card>
          ))}
        </Stack>
      </Feedback>
    </>
  );
}
