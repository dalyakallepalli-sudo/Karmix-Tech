import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Link } from "react-router-dom";
import { useState } from "react";
import { FileText, CheckCircle2 } from "lucide-react";
import { Input } from "../../components/ui/Input";
import { Button } from "../../components/ui/Button";
import { authService } from "../../services/authService";

const schema = z.object({ email: z.string().email("Enter a valid email") });
type FormData = z.infer<typeof schema>;

export default function ForgotPasswordPage() {
  const [sent, setSent] = useState(false);
  const [serverError, setServerError] = useState("");
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({ resolver: zodResolver(schema) });

  const onSubmit = async (data: FormData) => {
    setServerError("");
    try {
      await authService.forgotPassword(data.email);
      setSent(true);
    } catch (err: any) {
      setServerError(err?.response?.data?.message || "Something went wrong. Please try again.");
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
          {sent ? (
            <div className="text-center">
              <CheckCircle2 className="mx-auto mb-3 h-10 w-10 text-green-500" />
              <h1 className="mb-1 text-xl font-bold text-slate-900 dark:text-white">Check your email</h1>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                If an account exists for that email, we've sent a password reset link. It expires in 1 hour.
              </p>
            </div>
          ) : (
            <>
              <h1 className="mb-1 text-xl font-bold text-slate-900 dark:text-white">Reset your password</h1>
              <p className="mb-6 text-sm text-slate-500 dark:text-slate-400">
                Enter your email and we'll send you a link to reset your password.
              </p>
              {serverError && (
                <div className="mb-4 rounded-lg bg-red-50 px-3.5 py-2.5 text-sm text-red-600 dark:bg-red-900/20 dark:text-red-400">
                  {serverError}
                </div>
              )}
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                <Input label="Email" type="email" placeholder="you@example.com" error={errors.email?.message} {...register("email")} />
                <Button type="submit" isLoading={isSubmitting} className="w-full">
                  Send Reset Link
                </Button>
              </form>
            </>
          )}
          <p className="mt-6 text-center text-sm text-slate-500 dark:text-slate-400">
            <Link to="/login" className="font-semibold text-primary hover:underline">
              Back to login
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
