import { useState, FormEvent } from "react";
import heroSphere from "/assets/hero-sphere.png";
import logo from "/assets/logo.png";

interface LivelyLoginPageProps {
  onLogin: () => void;
}

function LivelyLoginPage({ onLogin }: LivelyLoginPageProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log("Login:", { email, password });
    onLogin();
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center overflow-hidden relative"
      style={{
        background:
          "radial-gradient(ellipse 60% 80% at 0% 50%, #2d1010 0%, #0d0404 60%, #0d0404 100%)",
      }}
    >
      {/* Decorative wire lines top-right */}
      <div className="absolute top-0 right-0 w-64 h-64 opacity-20 pointer-events-none">
        <svg viewBox="0 0 256 256" fill="none" xmlns="http://www.w3.org/2000/svg">
          {Array.from({ length: 12 }).map((_, i) => (
            <line
              key={i}
              x1={256}
              y1={i * 22}
              x2={i * 22}
              y2={0}
              stroke="#ff6030"
              strokeWidth="0.5"
            />
          ))}
        </svg>
      </div>

      <div className="w-full max-w-7xl mx-auto px-10 py-12 flex flex-col lg:flex-row items-center justify-between gap-12">
        {/* ── Left: Form ── */}
        <div className="w-full lg:w-[42%] max-w-sm">
          {/* Logo */}
          <div className="mb-16">
            <img src={logo} alt="Lively" className="h-10 w-auto" />
          </div>

          {/* Heading */}
          <h1 className="text-4xl font-bold text-white leading-tight mb-3">
            <span className="text-orange-500">Sign in</span> to Create Your
            Event
          </h1>
          <p className="text-sm text-gray-500 mb-10">
            Start creating your events for any occasion
          </p>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Email */}
            <div>
              <label className="block text-xs font-medium text-gray-400 mb-2">
                Email Address
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your Email address"
                autoComplete="email"
                className="w-full px-4 py-3 rounded-lg text-sm text-gray-200 placeholder-gray-600 outline-none transition-all"
                style={{
                  background: "rgba(255,255,255,0.04)",
                  border: "1px solid rgba(255,255,255,0.08)",
                }}
                onFocus={(e) =>
                  (e.currentTarget.style.border =
                    "1px solid rgba(255,255,255,0.18)")
                }
                onBlur={(e) =>
                  (e.currentTarget.style.border =
                    "1px solid rgba(255,255,255,0.08)")
                }
              />
            </div>

            {/* Password */}
            <div>
              <label className="block text-xs font-medium text-gray-400 mb-2">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••"
                  autoComplete="current-password"
                  className="w-full px-4 py-3 pr-11 rounded-lg text-sm text-gray-200 placeholder-gray-600 outline-none transition-all"
                  style={{
                    background: "rgba(255,255,255,0.04)",
                    border: "1px solid rgba(255,255,255,0.08)",
                  }}
                  onFocus={(e) =>
                    (e.currentTarget.style.border =
                      "1px solid rgba(255,255,255,0.18)")
                  }
                  onBlur={(e) =>
                    (e.currentTarget.style.border =
                      "1px solid rgba(255,255,255,0.08)")
                  }
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300 transition-colors"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? (
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                  ) : (
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                    </svg>
                  )}
                </button>
              </div>
            </div>

            {/* Forgot password */}
            <div>
              <a
                href="#"
                className="text-sm font-medium"
                style={{ color: "#c0392b" }}
              >
                Forgot password?
              </a>
            </div>

            {/* Submit */}
            <div className="pt-4">
              <button
                type="submit"
                className="w-full py-3 rounded-lg text-white font-semibold text-sm tracking-wide transition-colors"
                style={{ background: "#c0392b" }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.background = "#a93226")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.background = "#c0392b")
                }
              >
                Get Started
              </button>
            </div>
          </form>
        </div>

        {/* ── Right: Hero image ── */}
        <div className="w-full lg:w-[55%] flex justify-end">
          <div className="w-full max-w-xl aspect-square rounded-[36px] overflow-visible relative">
            <img
              src={heroSphere}
              alt="Event visual"
              className="absolute inset-x-0 top-1/2 -translate-y-1/2 w-[140%] h-auto max-h-full object-cover rounded-[36px] shadow-2xl"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default LivelyLoginPage;
