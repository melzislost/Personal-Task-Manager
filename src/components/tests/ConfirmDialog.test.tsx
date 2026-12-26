
import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import ConfirmDialog from "../ConfirmDialog";

describe("ConfirmDialog", () => {
  it("displays the title and message", () => {
    render(
      <ConfirmDialog
        title="Delete Task"
        message="Are you sure you want to delete this task?"
        onConfirm={() => {}}
        onCancel={() => {}}
      />
    );

    expect(screen.getByText("Delete Task")).toBeInTheDocument();

    expect(
      screen.getByText("Are you sure you want to delete this task?")
    ).toBeInTheDocument();
  });

  it("calls onConfirm when the Confirm button is clicked", () => {
    const onConfirm = vi.fn();

    render(
      <ConfirmDialog
        title="Delete Task"
        message="Are you sure?"
        onConfirm={onConfirm}
        onCancel={() => {}}
      />
    );

    fireEvent.click(screen.getByRole("button", { name: "Confirm" }));

    expect(onConfirm).toHaveBeenCalledTimes(1);
  });

  it("calls onCancel when the Cancel button is clicked", () => {
    const onCancel = vi.fn();

    render(
      <ConfirmDialog
        title="Delete Task"
        message="Are you sure?"
        onConfirm={() => {}}
        onCancel={onCancel}
      />
    );

    fireEvent.click(screen.getByRole("button", { name: "Cancel" }));

    expect(onCancel).toHaveBeenCalledTimes(1);
  });
});
