import { Globe, Lock, Mail, ShieldCheck } from "lucide-react";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";

const ADMIN_EMAIL = "consultinganddesigns@gmail.com";
const ADMIN_PASSWORD = "Admin@Portal2024";

export default function AdminLoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setTimeout(() => {
      if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
        localStorage.setItem("adminSession", "true");
        localStorage.setItem("adminEmail", ADMIN_EMAIL);
        navigate("/admin/dashboard");
      } else {
        setError("Invalid email or password");
      }
      setLoading(false);
    }, 600);
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center px-4"
      style={{
        background:
          "linear-gradient(135deg, #0f2d5e 0%, #1E5AA8 60%, #2a6bc4 100%)",
      }}
    >
      <div className="w-full max-w-md">
        {/* Logo area */}
        <div className="text-center mb-8">
          <img
            src="/assets/cd-019d5e30-ec31-76ac-a315-093618a05e52.png"
            alt="Consulting and Designs Logo"
            className="h-16 w-auto object-contain mx-auto mb-4"
          />
          <h2 className="text-white text-xl font-bold tracking-wide">
            CONSULTING &amp; DESIGNS
          </h2>
          <p className="text-blue-200 text-sm">Global Business Portal</p>
        </div>

        {/* Card */}
        <div className="bg-white rounded-2xl shadow-2xl p-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-[#1E5AA8] rounded-full flex items-center justify-center flex-shrink-0">
              <ShieldCheck className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900">Admin Portal</h1>
              <p className="text-xs text-gray-500">Authorized personnel only</p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <Label
                htmlFor="admin-email"
                className="text-gray-700 font-medium"
              >
                Email Address
              </Label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <Input
                  id="admin-email"
                  type="email"
                  placeholder="consultinganddesigns@gmail.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="pl-10 border-gray-300 focus:border-[#1E5AA8] focus:ring-[#1E5AA8]"
                  required
                  data-ocid="admin_login.email_input"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <Label
                htmlFor="admin-password"
                className="text-gray-700 font-medium"
              >
                Password
              </Label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <Input
                  id="admin-password"
                  type="password"
                  placeholder="Enter admin password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="pl-10 border-gray-300 focus:border-[#1E5AA8] focus:ring-[#1E5AA8]"
                  required
                  data-ocid="admin_login.password_input"
                />
              </div>
            </div>

            {error && (
              <div
                className="text-red-600 text-sm bg-red-50 border border-red-200 rounded-lg px-3 py-2"
                data-ocid="admin_login.error_state"
              >
                {error}
              </div>
            )}

            <Button
              type="submit"
              disabled={loading}
              className="w-full h-11 text-base font-semibold mt-2"
              style={{ background: loading ? "#aaa" : "#1E5AA8" }}
              data-ocid="admin_login.submit_button"
            >
              {loading ? "Authenticating..." : "Sign In to Admin Panel"}
            </Button>
          </form>

          <div className="mt-5 text-center border-t border-gray-100 pt-4">
            <Link
              to="/"
              className="text-sm text-[#1E5AA8] hover:underline inline-flex items-center gap-1"
            >
              <Globe className="w-3.5 h-3.5" />
              Back to Portal Home
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
