import React from "react";
import { Alert, Button } from "@mui/material";
import { log } from "../lib/logger";

export default class ErrorBoundary extends React.Component {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch() {
    log("render.error");
  }
  render() {
    return this.state.failed ? (
      <Alert
        severity="error"
        action={<Button onClick={() => location.reload()}>Reload</Button>}
      >
        Something went wrong.
      </Alert>
    ) : (
      this.props.children
    );
  }
}
