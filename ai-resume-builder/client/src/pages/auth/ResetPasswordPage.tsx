import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { useState } from "react";
import { FileText, CheckCircle2 } from "lucide-react";
import { Input } from "../../components/ui/Input";
import { Button } from "../../components/ui/Button";
import { authService } from "../../services/authService";

const schema = z.object({ password: z.string().min(8, "Password must be at least 8 characters") });
type FormData = z.infer<typeof schema>;

export default function ResetPasswordPage() {
  const [searchParams] = useSearchParams();
  const token = searchParams.get("token") || "";
  const navigate = useNavigate();
  const [done, setDone] = useState(false);
  const [serverError, setServerError] = useState("");
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({ resolver: zodResolver(schema) });

  const onSubmit = async (data: FormData) => {
    setServerError("");
    try {
      await authService.resetPassword(token, data.password);
      setDone(true);
      setTimeout(() => navigate("/login"), 2000);
    } catch (err: any) {
      setServerError(err?.response?.data?.message || "This reset link is invalid or has expired.");
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-surface px-4 dark:bg-slate-950">
      <div className="w-full max-w-md">
        <Link to="/" className="mb-8 flex items-center justify-center gap-2 text-lg font-bold text-slate-900 dark:text-white">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-secondary text-white">
            <FileText className="h-4 w-4" />
          </span>
          ResumeAI
        </Link>
        <div className="card">
          {!token ? (
            <p className="text-sm text-red-500">This reset link is missing a token. Please request a new one.</p>
          ) : done ? (
            <div className="text-center">
              <CheckCircle2 className="mx-auto mb-3 h-10 w-10 text-green-500" />
              <h1 className="mb-1 text-xl font-bold text-slate-900 dark:text-white">Password updated</h1>
              <p className="text-sm text-slate-500 dark:text-slate-400">Redirecting you to login…</p>
            </div>
          ) : (
            <>
              <h1 className="mb-1 text-xl font-bold text-slate-900 dark:text-white">Set a new password</h1>
              <p className="mb-6 text-sm text-slate-500 dark:text-slate-400">Choose a new password for your account.</p>
              {serverError && (
                <div className="mb-4 rounded-lg bg-red-50 px-3.5 py-2.5 text-sm text-red-600 dark:bg-red-900/20 dark:text-red-400">
                  {serverError}
                </div>
              )}
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                <Input label="New Password" type="password" placeholder="At least 8 characters" error={errors.password?.message} {...register("password")} />
                <Button type="submit" isLoading={isSubmitting} className="w-full">
                  Reset Password
                </Button>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
