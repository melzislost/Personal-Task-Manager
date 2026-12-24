const DEMO_EMAIL = "demo@taskly.com";
const DEMO_PASSWORD = "Taskly123!";

export async function authenticateUser(
  email: string,
  password: string
): Promise<string> {

  if (
    email.trim().toLowerCase() !== DEMO_EMAIL ||
    password !== DEMO_PASSWORD
  ) {
    throw new Error("Invalid email or password.");
  }

  // Generate a simulated authentication token
  const token = "taskly-demo-token";

  return token;
}
