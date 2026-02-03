"use client";

import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import { useState } from "react";

const INITIAL_FORM = {
  email: "",
  password: "",
};

export default function LoginPage() {
  const router = useRouter();
  const { signIn } = useAuth();
  const [form, setForm] = useState(INITIAL_FORM);
  const [status, setStatus] = useState("idle");
  const [message, setMessage] = useState("");

  const isSubmitting = status === "loading";
  const isSuccess = status === "success";

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setStatus("loading");
    setMessage("");

    try {
      await signIn({
        email: form.email,
        password: form.password,
      });

      setStatus("success");
      setMessage("Bienvenido de vuelta, redirigiéndote...");

      setTimeout(() => {
        router.push("/");
      }, 800);
    } catch (error) {
      setStatus("error");
      setMessage(error.message || "No pudimos iniciar sesión.");
    }
  };

  return (
    <main className="page">
      <section>
        <h2>Acceder</h2>
        <form autoComplete="off" onSubmit={handleSubmit}>
          <div className="fields">
            <div className="formControl">
              <label htmlFor="email">E-mail:</label>
              <div className="inputWraper">
                <input
                  id="email"
                  type="email"
                  name="email"
                  autoFocus
                  required
                  placeholder="player@gamor.gg"
                  value={form.email}
                  onChange={handleChange}
                  disabled={isSubmitting}
                />
              </div>
            </div>
            <div className="formControl">
              <label htmlFor="password">Contraseña:</label>
              <div className="inputWraper">
                <input
                  id="password"
                  name="password"
                  type="password"
                  required
                  minLength={6}
                  maxLength={32}
                  placeholder="********"
                  value={form.password}
                  onChange={handleChange}
                  disabled={isSubmitting}
                />
              </div>
            </div>
          </div>

          {message && (
            <p
              className={`formMessage ${isSuccess ? "formMessage--success" : "formMessage--error"}`}
              role="status"
              aria-live="polite"
            >
              {message}
            </p>
          )}

          <div className="formControl">
            <button
              className="btn btn-primary"
              type="submit"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Ingresando..." : "Entrar"}
            </button>
          </div>
        </form>
      </section>
    </main>
  );
}
