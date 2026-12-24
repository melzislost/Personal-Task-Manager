
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuthStore } from "../store/authStore";
import { authenticateUser } from "../services/authService";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [emailTouched, setEmailTouched] = useState(false);
  const [passwordTouched, setPasswordTouched] = useState(false);

  const login = useAuthStore((state) => state.login);
  const navigate = useNavigate();

  // Validate the email field
  const emailError = !email.trim()
    ? "Email address is required."
    : !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
      ? "Please enter a valid email address."
      : "";

  // Validate the password field
  const passwordError = !password.trim()
    ? "Password is required."
    : password.length < 8
      ? "Password must contain at least 8 characters."
      : "";

  const isFormValid = !emailError && !passwordError;

  const handleSubmit = async (
    event: React.FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();
    setError("");

    setEmailTouched(true);
    setPasswordTouched(true);

    if (!isFormValid) {
      return;
    }

    try {
      const token = await authenticateUser(email, password);

      login(token);
      navigate("/tasks");
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "Login failed. Please try again."
      );
    }
  };

  return (
    <main className="login-container">
      <form
        className="login-form"
        onSubmit={handleSubmit}
        noValidate
      >
        <h1>Welcome to Taskly</h1>
        <p>Log in to manage your tasks.</p>

        <p>
          Demo account: demo@taskly.com
          <br />
          Password: Taskly123!
        </p>

        <label htmlFor="email">Email address</label>
        <input
          id="email"
          type="email"
          value={email}
          onChange={(event) => {
            setEmail(event.target.value);
            setError("");
          }}
          onBlur={() => setEmailTouched(true)}
          placeholder="Enter your email"
          required
          aria-invalid={emailTouched && Boolean(emailError)}
          aria-describedby="email-error"
        />

        {emailTouched && emailError && (
          <p id="email-error" role="alert">
            {emailError}
          </p>
        )}

        <label htmlFor="password">Password</label>
        <input
          id="password"
          type="password"
          value={password}
          onChange={(event) => {
            setPassword(event.target.value);
            setError("");
          }}
          onBlur={() => setPasswordTouched(true)}
          placeholder="Enter your password"
          required
          aria-invalid={passwordTouched && Boolean(passwordError)}
          aria-describedby="password-error"
        />

        {passwordTouched && passwordError && (
          <p id="password-error" role="alert">
            {passwordError}
          </p>
        )}

        {error && <p role="alert">{error}</p>}

        <button type="submit" disabled={!isFormValid}>
          Log In
        </button>
      </form>
    </main>
  );
}
