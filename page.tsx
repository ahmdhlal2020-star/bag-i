"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const [role, setRole] = useState<"owner" | "team">("team");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");

    const res = await fetch("/api/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ role, password }),
    });

    const data = await res.json();
    setLoading(false);

    if (data.success) {
      router.push(role === "owner" ? "/owner" : "/team");
      router.refresh();
    } else {
      setError(data.message || "كلمة السر غلط");
    }
  }

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <div style={styles.logo}>👜</div>
        <h1 style={styles.title}>جرد الشنط</h1>
        <p style={styles.subtitle}>Bags Inventory</p>

        {/* Role selector */}
        <div style={styles.roleRow}>
          <button
            style={{ ...styles.roleBtn, ...(role === "team" ? styles.roleBtnActive : {}) }}
            onClick={() => setRole("team")}
            type="button"
          >
            👥 التيم
          </button>
          <button
            style={{ ...styles.roleBtn, ...(role === "owner" ? styles.roleBtnOwner : {}) }}
            onClick={() => setRole("owner")}
            type="button"
          >
            👑 الأونر
          </button>
        </div>

        <form onSubmit={handleLogin} style={styles.form}>
          <input
            type="password"
            placeholder={role === "owner" ? "باسورد الأونر" : "باسورد التيم"}
            value={password}
            onChange={e => setPassword(e.target.value)}
            style={styles.input}
            required
            autoComplete="current-password"
          />
          {error && <p style={styles.error}>{error}</p>}
          <button type="submit" style={styles.btn} disabled={loading}>
            {loading ? "جاري الدخول..." : "دخول →"}
          </button>
        </form>
      </div>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  page: {
    minHeight: "100vh",
    background: "var(--dark)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "20px",
  },
  card: {
    background: "var(--cream)",
    borderRadius: "24px",
    padding: "40px 32px",
    width: "100%",
    maxWidth: "380px",
    textAlign: "center",
    boxShadow: "0 20px 60px rgba(0,0,0,0.4)",
  },
  logo: { fontSize: "3.5rem", marginBottom: "12px" },
  title: { fontSize: "1.8rem", fontWeight: 900, color: "var(--dark)" },
  subtitle: { color: "var(--brown)", fontSize: "0.9rem", marginBottom: "28px" },
  roleRow: { display: "flex", gap: "10px", marginBottom: "20px" },
  roleBtn: {
    flex: 1, padding: "12px", border: "2px solid var(--sand)",
    borderRadius: "12px", background: "white", fontSize: "0.95rem",
    fontFamily: "'Cairo', sans-serif", fontWeight: 600, transition: "all 0.2s",
  },
  roleBtnActive: {
    background: "var(--dark)", color: "var(--accent)", borderColor: "var(--dark)",
  },
  roleBtnOwner: {
    background: "var(--brown)", color: "white", borderColor: "var(--brown)",
  },
  form: { display: "flex", flexDirection: "column", gap: "14px" },
  input: {
    padding: "14px 16px", border: "2px solid var(--sand)", borderRadius: "12px",
    fontSize: "1rem", background: "var(--cream)", color: "var(--dark)", width: "100%",
  },
  btn: {
    padding: "14px", background: "var(--dark)", color: "var(--accent)",
    border: "none", borderRadius: "12px", fontSize: "1.05rem", fontWeight: 700,
    transition: "all 0.2s",
  },
  error: { color: "var(--danger)", fontSize: "0.9rem", fontWeight: 600 },
};
