import { Globe, LogIn } from "lucide-react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import { Button } from "../components/ui/button";
import { useInternetIdentity } from "../hooks/useInternetIdentity";

export default function LoginPage() {
  const { login, isLoggingIn } = useInternetIdentity();
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="flex items-center justify-center py-20 px-4">
        <div className="bg-white rounded-2xl shadow-lg p-10 w-full max-w-md text-center">
          <div className="w-16 h-16 bg-[#1E5AA8] rounded-full flex items-center justify-center mx-auto mb-6">
            <Globe className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">
            Welcome Back
          </h1>
          <p className="text-gray-500 mb-8">
            Login with Internet Identity to access your dashboard
          </p>
          <Button
            onClick={login}
            disabled={isLoggingIn}
            className="w-full bg-[#1E5AA8] hover:bg-[#1a4f9a] text-white py-3 h-auto text-base font-semibold"
          >
            <LogIn className="w-5 h-5 mr-2" />
            {isLoggingIn ? "Connecting..." : "Login with Internet Identity"}
          </Button>
          <p className="mt-6 text-sm text-gray-500">
            Don't have an account?{" "}
            <button
              type="button"
              onClick={() => navigate("/register")}
              className="text-[#1E5AA8] font-medium hover:underline"
            >
              Register here
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}
