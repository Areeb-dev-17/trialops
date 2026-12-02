import { useState } from "react";
import {
  Stack,
  TextField,
  MenuItem,
  Button,
  Typography,
  Alert,
  Snackbar,
} from "@mui/material";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import dayjs from "dayjs";
import { useActionMutation } from "../../lib/queries";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";

const ASSIGNEES = ["Jordan Lee", "Sam Patel", "Taylor Kim"];

const PRIORITIES = ["High", "Medium", "Low"];

export default function ActionForm({ site }) {
  const mutation = useActionMutation();

  const defaults = {
    siteId: site.id,
    description: "",
    assignee: site.coordinator,
    priority: "High",
    due: dayjs().format("YYYY-MM-DD"),
  };

  const [formData, setFormData] = useState(defaults);
  const [errors, setErrors] = useState({});
  const [showSuccess, setShowSuccess] = useState(false);

  const assignees = [
    ...new Set([site.coordinator, ...ASSIGNEES].filter(Boolean)),
  ];

  // Update individual field
  const updateField = (name, value) => {
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));
  };

  // Handle input changes
  const handleChange = (event) => {
    const { name, value } = event.target;
    updateField(name, value);
  };

  // Form validation
  const validate = () => {
    const newErrors = {};

    if (formData.description.trim().length < 5) {
      newErrors.description =
        "Description must contain at least 5 characters";
    } else if (formData.description.trim().length > 300) {
      newErrors.description =
        "Description cannot exceed 300 characters";
    }

    if (!assignees.includes(formData.assignee)) {
      newErrors.assignee = "Please select an assignee";
    }

    if (!PRIORITIES.includes(formData.priority)) {
      newErrors.priority = "Please select a priority";
    }

    if (!formData.due || !dayjs(formData.due).isValid()) {
      newErrors.due = "Please select a valid due date";
    } else if (dayjs(formData.due).isBefore(dayjs(), "day")) {
      newErrors.due = "Due date cannot be in the past";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  // Form submission
  const handleSubmit = (event) => {
    event.preventDefault();

    if (mutation.isPending || !validate()) return;

    setShowSuccess(false);

    mutation.mutate(
      {
        ...formData,
        siteId: site.id,
        description: formData.description.trim(),
      },
      {
        onSuccess: () => {
          setFormData(defaults);
          setErrors({});
          setShowSuccess(true);
        },
      },
    );
  };

  // Close success notification
  const handleCloseSuccess = (event, reason) => {
    if (reason === "clickaway") return;

    setShowSuccess(false);
  };

  return (
    <>
      <Stack
        component="form"
        noValidate
        spacing={2}
        onSubmit={handleSubmit}
      >
        <Typography variant="h6" component="h2">
          Assign corrective action
        </Typography>

        {/* Description */}
        <TextField
          name="description"
          label="Action description"
          value={formData.description}
          onChange={handleChange}
          error={!!errors.description}
          helperText={errors.description}
          multiline
          minRows={2}
          fullWidth
          required
        />

        {/* Assignee */}
        <TextField
          name="assignee"
          label="Assignee"
          value={formData.assignee ?? ""}
          onChange={handleChange}
          error={!!errors.assignee}
          helperText={errors.assignee}
          select
          fullWidth
          required
        >
          {assignees.map((assignee) => (
            <MenuItem key={assignee} value={assignee}>
              {assignee}
            </MenuItem>
          ))}
        </TextField>

        {/* Priority */}
        <TextField
          name="priority"
          label="Priority"
          value={formData.priority}
          onChange={handleChange}
          error={!!errors.priority}
          helperText={errors.priority}
          select
          fullWidth
          required
        >
          {PRIORITIES.map((priority) => (
            <MenuItem key={priority} value={priority}>
              {priority}
            </MenuItem>
          ))}
        </TextField>

        {/* Due date */}
        <LocalizationProvider dateAdapter={AdapterDayjs}>
        <DatePicker
          label="Due date"
          value={formData.due ? dayjs(formData.due) : null}
          onChange={(date) =>
            updateField(
              "due",
              date?.isValid()
                ? date.format("YYYY-MM-DD")
                : "",
            )
          }
          format="DD MMM YYYY"
          disablePast
          slotProps={{
            textField: {
              fullWidth: true,
              required: true,
              error: !!errors.due,
              helperText: errors.due,
            },
            desktopPaper: {
              sx: {
                borderRadius: 3,
                border: "1px solid",
                borderColor: "divider",
                boxShadow: 6,
              },
            },
          }}
        />
        </LocalizationProvider>
        {/* Submit button */}
        <Button
          type="submit"
          variant="contained"
          disabled={mutation.isPending}
        >
          {mutation.isPending
            ? "Assigning…"
            : "Assign corrective action"}
        </Button>

        {/* Error message */}
        {mutation.isError && (
          <Alert
            severity="error"
            onClose={() => mutation.reset()}
          >
            Unable to save action. Please retry.
          </Alert>
        )}
      </Stack>

      {/* Success notification */}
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
          Corrective action assigned successfully.
        </Alert>
      </Snackbar>
    </>
  );
}