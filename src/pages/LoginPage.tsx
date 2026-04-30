import { useState, FormEvent } from "react";
import LogoIcon from "../components/LogoIcon";
import EmailInput from "../components/EmailInput";
import PasswordInput from "../components/PasswordInput";

function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log("Login attempt:", { email, password });
  };

  return (
    <div className="grid-bg min-h-screen flex items-center justify-center p-4 relative overflow-hidden">
      <div className="purple-glow"></div>

      <div className="relative z-10 w-full max-w-md">
        <div className="flex flex-col items-center mb-6">
          <div className="w-12 h-12 bg-violet-600 rounded-xl flex items-center justify-center mb-5 shadow-md">
            <LogoIcon />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Login to Back Office
          </h1>
          <p className="text-sm text-gray-500">
            Enter your credentials to access your account
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="bg-white rounded-2xl shadow-sm p-6 mb-5 space-y-4">
            <EmailInput value={email} onChange={setEmail} />
            <PasswordInput value={password} onChange={setPassword} />
          </div>

          <button
            type="submit"
            className="w-full bg-violet-600 hover:bg-violet-700 text-white font-medium py-3 rounded-lg transition-colors text-sm shadow-sm"
          >
            Login
          </button>
        </form>
      </div>
    </div>
  );
}

export default LoginPage;
