
"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, Loader2 } from "lucide-react";
import { SiGoogle } from "@icons-pack/react-simple-icons";

import { signIn } from "@/lib/auth-client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";

function Login() {
  const router = useRouter();

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleLogin = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    try {
      setLoading(true);

      const { error } = await signIn.email({
        email: formData.email,
        password: formData.password,
        callbackURL: "/",
      });

      if (error) {
        toast.error(error.message || "Invalid email or password.");
        return;
      }

      toast.success("Logged in successfully!");

      setFormData({
        email: "",
        password: "",
      });

      setShowPassword(false);

      router.push("/");
      router.refresh();
    } catch {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    try {
        await signIn.social({
            provider: "google",
            callbackURL: "/",
        });
    } catch {
        toast.error("Google login failed. Please try again.");
    }
  };

  return (
    <div className="flex min-h-[85vh] items-center justify-center bg-background px-5 py-12">
      <div className="w-full max-w-md rounded-2xl border border-border bg-card p-6 shadow-xl shadow-purple-500/5 sm:p-8">

        {/* Header */}
        <div className="mb-8 text-center">
          <h1 className="mt-5 text-2xl font-bold text-foreground">
            Welcome Back!
          </h1>

          <p className="mt-2 text-sm text-muted-foreground">
            Sign in to continue your creative journey with StudioSpace.
          </p>
        </div>

        {/* Login Form */}
        <form onSubmit={handleLogin} className="space-y-5">
          <div className="space-y-2">
            <Label htmlFor="email">Email Address</Label>

            <Input
              id="email"
              name="email"
              type="email"
              placeholder="Enter your email address"
              value={formData.email}
              onChange={(event) =>
                setFormData({ ...formData, email: event.target.value })
              }
              className="h-11 bg-background border-muted-foreground/50"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="password">Password</Label>

            <div className="relative">
              <Input
                id="password"
                name="password"
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                value={formData.password}
                onChange={(event) =>
                  setFormData({ ...formData, password: event.target.value })
                }
                className="h-11 bg-background pr-11 border-muted-foreground/50"
                required
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          <Button
            type="submit"
            disabled={loading}
            className="h-11 w-full bg-purple-600 font-semibold text-white hover:bg-purple-700 hover:cursor-pointer"
          >
            {loading ? (
              <>
                <Loader2 className="mr-2 animate-spin" size={18} />
                Signing In...
              </>
            ) : (
              "Sign In"
            )}
          </Button>
        </form>

        {/* Register Link */}
        <p className="mt-7 text-center text-sm text-muted-foreground">
          {"Don't"} have an account?
          <Link
            href="/register"
            className="font-semibold text-purple-500 transition hover:text-purple-400"
          >
            Create Account!
          </Link>
        </p>

        {/* Divider */}
        <div className="my-6 flex items-center gap-4">
          <div className="h-px flex-1 bg-border" />
          <span className="text-xs text-muted-foreground">OR</span>
          <div className="h-px flex-1 bg-border" />
        </div>

        {/* Google Login */}
        <Button
          type="button"
          variant="outline"
          className="h-11 w-full gap-3 hover:cursor-pointer"
          onClick={handleGoogleLogin}
        >
          <SiGoogle size={20} />
          Continue with Google
        </Button>

        {/* Terms */}
        <p className="mt-5 text-center text-xs leading-5 text-muted-foreground">
          By signing in, you agree to our{" "}
          <Link href="/terms" className="text-purple-500 hover:underline">
            Terms of Service
          </Link>{" "}
          and{" "}
          <Link
            href="/privacy-policy"
            className="text-purple-500 hover:underline"
          >
            Privacy Policy
          </Link>.
        </p>
      </div>
    </div>
  );
}

export default Login;
