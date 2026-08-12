import { useState } from "react";
import { useForm } from "react-hook-form";
import type { SubmitHandler } from "react-hook-form";
import { signUp } from "../api/endpoints/auth";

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
