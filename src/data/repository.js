import { sites } from "./mockSites";
import { z } from "zod";
import { log } from "../lib/logger";

export const actionSchema = z.object({
  siteId: z.string().min(1),
  description: z.string().trim().min(5, "Enter at least 5 characters").max(300),
  assignee: z.string().min(1),
  priority: z.enum(["High", "Medium", "Low"]),
  due: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
});

const storedSchema = z.array(
  actionSchema.extend({
    id: z.string(),
    status: z.enum(["Open", "In progress", "Resolved"]),
  }),
);

const ACTIONS_KEY = "trialops.actions.v1";
const SITES_KEY = "trialops.sites.v1";

// Read corrective actions from LocalStorage
function readActions() {
  try {
    return storedSchema.parse(
      JSON.parse(localStorage.getItem(ACTIONS_KEY) || "[]"),
    );
  } catch {
    return [];
  }
}

// Read research sites with persisted enrollment updates
function readSites() {
  try {
    const updates = JSON.parse(
      localStorage.getItem(SITES_KEY) || "{}",
    );

    return sites.map((site) => {
      const enrolled = updates?.[site.id];

      const validEnrollment =
        Number.isInteger(enrolled) &&
        enrolled >= site.enrolled &&
        enrolled <= site.eligible;

      return {
        ...site,
        enrolled: validEnrollment
          ? enrolled
          : site.enrolled,
      };
    });
  } catch {
    return sites;
  }
}

// Simulate asynchronous API requests
async function request(name, fn, signal) {
  const start = performance.now();

  try {
    await new Promise((resolve, reject) => {
      if (signal?.aborted) {
        return reject(
          new DOMException("Aborted", "AbortError"),
        );
      }

      const timer = setTimeout(() => {
        signal?.removeEventListener("abort", abort);
        resolve();
      }, 250);

      function abort() {
        clearTimeout(timer);
        reject(new DOMException("Aborted", "AbortError"));
      }

      signal?.addEventListener("abort", abort, {
        once: true,
      });
    });

    if (
      new URLSearchParams(location.search).get("demoError") === "1"
    ) {
      throw new Error("Simulated request failure");
    }

    return fn();
  } finally {
    log(name, {
      durationMs: Math.round(performance.now() - start),
    });
  }
}

// Fetch research sites
export const getSites = ({ signal } = {}) =>
  request("sites.read", readSites, signal);

// Fetch corrective actions
export const getActions = ({ signal } = {}) =>
  request("actions.read", readActions, signal);

// Create corrective action
export const addAction = (input) =>
  request("actions.create", () => {
    const value = actionSchema.parse(input);

    if (!sites.some((s) => s.id === value.siteId)) {
      throw new Error("Unknown site");
    }

    const item = {
      ...value,
      id: crypto.randomUUID(),
      status: "Open",
    };

    localStorage.setItem(
      ACTIONS_KEY,
      JSON.stringify([...readActions(), item]),
    );

    return item;
  });

// Update corrective action status
export const updateAction = ({ id, status }) =>
  request("actions.update", () => {
    const actions = readActions();

    if (!actions.some((action) => action.id === id)) {
      throw new Error("Unknown corrective action");
    }

    const next = actions.map((action) =>
      action.id === id
        ? { ...action, status }
        : action,
    );

    localStorage.setItem(
      ACTIONS_KEY,
      JSON.stringify(storedSchema.parse(next)),
    );
  });

// Update patient enrollment
export const updateEnrollment = ({ siteId, count }) =>
  request("sites.enrollment.update", () => {
    const currentSites = readSites();

    const site = currentSites.find(
      (item) => item.id === siteId,
    );

    if (!site) {
      throw new Error("Unknown research site");
    }

    if (!Number.isInteger(count) || count <= 0) {
      throw new Error("Enter a positive whole number");
    }

    const enrolled = site.enrolled + count;

    if (enrolled > site.eligible) {
      throw new Error(
        "Enrollment cannot exceed eligible patients",
      );
    }

    const updatedSite = {
      ...site,
      enrolled,
    };

    const updates = Object.fromEntries(
      currentSites.map((item) => [
        item.id,
        item.id === siteId
          ? enrolled
          : item.enrolled,
      ]),
    );

    localStorage.setItem(
      SITES_KEY,
      JSON.stringify(updates),
    );

    return updatedSite;
  });