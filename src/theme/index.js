import { createTheme, alpha } from "@mui/material/styles";
const primary = "#087d70";

export const theme = createTheme({
  palette: {
    primary: { main: primary },
    background: { default: "#f5f7fb", paper: "#fff" },
    text: { primary: "#142338", secondary: "#536579" },
    error: { main: "#b32635" },
    warning: { main: "#946000" },
    success: { main: primary },
  },
  shape: { borderRadius: 14 },
  typography: {
    fontFamily: "Inter, system-ui, sans-serif",
    h4: { fontWeight: 750, letterSpacing: "-.035em" },
    h6: { fontWeight: 700, letterSpacing: "-.02em" },
    button: { textTransform: "none", fontWeight: 650 },
  },
  components: {
    MuiCard: {
      defaultProps: { variant: "outlined" },
      styleOverrides: {
        root: {
          borderColor: "#e0e7ef",
          boxShadow: "0 3px 12px #14233808",
          transition: "box-shadow 200ms, border-color 200ms, transform 200ms",
        },
      },
    },
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: {
        root: {
          borderRadius: 10,
          transition: "background-color 150ms, box-shadow 150ms",
          "&:focus-visible": {
            outline: `2px solid ${primary}`,
            outlineOffset: 3,
          },
        },
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          borderRadius: 10,
          backgroundColor: "#fff",
          "&:hover .MuiOutlinedInput-notchedOutline": { borderColor: primary },
        },
      },
    },
    MuiTableCell: {
      styleOverrides: {
        head: { backgroundColor: "#f1f5f9", fontWeight: 700, color: "#42546a" },
        root: { borderColor: "#e8edf3", paddingTop: 15, paddingBottom: 15 },
      },
    },
    MuiTableRow: {
      styleOverrides: {
        root: {
          "&.MuiTableRow-hover:hover": {
            backgroundColor: alpha(primary, 0.045),
          },
        },
      },
    },
    MuiLinearProgress: {
      styleOverrides: {
        root: { height: 7, borderRadius: 10, backgroundColor: "#e5edf0" },
        bar: { borderRadius: 10 },
      },
    },
    MuiChip: { styleOverrides: { root: { fontWeight: 650, borderRadius: 8 } } },
    MuiDrawer: {
      styleOverrides: { paper: { boxShadow: "-8px 0 32px #14233815" } },
    },
    MuiAlert: { styleOverrides: { root: { borderRadius: 12 } } },
    MuiCssBaseline: {
      styleOverrides: {
        "@media (prefers-reduced-motion: reduce)": {
          "*, *::before, *::after": {
            animationDuration: "0.01ms !important",
            transitionDuration: "0.01ms !important",
            scrollBehavior: "auto !important",
          },
        },
      },
    },
  },
});
