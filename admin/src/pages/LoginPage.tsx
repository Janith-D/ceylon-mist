import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Lock, Mail, ArrowRight } from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("admin@ceylonmist.lk");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      await login(email, password);
      navigate("/");
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Login failed");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0F2419] p-4">
      <div className="w-full max-w-md rounded-3xl bg-white p-8 sm:p-10 shadow-2xl border border-white/10">
        <div className="flex flex-col items-center text-center mb-8">
          <img
            src="/logo.png"
            alt="Prem City Tour Logo"
            className="h-24 w-auto object-contain mb-4"
          />
          <h1 className="text-2xl font-bold text-[#0F2419]">
            Tea Factory Tours
          </h1>
          <p className="text-xs uppercase tracking-[0.2em] text-[#C2EA56] font-semibold mt-1">
            Nuwaraeliya • CMS Admin
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-[#4C5B52] mb-2">
              Email Address
            </label>
            <div className="relative">
              <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#C2EA56]" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-xl border border-[#DDD7CC] bg-[#FAF9F6] pl-10 pr-4 py-3 text-sm focus:border-[#0F2419] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-[#4C5B52] mb-2">
              Password
            </label>
            <div className="relative">
              <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#C2EA56]" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter admin password"
                className="w-full rounded-xl border border-[#DDD7CC] bg-[#FAF9F6] pl-10 pr-4 py-3 text-sm focus:border-[#0F2419] focus:outline-none"
              />
            </div>
          </div>

          {error && (
            <div className="rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-xs font-medium text-red-700">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="flex w-full items-center justify-center gap-2 rounded-full bg-[#0F2419] px-6 py-3.5 text-sm font-semibold text-white hover:bg-[#183526] disabled:opacity-60 transition-colors"
          >
            {submitting ? "Signing in..." : "Sign In to Admin"}
            <ArrowRight className="h-4 w-4" />
          </button>
        </form>
      </div>
    </div>
  );
}
