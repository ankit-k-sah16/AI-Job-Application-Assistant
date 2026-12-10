import { QueryClient } from "@tanstack/react-query";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { afterEach, describe, expect, it, vi } from "vitest";

import { AppRoutes } from "@/app/App";
import { AppProviders } from "@/app/providers";

function renderApp(initialEntries: string[] = ["/"]) {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: { retry: false },
    },
  });

  return render(
    <AppProviders queryClient={queryClient}>
      <MemoryRouter initialEntries={initialEntries}>
        <AppRoutes />
      </MemoryRouter>
    </AppProviders>,
  );
}

describe("ApplyAI Milestone 1 Shell", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("renders landing page and displays live healthy backend status", async () => {
    const fetchMock = vi.spyOn(globalThis, "fetch").mockImplementation((input) => {
      const url = typeof input === "string" ? input : input instanceof Request ? input.url : "";
      if (url.endsWith("/health")) {
        return Promise.resolve(
          new Response(
            JSON.stringify({
              status: "ok",
              service: "ApplyAI",
              version: "0.1.0",
              environment: "development",
              timestamp: "2026-12-02T12:00:00Z",
            }),
            { status: 200, headers: { "Content-Type": "application/json" } },
          ),
        );
      }
      return Promise.resolve(
        new Response(
          JSON.stringify({
            status: "ready",
            database: "connected",
            timestamp: "2026-12-02T12:00:00Z",
          }),
          { status: 200, headers: { "Content-Type": "application/json" } },
        ),
      );
    });

    renderApp(["/"]);

    expect(
      screen.getByRole("heading", { name: /ApplyAI — Evidence-Based AI Career Assistant/i }),
    ).toBeInTheDocument();

    await waitFor(() => {
      expect(screen.getByText(/Online \(development\)/i)).toBeInTheDocument();
      expect(screen.getByText(/Connected/i)).toBeInTheDocument();
    });

    expect(fetchMock).toHaveBeenCalledTimes(2);
  });

  it("shows explicit error states when backend and database are unreachable", async () => {
    const fetchMock = vi
      .spyOn(globalThis, "fetch")
      .mockRejectedValue(new TypeError("Failed to fetch"));

    renderApp(["/status"]);

    expect(screen.getByRole("heading", { name: /System Status/i })).toBeInTheDocument();

    await waitFor(() => {
      expect(screen.getByText(/Unreachable/i)).toBeInTheDocument();
      expect(screen.getByText(/Check failed/i)).toBeInTheDocument();
    });

    const user = userEvent.setup();
    await user.click(screen.getByRole("button", { name: /Refresh check/i }));

    await waitFor(() => {
      expect(fetchMock).toHaveBeenCalledTimes(4);
    });
  });
});
