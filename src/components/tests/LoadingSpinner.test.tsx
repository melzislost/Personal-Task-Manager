import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import LoadingSpinner from "../LoadingSpinner";

describe("LoadingSpinner", () => {
  it("displays the loading message", () => {
    render(<LoadingSpinner message="Loading tasks..." />);

    expect(screen.getByText("Loading tasks...")).toBeInTheDocument();
  });
});
