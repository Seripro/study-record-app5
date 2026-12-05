import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router";
import { authClient } from "../lib/auth-client";

function AuthPage({ mode }: { mode: "login" | "signup" }) {
  const isSignup = mode === "signup";
  const label = isSignup ? "新規登録" : "ログイン";
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    setIsSubmitting(true);

    try {
      const result = isSignup
        ? await authClient.signUp.email({ name, email, password })
        : await authClient.signIn.email({ email, password });

      if (result.error) {
        setError(result.error.message || `${label}に失敗しました`);
        return;
      }

      navigate("/", { replace: true });
    } catch {
      setError(`${label}に失敗しました。時間をおいて再度お試しください`);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div>
      <h1>{label}</h1>
      <form onSubmit={handleSubmit}>
        {isSignup && (
          <div>
            <label>
              名前
              <input
                autoComplete="name"
                value={name}
                onChange={(event) => setName(event.target.value)}
                required
              />
            </label>
          </div>
        )}
        <div>
          <label>
            メールアドレス
            <input
              type="email"
              autoComplete="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />
          </label>
        </div>
        <div>
          <label>
            パスワード
            <input
              type="password"
              autoComplete={isSignup ? "new-password" : "current-password"}
              minLength={isSignup ? 8 : undefined}
              maxLength={isSignup ? 128 : undefined}
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
            />
          </label>
        </div>
        {error && <p role="alert">{error}</p>}
        <button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "送信中..." : label}
        </button>
      </form>
      <Link to={isSignup ? "/login" : "/signup"}>
        {isSignup ? "ログインはこちら" : "新規登録はこちら"}
      </Link>
    </div>
  );
}

export default AuthPage;
