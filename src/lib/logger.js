export function log(event, details = {}) {
  if (import.meta.env.DEV) console.info("[TrialOps]", { event, ...details });
}
