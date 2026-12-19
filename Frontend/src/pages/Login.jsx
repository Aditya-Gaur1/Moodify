
import { useState } from "react";
import { Link } from "react-router";

import {
  ArrowRight,
  ArrowUpLeft,
  Camera,
  BrainCircuit,
  Music2,
  UserRound,
  LockKeyhole,
  Eye,
  EyeOff,
  Sparkles,
} from "lucide-react";

function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    setMessage(
      "Login form validated! Backend authentication will be connected next."
    );

    setMessageType("success");
  };

  const inputStyle =
    "w-full bg-[#262624] border border-beige/10 rounded-xl py-3.5 pl-11 pr-12 text-beige text-sm placeholder:text-beige/25 outline-none focus:border-blue transition-all duration-300";

  return (
    <main className="min-h-screen bg-charcoal text-beige relative overflow-hidden">

      {/* Background Glow */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-blue/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-10 py-7">

        {/* Header */}
        <header className="flex justify-between items-center">

          <Link to="/" className="font-heading text-3xl font-bold">
            moodify<span className="text-blue">.</span>
          </Link>

          <div className="flex items-center gap-2 text-sm">
            <span className="text-beige/50 hidden sm:block">
              New to Moodify?
            </span>

            <Link
              to="/signup"
              className="text-beige hover:text-blue transition font-semibold"
            >
              Create account
            </Link>
          </div>

        </header>


        {/* Main Content */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center max-w-6xl mx-auto py-14 lg:py-24">

          {/* LEFT SIDE */}
          <div className="max-w-xl">

            <Link
              to="/"
              className="inline-flex items-center gap-2 text-xs text-beige/40 hover:text-blue transition mb-12"
            >
              <ArrowUpLeft size={15} />
              Back to homepage
            </Link>

            <p className="text-blue text-xs tracking-[0.25em] font-semibold mb-6">
              GOOD TO HAVE YOU BACK
            </p>

            <h1 className="font-heading text-5xl sm:text-6xl md:text-7xl font-bold leading-[1.05]">

              YOUR MUSIC.

              <span className="block font-display italic font-normal mt-2">
                Your moments.
              </span>

              <span className="block mt-2">
                CONTINUE.
              </span>

            </h1>

            <p className="text-beige/50 text-base leading-relaxed max-w-md mt-8">
              Pick up where you left off.
              Revisit your favorite tracks and discover
              music that connects with your moments.
            </p>


            {/* Mini Process */}
            <div className="flex items-center gap-5 mt-12">

              {[
                { icon: Camera, label: "Face" },
                { icon: BrainCircuit, label: "Mood" },
                { icon: Music2, label: "Music" },
              ].map((item, index) => {
                const Icon = item.icon;

                return (
                  <div key={item.label} className="flex items-center gap-5">

                    <div className="flex flex-col items-center gap-2">

                      <div className="w-12 h-12 rounded-xl moodify-glass flex items-center justify-center">
                        <Icon size={21} className="text-beige" />
                      </div>

                      <span className="text-xs text-beige/50">
                        {item.label}
                      </span>

                    </div>

                    {index !== 2 && (
                      <ArrowRight size={16} className="text-blue mb-5" />
                    )}

                  </div>
                );
              })}

            </div>

            <div className="flex items-center gap-2 mt-12 text-xs text-beige/30">
              <Sparkles size={14} className="text-blue" />
              Every moment deserves its own soundtrack.
            </div>

          </div>


          {/* RIGHT SIDE - LOGIN FORM */}
          <div className="relative">

            <div className="absolute -inset-2 border border-blue/20 rounded-[2rem]" />

            <div className="relative moodify-glass rounded-3xl p-7 sm:p-9 border border-blue/30">

              {/* Form Heading */}
              <div className="mb-9">

                <p className="text-blue text-xs tracking-[0.2em] font-semibold mb-4">
                  WELCOME BACK
                </p>

                <h2 className="font-heading text-3xl font-bold">
                  Sign in to Moodify
                </h2>

                <p className="text-sm text-beige/45 mt-3">
                  Your next musical discovery awaits.
                </p>

              </div>


              {/* Login Form */}
              <form onSubmit={handleSubmit} className="space-y-6">

                {/* Username or Email */}
                <div>

                  <label
                    htmlFor="identifier"
                    className="block text-sm text-beige/70 mb-2"
                  >
                    Username or email
                  </label>

                  <div className="relative">

                    <UserRound
                      size={18}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-beige/35"
                    />

                    <input
                      id="identifier"
                      name="identifier"
                      type="text"
                      placeholder="Enter username or email"
                      autoComplete="username"
                      required
                      className={inputStyle}
                    />

                  </div>

                </div>


                {/* Password */}
                <div>

                  <label
                    htmlFor="password"
                    className="block text-sm text-beige/70 mb-2"
                  >
                    Password
                  </label>

                  <div className="relative">

                    <LockKeyhole
                      size={18}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-beige/35"
                    />

                    <input
                      id="password"
                      name="password"
                      type={showPassword ? "text" : "password"}
                      placeholder="Enter your password"
                      autoComplete="current-password"
                      required
                      minLength={8}
                      className={inputStyle}
                    />

                    <button
                      type="button"
                      aria-label={showPassword ? "Hide password" : "Show password"}
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-beige/40 hover:text-blue transition"
                    >
                      {showPassword ? (
                        <EyeOff size={18} />
                      ) : (
                        <Eye size={18} />
                      )}
                    </button>

                  </div>

                </div>


                {/* Remember Me */}
                <div className="flex items-center">

                  <label className="flex items-center gap-3 cursor-pointer">

                    <input
                      type="checkbox"
                      checked={rememberMe}
                      onChange={(e) => setRememberMe(e.target.checked)}
                      className="w-4 h-4 accent-[#2F6BFF] cursor-pointer"
                    />

                    <span className="text-xs text-beige/50">
                      Remember me
                    </span>

                  </label>

                </div>


                {/* Validation Message */}
                {message && (
                  <div
                    role="status"
                    aria-live="polite"
                    className={`p-3 rounded-xl text-sm border ${
                      messageType === "error"
                        ? "border-red-500/30 bg-red-500/10 text-red-300"
                        : "border-blue/30 bg-blue/10 text-beige"
                    }`}
                  >
                    {message}
                  </div>
                )}


                {/* Submit Button */}
                <button
                  type="submit"
                  className="w-full bg-beige text-charcoal rounded-full py-4 flex items-center justify-center gap-3 font-semibold text-sm hover:scale-[1.02] hover:shadow-lg hover:shadow-black/20 transition-all duration-300"
                >
                  Sign in
                  <ArrowRight size={18} />
                </button>

              </form>


              {/* Bottom Signup */}
              <div className="border-t border-blue/15 mt-9 pt-7 text-center">

                <p className="text-sm text-beige/45">
                  Don't have an account?

                  <Link
                    to="/signup"
                    className="text-beige font-semibold hover:text-blue ml-2 transition"
                  >
                    Create account
                  </Link>

                </p>

              </div>

            </div>

          </div>

        </div>


        {/* Bottom Note */}
        <div className="border-t border-blue/15 pt-6 flex justify-between items-center">

          <p className="text-xs text-beige/30">
            © {new Date().getFullYear()} Moodify
          </p>

          <p className="font-display italic text-lg text-beige/50">
            Face. Expression. Music.
          </p>

        </div>

      </div>

    </main>
  );
}

export default Login;
