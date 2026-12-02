import { useState } from "react";
import { useSearchParams } from "react-router-dom";

import {
  Box,
  Card,
  Stack,
  TextField,
  MenuItem,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  TableContainer,
  TablePagination,
  Button,
  LinearProgress,
  Drawer,
  Typography,
  IconButton,
  Alert,
  Divider,
} from "@mui/material";

import Close from "@mui/icons-material/Close";

import { useSites } from "../../lib/queries";

import {
  filterSites,
  risk,
  shortfall,
} from "../../data/metrics";

import {
  Heading,
  Feedback,
  RiskChip,
  Stat,
} from "../../components/Common";

import ActionForm from "../corrective-actions/ActionForm";
import EnrollmentForm from "./EnrollmentForm";
import SiteActions from "./SiteActions";

export default function ResearchSitesPage() {
  const q = useSites();

  const [params, setParams] = useSearchParams();

  const [page, setPage] = useState(0);
  const [size, setSize] = useState(5);

  const search = params.get("q") || "";
  const status = params.get("risk") || "All";
  const region = params.get("region") || "All";
  const sort = params.get("sort") || "Risk priority";

  // Update URL-based filters and selected site
  const change = (key, value) => {
    setParams((previous) => {
      const next = new URLSearchParams(previous);

      if (value) {
        next.set(key, value);
      } else {
        next.delete(key);
      }

      return next;
    });

    if (key !== "site") {
      setPage(0);
    }
  };

  // Filter and sort research sites
  const rows = filterSites(
    q.data || [],
    search,
    status,
    region,
    sort,
  );

  // Get selected site from the latest query data
  const selected = q.data?.find(
    (site) => site.id === params.get("site"),
  );

  // Prevent invalid pagination after filtering
  const current = Math.min(
    page,
    Math.max(0, Math.ceil(rows.length / size) - 1),
  );

  return (
    <>
      <Heading
        title="Research sites"
        subtitle="Explore site performance and investigate recruitment risks."
      />

      <Feedback query={q}>
        <Card>
          {/* Search and filters */}
          <Stack
            direction={{ xs: "column", lg: "row" }}
            spacing={2}
            p={2}
          >
            <TextField
              size="small"
              label="Search sites"
              value={search}
              onChange={(event) =>
                change("q", event.target.value)
              }
              fullWidth
            />

            {[
              [
                "risk",
                "Risk status",
                status,
                ["All", "Critical", "At risk", "On track"],
              ],
              [
                "region",
                "Region",
                region,
                ["All", "South", "Midwest", "East", "West"],
              ],
              [
                "sort",
                "Sort by",
                sort,
                ["Risk priority", "Name", "Enrollment"],
              ],
            ].map(([key, label, value, options]) => (
              <TextField
                key={key}
                select
                size="small"
                label={label}
                value={value}
                onChange={(event) =>
                  change(key, event.target.value)
                }
                sx={{ minWidth: 140 }}
              >
                {options.map((option) => (
                  <MenuItem key={option} value={option}>
                    {option}
                  </MenuItem>
                ))}
              </TextField>
            ))}
          </Stack>

          {/* Matching results */}
          <Typography
            px={2}
            variant="body2"
            color="text.secondary"
            role="status"
          >
            {rows.length} matching sites
          </Typography>

          {!rows.length ? (
            <Box p={4} textAlign="center">
              <Typography>
                No matching research sites
              </Typography>

              <Button
                onClick={() => {
                  setParams({});
                  setPage(0);
                }}
              >
                Clear filters
              </Button>
            </Box>
          ) : (
            <>
              {/* Research sites table */}
              <TableContainer>
                <Table
                  aria-label="Research site performance"
                  sx={{ minWidth: 760 }}
                >
                  <TableHead>
                    <TableRow>
                      {[
                        "Research site",
                        "Region",
                        "Enrollment",
                        "Shortfall",
                        "Risk",
                        "Details",
                      ].map((heading) => (
                        <TableCell
                          key={heading}
                          sx={{
                            fontWeight: 700,
                            bgcolor: "#f4f7fa",
                          }}
                        >
                          {heading}
                        </TableCell>
                      ))}
                    </TableRow>
                  </TableHead>

                  <TableBody>
                    {rows
                      .slice(
                        current * size,
                        (current + 1) * size,
                      )
                      .map((site) => (
                        <TableRow key={site.id} hover>
                          <TableCell>
                            <Typography
                              fontWeight={600}
                              variant="body2"
                            >
                              {site.name}
                            </Typography>

                            <Typography variant="caption">
                              {site.id}
                            </Typography>
                          </TableCell>

                          <TableCell>
                            {site.region}
                          </TableCell>

                          <TableCell>
                            <Typography variant="body2">
                              {site.enrolled} / {site.expected}
                            </Typography>

                            <LinearProgress
                              aria-label={`${site.name} enrollment progress`}
                              variant="determinate"
                              value={Math.min(
                                100,
                                (site.enrolled /
                                  site.expected) *
                                  100,
                              )}
                              sx={{ mt: 1 }}
                            />
                          </TableCell>

                          <TableCell>
                            {shortfall(site)}
                          </TableCell>

                          <TableCell>
                            <RiskChip value={risk(site)} />
                          </TableCell>

                          <TableCell>
                            <Button
                              aria-label={`Investigate ${site.name}`}
                              onClick={() =>
                                change("site", site.id)
                              }
                            >
                              Investigate
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))}
                  </TableBody>
                </Table>
              </TableContainer>

              {/* Pagination */}
              <TablePagination
                component="div"
                count={rows.length}
                page={current}
                rowsPerPage={size}
                rowsPerPageOptions={[5, 10, 25]}
                onPageChange={(_, nextPage) =>
                  setPage(nextPage)
                }
                onRowsPerPageChange={(event) => {
                  setSize(Number(event.target.value));
                  setPage(0);
                }}
              />
            </>
          )}
        </Card>
      </Feedback>

      {/* Research site detail drawer */}
      <Drawer
        anchor="right"
        open={!!selected}
        onClose={() => change("site", "")}
        slotProps={{
          paper: {
            role: "dialog",
            "aria-modal": true,
            "aria-labelledby": "site-title",
            sx: {
              width: {
                xs: "100%",
                sm: 520,
              },
            },
          },
        }}
      >
        {selected && (
          <Stack p={3} spacing={3}>
            {/* Drawer header */}
            <Stack
              direction="row"
              justifyContent="space-between"
              alignItems="center"
            >
              <RiskChip value={risk(selected)} />

              <IconButton
                aria-label="Close site details"
                onClick={() => change("site", "")}
              >
                <Close />
              </IconButton>
            </Stack>

            {/* Site information */}
            <Box>
              <Typography
                id="site-title"
                variant="h5"
                fontWeight={700}
              >
                {selected.name}
              </Typography>

              <Typography color="text.secondary">
                {selected.id} · {selected.region}
              </Typography>

              <Typography
                variant="body2"
                color="text.secondary"
                mt={0.5}
              >
                Coordinator: {selected.coordinator}
              </Typography>
            </Box>

            {/* Site KPIs */}
            <Box
              display="grid"
              gridTemplateColumns="repeat(3, minmax(0, 1fr))"
              gap={1}
            >
              <Stat
                label="Enrolled"
                value={selected.enrolled}
              />

              <Stat
                label="Expected"
                value={selected.expected}
              />

              <Stat
                label="Shortfall"
                value={shortfall(selected)}
              />
            </Box>

            {/* Recruitment funnel */}
            <Box>
              <Typography
                variant="h6"
                component="h2"
                mb={2}
              >
                Recruitment funnel
              </Typography>

              {[
                "contacted",
                "screened",
                "eligible",
                "enrolled",
              ].map((key) => (
                <Box key={key} mb={2}>
                  <Stack
                    direction="row"
                    justifyContent="space-between"
                  >
                    <Typography
                      sx={{
                        textTransform: "capitalize",
                      }}
                    >
                      {key}
                    </Typography>

                    <Typography fontWeight={600}>
                      {selected[key]}
                    </Typography>
                  </Stack>

                  <LinearProgress
                    aria-label={`${key} recruitment progress`}
                    variant="determinate"
                    value={
                      selected.contacted > 0
                        ? Math.min(
                            100,
                            (selected[key] /
                              selected.contacted) *
                              100,
                          )
                        : 0
                    }
                    sx={{
                      height: 9,
                      borderRadius: 2,
                      mt: 0.5,
                    }}
                  />
                </Box>
              ))}
            </Box>

            {/* Recruitment recommendation */}
            <Alert
              severity={
                risk(selected) === "On track"
                  ? "success"
                  : "warning"
              }
            >
              {selected.screened - selected.eligible} screened
              candidates did not meet eligibility criteria.
              Review referral quality with the coordinator;
              do not change trial eligibility criteria.
            </Alert>

            <Divider />

            {/* New: Patient enrollment management */}
            <EnrollmentForm
              key={`enrollment-${selected.id}`}
              site={selected}
            />

            <Divider />

            {/* New: Site-specific corrective actions */}
            <SiteActions
              key={`actions-${selected.id}`}
              siteId={selected.id}
            />

            <Divider />

            {/* Existing: Assign corrective action */}
            <ActionForm
              key={selected.id}
              site={selected}
            />
          </Stack>
        )}
      </Drawer>
    </>
  );
}