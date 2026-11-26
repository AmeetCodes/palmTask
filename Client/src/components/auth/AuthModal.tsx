import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { api } from "../../services/api";
import type { User } from "../../types/chat";
import { MessageSquare, ArrowRight, Eye, EyeOff } from "lucide-react";

interface AuthModalProps {
  onSuccess: (token: string, user: User) => void;
}

interface AuthFormValues {
  name: string;
  email: string;
  password: string;
}

export const AuthModal: React.FC<AuthModalProps> = ({ onSuccess }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const { register, handleSubmit, reset, formState: { errors } } = useForm<AuthFormValues>({
    defaultValues: { name: "", email: "", password: "" },
  });

  const onSubmit = async (values: AuthFormValues) => {
    setError(null);
    setLoading(true);

    try {
      if (isLogin) {
        const data = await api.login(values.email, values.password);
        onSuccess(data.token, data.user);
      } else {
        await api.register(values.name, values.email, values.password);
        const data = await api.login(values.email, values.password);
        onSuccess(data.token, data.user);
      }
    } catch (err: any) {
      setError(err.message || "Authentication failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/80 p-4 backdrop-blur-sm select-none">
      <div className="w-full max-w-md overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900 shadow-2xl">
        <div className="bg-zinc-950 p-6 border-b border-zinc-800 text-center">
          <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-600 text-white shadow-sm">
            <MessageSquare className="h-6 w-6" />
          </div>
          <h2 className="text-xl font-bold text-zinc-100 tracking-tight">PalmTask Live Chat</h2>
          <p className="mt-1 text-xs text-zinc-400">Real-time socket messaging with Mongo persistence</p>
        </div>

        <div className="p-6">
          {error && (
            <div className="mb-4 rounded-lg border border-rose-500/30 bg-rose-500/10 p-3 text-xs text-rose-300">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-3.5">
            {!isLogin && (
              <div>
                <label className="mb-1 block text-xs font-semibold text-zinc-300">Full Name</label>
                <input
                  type="text"
                  {...register("name", { required: true, minLength: 2 })}
                  placeholder="e.g. Alice Smith"
                  className="w-full rounded-lg border border-zinc-800 bg-zinc-950 px-3.5 py-2.5 text-xs text-zinc-100 placeholder-zinc-500 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500/40"
                />
                {errors.name && (
                  <p className="mt-1 text-xs text-rose-500">Full Name is required</p>
                )}
              </div>
            )}

            <div>
              <label className="mb-1 block text-xs font-semibold text-zinc-300">Email Address</label>
              <input
                type="email"
                {...register("email", { required: true })}
                placeholder="user@palmtask.com"
                className="w-full rounded-lg border border-zinc-800 bg-zinc-950 px-3.5 py-2.5 text-xs text-zinc-100 placeholder-zinc-500 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500/40"
              />
              {errors.email && (
                <p className="mt-1 text-xs text-rose-500">Email Address is required</p>
              )}
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-zinc-300">Password</label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  {...register("password", { required: true, minLength: 8 })}
                  placeholder="••••••••"
                  className="w-full rounded-lg border border-zinc-800 bg-zinc-950 pl-3.5 pr-10 py-2.5 text-xs text-zinc-100 placeholder-zinc-500 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500/40"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-200 transition focus:outline-none"
                  title={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
              {errors.password && (
                <p className="mt-1 text-xs text-rose-500">Password is required</p>
              )}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="mt-2 flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 py-2.5 text-xs font-bold text-white transition hover:bg-blue-500 active:scale-95 disabled:opacity-50"
            >
              {loading ? (
                <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
              ) : (
                <>
                  <span>{isLogin ? "Sign In" : "Create Account"}</span>
                  <ArrowRight className="h-4 w-4" />
                </>
              )}
            </button>
          </form>

          <div className="mt-4 text-center">
            <button
              type="button"
              onClick={() => {
                setIsLogin(!isLogin);
                reset({ name: "", email: "", password: "" });
                setError(null);
              }}
              className="text-xs text-zinc-400 hover:text-blue-400 font-medium transition"
            >
              {isLogin ? "Need an account? Register here" : "Already registered? Sign in"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
