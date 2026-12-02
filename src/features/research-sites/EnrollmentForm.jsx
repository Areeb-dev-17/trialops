import { useState } from "react";
import {
  Box,
  Stack,
  Typography,
  TextField,
  Button,
  Alert,
  Snackbar,
  Divider,
} from "@mui/material";

import { useEnrollmentMutation } from "../../lib/queries";

export default function EnrollmentForm({ site }) {
  const mutation = useEnrollmentMutation();

  const [count, setCount] = useState("");
  const [error, setError] = useState("");
  const [showSuccess, setShowSuccess] = useState(false);

  const available = Math.max(
    0,
    site.eligible - site.enrolled,
  );

  const newCount = Number(count);

  const validCount =
    Number.isInteger(newCount) &&
    newCount > 0 &&
    newCount <= available;

  const handleChange = (event) => {
    setCount(event.target.value);
    setError("");

    if (mutation.isError) {
      mutation.reset();
    }
  };

  const validate = () => {
    if (!Number.isInteger(newCount) || newCount <= 0) {
      setError("Enter a positive whole number");
      return false;
    }

    if (newCount > available) {
      setError(
        `Only ${available} eligible patients are available`,
      );
      return false;
    }

    setError("");
    return true;
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (mutation.isPending || !validate()) return;

    setShowSuccess(false);

    mutation.mutate(
      {
        siteId: site.id,
        count: newCount,
      },
      {
        onSuccess: () => {
          setCount("");
          setError("");
          setShowSuccess(true);
        },
      },
    );
  };

  const handleCloseSuccess = (_, reason) => {
    if (reason === "clickaway") return;

    setShowSuccess(false);
  };

  return (
    <>
      <Stack
        component="form"
        spacing={2}
        noValidate
        onSubmit={handleSubmit}
      >
        <Box>
          <Typography
            variant="h6"
            component="h2"
            fontWeight={700}
          >
            Update patient enrollment
          </Typography>

          <Typography
            variant="body2"
            color="text.secondary"
            mt={0.5}
          >
            Record newly enrolled patients at this
            research site.
          </Typography>
        </Box>

        <Alert
          severity={available > 0 ? "info" : "warning"}
        >
          {available > 0
            ? `${available} eligible patients available for enrollment.`
            : "No eligible patients awaiting enrollment."}
        </Alert>

        <TextField
          label="New patients enrolled"
          type="number"
          value={count}
          onChange={handleChange}
          disabled={
            available === 0 || mutation.isPending
          }
          error={!!error}
          helperText={error}
          fullWidth
          required
          slotProps={{
            htmlInput: {
              min: 1,
              max: available,
              step: 1,
            },
          }}
        />

        <Box
          sx={{
            bgcolor: "action.hover",
            border: "1px solid",
            borderColor: "divider",
            borderRadius: 2,
            p: 2,
          }}
        >
          <Stack spacing={1.5}>
            <Stack
              direction="row"
              justifyContent="space-between"
              alignItems="center"
            >
              <Typography
                variant="body2"
                color="text.secondary"
              >
                Current enrollment
              </Typography>

              <Typography fontWeight={600}>
                {site.enrolled}
              </Typography>
            </Stack>

            <Stack
              direction="row"
              justifyContent="space-between"
              alignItems="center"
            >
              <Typography
                variant="body2"
                color="text.secondary"
              >
                New enrollments
              </Typography>

              <Typography fontWeight={600}>
                +{validCount ? newCount : 0}
              </Typography>
            </Stack>

            <Divider />

            <Stack
              direction="row"
              justifyContent="space-between"
              alignItems="center"
            >
              <Typography fontWeight={600}>
                Updated enrollment
              </Typography>

              <Typography
                variant="h6"
                color="primary.main"
                fontWeight={700}
              >
                {site.enrolled +
                  (validCount ? newCount : 0)}
              </Typography>
            </Stack>
          </Stack>
        </Box>

        <Button
          type="submit"
          variant="contained"
          disabled={
            mutation.isPending || available === 0
          }
        >
          {mutation.isPending
            ? "Updating..."
            : "Update enrollment"}
        </Button>

        {mutation.isError && (
          <Alert
            severity="error"
            onClose={() => mutation.reset()}
          >
            {mutation.error?.message ||
              "Unable to update enrollment. Please retry."}
          </Alert>
        )}
      </Stack>

      <Snackbar
        open={showSuccess}
        autoHideDuration={4000}
        onClose={handleCloseSuccess}
        anchorOrigin={{
          vertical: "top",
          horizontal: "right",
        }}
      >
        <Alert
          severity="success"
          variant="filled"
          role="status"
          onClose={handleCloseSuccess}
          sx={{
            width: "100%",
            borderRadius: 2,
            boxShadow: 4,
          }}
        >
          Patient enrollment updated successfully.
        </Alert>
      </Snackbar>
    </>
  );
}