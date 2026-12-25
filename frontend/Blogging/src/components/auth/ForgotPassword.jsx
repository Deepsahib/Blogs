import React, { useState } from "react";
import { resetPasswordService } from "../../services/userService.js";
import toast, { Toaster } from "react-hot-toast";
import { useNavigate } from "react-router-dom";

const ForgotPassword = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();

    if (!email.trim()) {
      toast.error("Please enter your email address");
      return;
    }

    setLoading(true);

    try {
      const response = await resetPasswordService(email.trim());
      toast.success(response?.data?.message || "Password reset instructions sent");
      setEmail("");
    } catch (error) {
      toast.error(
        error?.response?.data?.error ||
          error?.response?.data?.message ||
          "Something went wrong"
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#f7f5f0] px-5 py-12 font-sans text-gray-900">
      <Toaster position="top-right" />

      <div className="w-full max-w-[440px]">
        <div className="mb-9 text-center">
          <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-full bg-[#292823] text-white">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <rect width="18" height="11" x="3" y="11" rx="2" />
              <path d="M7 11V7a5 5 0 0 1 10 0v4" />
              <path d="M12 15v3" />
            </svg>
          </div>

          <h1 className="text-[30px] font-semibold tracking-tight">
            Forgot your password?
          </h1>
          <p className="mx-auto mt-2 max-w-[340px] text-sm leading-6 text-gray-500">
            Enter the email address associated with your account and we&apos;ll
            send you a link to reset your password.
          </p>
        </div>

        <div className="rounded-2xl border border-[#e9e5dc] bg-[#fffefa] p-7 shadow-[0_4px_30px_rgba(54,48,37,0.04)] sm:p-9">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label
                htmlFor="forgot-email"
                className="mb-2 block text-sm font-medium text-gray-700"
              >
                Email address
              </label>
              <input
                id="forgot-email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                type="email"
                required
                autoComplete="email"
                placeholder="name@example.com"
                className="w-full rounded-xl border border-[#e3ded4] bg-white/85 px-4 py-3 text-sm text-gray-900 outline-none transition-all duration-200 placeholder:text-gray-400 hover:border-[#cfc8ba] focus:border-[#9b9589] focus:ring-1 focus:ring-[#9b9589]"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="mt-2 flex w-full items-center justify-center rounded-xl bg-[#292823] px-4 py-3.5 text-sm font-medium text-white transition-all duration-200 hover:bg-[#45433c] active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? "Sending link..." : "Send reset link"}
            </button>
          </form>

          <button
            type="button"
            onClick={() => navigate("/login")}
            className="mt-7 flex w-full items-center justify-center gap-2 text-sm font-semibold text-gray-700 transition-colors hover:text-gray-900"
          >
            <span aria-hidden="true">←</span>
            Back to sign in
          </button>
        </div>

        <p className="mt-8 text-center text-xs text-gray-400">
          © 2026. All rights reserved.
        </p>
      </div>
    </div>
  );
};

export default ForgotPassword;
