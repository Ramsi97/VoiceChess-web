import { useState } from "react";
import { useForm } from "react-hook-form";
import type { SubmitHandler } from "react-hook-form";
import { useAuth } from "../auth/useAuth";

type SignUpFields = {
  username: string;
  email: string;
  password: string;
  confirmPassword: string;
};

type SignUpFormProps = {
  onSwitchToLogin: () => void;
  onSuccess: () => void;
};

const inputClass =
  "w-full px-4 py-3 rounded-xl bg-[#0C1620] border border-white/10 text-gray-200 placeholder-gray-600 " +
  "focus:outline-none focus:border-[#C9A84C]/60 focus:ring-1 focus:ring-[#C9A84C]/20 " +
  "font-nunito text-sm transition-colors duration-150";

const errorClass = "text-red-400 text-[12px] font-nunito mt-1";

const SignUpForm = ({ onSwitchToLogin, onSuccess }: SignUpFormProps) => {
  const { signUp } = useAuth();
  const [apiError, setApiError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<SignUpFields>();

  const passwordValue = watch("password");

  const onSubmit: SubmitHandler<SignUpFields> = async (data) => {
    setApiError(null);
    try {
      await signUp({ username: data.username, email: data.email, password: data.password });
      onSuccess();
    } catch (err: any) {
      setApiError(err.userMessage ?? "Sign up failed. Please try again.");
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4" noValidate>

      {/* ── Social Sign-Up ── */}
      <div className="flex flex-col gap-3">
        {/* Google */}
        <button
          type="button"
          className="flex items-center justify-center gap-3 w-full px-4 py-2.5 rounded-xl
            border border-white/10 bg-white/[0.04] text-gray-200 text-[13px] font-nunito font-medium
            hover:bg-white/[0.08] hover:border-white/20 active:scale-95
            transition-all duration-200 cursor-pointer"
        >
          <svg className="w-[18px] h-[18px] flex-shrink-0" viewBox="0 0 24 24">
            <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
            <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
            <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"/>
            <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
          </svg>
          Continue with Google
        </button>

        {/* GitHub + Discord side by side */}
        <div className="grid grid-cols-2 gap-3">
          {/* GitHub */}
          <button
            type="button"
            className="flex items-center justify-center gap-2.5 px-4 py-2.5 rounded-xl
              border border-white/10 bg-white/[0.04] text-gray-200 text-[13px] font-nunito font-medium
              hover:bg-white/[0.08] hover:border-white/20 active:scale-95
              transition-all duration-200 cursor-pointer"
          >
            <svg className="w-[17px] h-[17px] flex-shrink-0 fill-gray-200" viewBox="0 0 24 24">
              <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
            </svg>
            GitHub
          </button>

          {/* Discord */}
          <button
            type="button"
            className="flex items-center justify-center gap-2.5 px-4 py-2.5 rounded-xl
              border border-white/10 bg-white/[0.04] text-gray-200 text-[13px] font-nunito font-medium
              hover:bg-white/[0.08] hover:border-white/20 active:scale-95
              transition-all duration-200 cursor-pointer"
          >
            <svg className="w-[17px] h-[17px] flex-shrink-0" viewBox="0 0 24 24" fill="#5865F2">
              <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057c.002.022.015.043.03.056a19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z"/>
            </svg>
            Discord
          </button>
        </div>

        {/* Apple */}
        <button
          type="button"
          className="flex items-center justify-center gap-3 w-full px-4 py-2.5 rounded-xl
            border border-white/10 bg-white/[0.04] text-gray-200 text-[13px] font-nunito font-medium
            hover:bg-white/[0.08] hover:border-white/20 active:scale-95
            transition-all duration-200 cursor-pointer"
        >
          <svg className="w-[17px] h-[17px] flex-shrink-0 fill-gray-200" viewBox="0 0 24 24">
            <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
          </svg>
          Continue with Apple
        </button>
      </div>

      {/* ── Divider ── */}
      <div className="flex items-center gap-3">
        <div className="flex-1 h-px bg-white/8" />
        <span className="text-gray-600 text-[11px] font-nunito uppercase tracking-widest">or</span>
        <div className="flex-1 h-px bg-white/8" />
      </div>

      {/* Username */}
      <div className="flex flex-col gap-1">
        <label className="text-gray-400 text-[12px] font-nunito font-semibold uppercase tracking-widest">
          Username
        </label>
        <input
          {...register("username", {
            required: "Username is required",
            minLength: { value: 3, message: "At least 3 characters" },
            maxLength: { value: 20, message: "At most 20 characters" },
            pattern: {
              value: /^[a-zA-Z0-9_]+$/,
              message: "Letters, numbers, and underscores only",
            },
          })}
          type="text"
          placeholder="KnightOwl42"
          autoComplete="username"
          className={inputClass}
        />
        {errors.username && <p className={errorClass}>{errors.username.message}</p>}
      </div>

      {/* Email */}
      <div className="flex flex-col gap-1">
        <label className="text-gray-400 text-[12px] font-nunito font-semibold uppercase tracking-widest">
          Email
        </label>
        <input
          {...register("email", {
            required: "Email is required",
            pattern: {
              value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
              message: "Enter a valid email address",
            },
          })}
          type="email"
          placeholder="you@example.com"
          autoComplete="email"
          className={inputClass}
        />
        {errors.email && <p className={errorClass}>{errors.email.message}</p>}
      </div>

      {/* Password */}
      <div className="flex flex-col gap-1">
        <label className="text-gray-400 text-[12px] font-nunito font-semibold uppercase tracking-widest">
          Password
        </label>
        <input
          {...register("password", {
            required: "Password is required",
            minLength: { value: 8, message: "At least 8 characters" },
            pattern: {
              value: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).+$/,
              message: "Must include uppercase, lowercase, and a number",
            },
          })}
          type="password"
          placeholder="••••••••"
          autoComplete="new-password"
          className={inputClass}
        />
        {errors.password && <p className={errorClass}>{errors.password.message}</p>}
      </div>

      {/* Confirm Password */}
      <div className="flex flex-col gap-1">
        <label className="text-gray-400 text-[12px] font-nunito font-semibold uppercase tracking-widest">
          Confirm Password
        </label>
        <input
          {...register("confirmPassword", {
            required: "Please confirm your password",
            validate: (value) =>
              value === passwordValue || "Passwords do not match",
          })}
          type="password"
          placeholder="••••••••"
          autoComplete="new-password"
          className={inputClass}
        />
        {errors.confirmPassword && (
          <p className={errorClass}>{errors.confirmPassword.message}</p>
        )}
      </div>

      {/* API-level error */}
      {apiError && (
        <p className="text-red-400 text-[13px] font-nunito text-center -mb-1">
          {apiError}
        </p>
      )}

      {/* Submit */}
      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full bg-[#C9A84C] text-[#1A2B4A] font-bold text-[15px] py-3 rounded-full
          shadow-[0_6px_28px_rgba(201,168,76,0.35)] transition-all duration-200
          hover:scale-[1.02] hover:shadow-[0_8px_36px_rgba(201,168,76,0.55)]
          active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed font-nunito mt-1"
      >
        {isSubmitting ? "Creating account…" : "Create Account →"}
      </button>

      {/* Switch */}
      <p className="text-gray-500 font-nunito text-[13px] text-center">
        Already have an account?{" "}
        <button
          type="button"
          onClick={onSwitchToLogin}
          className="text-[#C9A84C] hover:underline transition-colors duration-150 font-semibold"
        >
          Sign in
        </button>
      </p>
    </form>
  );
};

export default SignUpForm;
