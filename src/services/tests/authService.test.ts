import { describe, it, expect } from "vitest";
import { authenticateUser } from "../authService";

describe("authenticateUser", () => {
  it("returns a token for valid credentials", async () => {
    const token = await authenticateUser(
      "demo@taskly.com",
      "Taskly123!"
    );

    expect(token).toBe("taskly-demo-token");
  });

  it("rejects an incorrect email address", async () => {
    await expect(
      authenticateUser("wrong@example.com", "Taskly123!")
    ).rejects.toThrow("Invalid email or password.");
  });

  it("rejects an incorrect password", async () => {
    await expect(
      authenticateUser("demo@taskly.com", "wrongpassword")
    ).rejects.toThrow("Invalid email or password.");
  });
});
