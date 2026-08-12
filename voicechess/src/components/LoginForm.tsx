import { useState } from "react";
import { useForm } from "react-hook-form";
import type { SubmitHandler } from "react-hook-form";
import { Link } from "react-router-dom";
import { login } from "../api/endpoints/auth";

type LoginFields = {
  email: string;
  password: string;
};

type LoginFormProps = {
  onSwitchToSignUp: () => void;
  onSuccess: () => void;
};

const inputClass =
  "w-full px-4 py-3 rounded-xl bg-[#0C1620] border border-white/10 text-gray-200 placeholder-gray-600 " +
  "focus:outline-none focus:border-[#C9A84C]/60 focus:ring-1 focus:ring-[#C9A84C]/20 " +
  "font-nunito text-sm transition-colors duration-150";

const errorClass = "text-red-400 text-[12px] font-nunito mt-1";

const LoginForm = ({ onSwitchToSignUp, onSuccess }: LoginFormProps) => {
  const [apiError, setApiError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFields>();

  const onSubmit: SubmitHandler<LoginFields> = async (data) => {
    setApiError(null);
    try {
      await login({ email: data.email, password: data.password });
      onSuccess();
    } catch (err: any) {
      setApiError(err.userMessage ?? "Login failed. Please try again.");
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5" noValidate>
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
        <div className="flex items-center justify-between">
          <label className="text-gray-400 text-[12px] font-nunito font-semibold uppercase tracking-widest">
            Password
          </label>
          <Link
            to="/forgot-password"
            className="text-[#C9A84C] text-[12px] font-nunito hover:underline transition-colors duration-150"
          >
            Forgot password?
          </Link>
        </div>
        <input
          {...register("password", {
            required: "Password is required",
            minLength: { value: 8, message: "Password must be at least 8 characters" },
          })}
          type="password"
          placeholder="••••••••"
          autoComplete="current-password"
          className={inputClass}
        />
        {errors.password && <p className={errorClass}>{errors.password.message}</p>}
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
        {isSubmitting ? "Signing in…" : "Sign In →"}
      </button>

      {/* Switch */}
      <p className="text-gray-500 font-nunito text-[13px] text-center">
        Don't have an account?{" "}
        <button
          type="button"
          onClick={onSwitchToSignUp}
          className="text-[#C9A84C] hover:underline transition-colors duration-150 font-semibold"
        >
          Create one
        </button>
      </p>
    </form>
  );
};

export default LoginForm;
