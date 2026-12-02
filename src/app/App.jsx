import { lazy, Suspense } from "react";

import {
  BrowserRouter,
  Routes,
  Route,
  Link,
} from "react-router-dom";

import {
  LinearProgress,
  Button,
  Typography,
} from "@mui/material";

import AppLayout from "../layouts/AppLayout";

const Dashboard = lazy(
  () => import("../features/dashboard/DashboardPage"),
);

const Sites = lazy(
  () => import("../features/research-sites/ResearchSitesPage"),
);

const Actions = lazy(
  () => import("../features/corrective-actions/CorrectiveActionsPage"),
);

export default function App() {
  return (
    <BrowserRouter>
      <Suspense
        fallback={
          <LinearProgress aria-label="Loading page" />
        }
      >
        <Routes>
          <Route element={<AppLayout />}>
            <Route index element={<Dashboard />} />

            <Route path="sites" element={<Sites />} />

            <Route path="actions" element={<Actions />} />

            <Route
              path="*"
              element={
                <>
                  <Typography>
                    Page not found
                  </Typography>

                  <Button component={Link} to="/">
                    Return to overview
                  </Button>
                </>
              }
            />
          </Route>
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}