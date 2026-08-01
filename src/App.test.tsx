import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { App } from "./App";

describe("App", () => {
  it("renders seeded todos", () => {
    render(<App />);

    expect(screen.getByText("Design review")).toBeInTheDocument();
    expect(screen.getByText("Write release notes")).toBeInTheDocument();
  });

  it("adds a new todo", async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.type(screen.getByLabelText("Todo title"), "Prepare demo script");
    await user.click(screen.getByRole("button", { name: /add/i }));

    expect(screen.getByText("Prepare demo script")).toBeInTheDocument();
  });

  it("filters completed todos", async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole("button", { name: "completed" }));

    expect(screen.getByText("Archive old QA report")).toBeInTheDocument();
    expect(screen.queryByText("Design review")).not.toBeInTheDocument();
  });

  it("shows a csv export button", () => {
    render(<App />);

    expect(screen.getByRole("button", { name: /export csv/i })).toBeInTheDocument();
  });
});

