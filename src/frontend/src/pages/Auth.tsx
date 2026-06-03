import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useActor } from "@caffeineai/core-infrastructure";
import { useNavigate, useParams } from "@tanstack/react-router";
import { Eye, EyeOff } from "lucide-react";
import { useState } from "react";
import { createActor } from "../backend";
import { useUser } from "../contexts/UserContext";

type Mode = "login" | "signup";

interface FormErrors {
  name?: string;
  email?: string;
  password?: string;
  general?: string;
}

interface ForgotErrors {
  oldPassword?: string;
  newPassword?: string;
  confirmPassword?: string;
  general?: string;
}

function PasswordField({
  id,
  ocid,
  placeholder,
  value,
  onChange,
  error,
}: {
  id: string;
  ocid: string;
  placeholder?: string;
  value: string;
  onChange: (v: string) => void;
  error?: string;
}) {
  const [show, setShow] = useState(false);
  return (
    <div>
      <div className="relative">
        <Input
          id={id}
          data-ocid={ocid}
          type={show ? "text" : "password"}
          placeholder={placeholder ?? "••••••••"}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={`pr-10 ${error ? "border-destructive focus-visible:ring-destructive" : ""}`}
        />
        <button
          type="button"
          onClick={() => setShow((s) => !s)}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
          aria-label={show ? "Hide password" : "Show password"}
        >
          {show ? <EyeOff size={15} /> : <Eye size={15} />}
        </button>
      </div>
      {error && <p className="text-destructive text-xs mt-1">{error}</p>}
    </div>
  );
}

export default function Auth() {
  const navigate = useNavigate();
  const params = useParams({ strict: false }) as { mode?: string };
  const [mode, setMode] = useState<Mode>(
    params.mode === "signup" ? "signup" : "login",
  );
  const [showForgot, setShowForgot] = useState(false);

  const { login, token } = useUser();
  const { actor, isFetching: actorLoading } = useActor(createActor);

  // Auth form state
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [loading, setLoading] = useState(false);

  // Forgot password state — direct old/new password form
  const [forgotOldPassword, setForgotOldPassword] = useState("");
  const [forgotNewPassword, setForgotNewPassword] = useState("");
  const [forgotConfirmPassword, setForgotConfirmPassword] = useState("");
  const [forgotErrors, setForgotErrors] = useState<ForgotErrors>({});
  const [forgotLoading, setForgotLoading] = useState(false);
  const [forgotSuccess, setForgotSuccess] = useState(false);

  function validate(): FormErrors {
    const errs: FormErrors = {};
    if (mode === "signup" && !name.trim()) errs.name = "Full name is required.";
    if (!email.trim()) {
      errs.email = "Email is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errs.email = "Enter a valid email address.";
    }
    if (!password.trim()) {
      errs.password = "Password is required.";
    } else if (password.length < 6) {
      errs.password = "Password must be at least 6 characters.";
    }
    return errs;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;
    if (actorLoading) {
      setErrors({
        general: "Service is starting up. Please wait a moment and try again.",
      });
      return;
    }
    if (!actor) {
      setErrors({ general: "Service unavailable. Please refresh the page." });
      return;
    }

    setLoading(true);
    try {
      if (mode === "signup") {
        const result = await actor.registerUser(
          name.trim(),
          email.trim().toLowerCase(),
          password,
        );
        if (result.__kind__ === "err") {
          setErrors({ general: result.err });
        } else {
          const { token: tok, userName, userEmail } = result.ok;
          // New accounts are never admin — skip checkAdminToken
          login(tok, userName, userEmail, false);
          navigate({ to: "/" });
        }
      } else {
        const result = await actor.loginUser(
          email.trim().toLowerCase(),
          password,
        );
        if (result.__kind__ === "err") {
          setErrors({ general: result.err });
        } else {
          const { token: tok, userName, userEmail } = result.ok;
          // Determine admin status from backend — never from email comparison
          let isAdmin = false;
          try {
            isAdmin = await actor.checkAdminToken(tok);
          } catch {
            // Non-critical: default to false if check fails
          }
          login(tok, userName, userEmail, isAdmin);
          navigate({ to: isAdmin ? "/admin" : "/" });
        }
      }
    } catch (err) {
      console.error("[Auth] handleSubmit error:", err);
      const msg = err instanceof Error ? err.message : null;
      setErrors({
        general:
          msg && msg.length < 200
            ? msg
            : "Something went wrong. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  }

  function validateForgot(): ForgotErrors {
    const errs: ForgotErrors = {};
    if (!forgotOldPassword) errs.oldPassword = "Old password is required.";
    if (!forgotNewPassword) {
      errs.newPassword = "New password is required.";
    } else if (forgotNewPassword.length < 6) {
      errs.newPassword = "Password must be at least 6 characters.";
    }
    if (!forgotConfirmPassword) {
      errs.confirmPassword = "Please confirm your new password.";
    } else if (forgotNewPassword !== forgotConfirmPassword) {
      errs.confirmPassword = "Passwords do not match.";
    }
    return errs;
  }

  async function handleForgotSubmit(e: React.FormEvent) {
    e.preventDefault();
    const errs = validateForgot();
    setForgotErrors(errs);
    if (Object.keys(errs).length > 0) return;

    if (!actor) {
      setForgotErrors({
        general: "Service unavailable. Please refresh the page.",
      });
      return;
    }
    if (actorLoading) {
      setForgotErrors({
        general: "Service is starting up. Please wait a moment and try again.",
      });
      return;
    }
    if (!token) {
      setForgotErrors({
        general:
          "You must be logged in to change your password. Please log in first.",
      });
      return;
    }

    setForgotLoading(true);
    try {
      const result = await actor.changePassword(
        token,
        forgotOldPassword,
        forgotNewPassword,
      );
      if (result.__kind__ === "err") {
        const msg = result.err.toLowerCase();
        if (
          msg.includes("incorrect") ||
          msg.includes("wrong") ||
          msg.includes("invalid")
        ) {
          setForgotErrors({ oldPassword: "Old password is incorrect." });
        } else {
          setForgotErrors({ general: result.err });
        }
      } else {
        setForgotSuccess(true);
        setForgotErrors({});
      }
    } catch (err) {
      console.error("[Auth] handleForgotSubmit error:", err);
      const msg = err instanceof Error ? err.message : null;
      setForgotErrors({
        general:
          msg && msg.length < 200
            ? msg
            : "Something went wrong. Please try again.",
      });
    } finally {
      setForgotLoading(false);
    }
  }

  function openForgot() {
    setShowForgot(true);
    setForgotOldPassword("");
    setForgotNewPassword("");
    setForgotConfirmPassword("");
    setForgotErrors({});
    setForgotSuccess(false);
  }

  function switchMode(next: Mode) {
    setMode(next);
    setErrors({});
    setName("");
    setEmail("");
    setPassword("");
    setShowForgot(false);
  }

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-16 bg-background">
      <div className="w-full max-w-md">
        {/* Brand */}
        <div className="text-center mb-10">
          <span className="font-display font-bold text-2xl tracking-tight text-foreground">
            EL<span className="text-primary"> ROYAULT</span>
          </span>
          <p className="text-muted-foreground text-sm mt-2">
            Elevate Your Style. Define Your Night.
          </p>
        </div>

        {/* Card */}
        <div
          data-ocid="auth.card"
          className="bg-card border border-border rounded-2xl shadow-sm px-8 py-10"
        >
          {showForgot ? (
            /* ── Reset Password ── */
            <div>
              <button
                type="button"
                onClick={() => setShowForgot(false)}
                className="text-xs text-muted-foreground hover:text-foreground transition-colors duration-200 mb-6 flex items-center gap-1"
                data-ocid="auth.forgot.back_button"
              >
                ← Back to login
              </button>
              <h2 className="font-display font-semibold text-lg text-foreground mb-1">
                Reset Password
              </h2>

              {forgotSuccess ? (
                <div
                  data-ocid="auth.forgot.success_state"
                  className="flex flex-col items-center gap-3 py-8 text-center"
                >
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary text-xl">
                    ✓
                  </div>
                  <p className="font-display font-semibold text-foreground">
                    Password updated!
                  </p>
                  <p className="text-muted-foreground text-sm">
                    Your password has been changed successfully.
                  </p>
                  <Button
                    type="button"
                    onClick={() => {
                      setShowForgot(false);
                      setMode("login");
                    }}
                    data-ocid="auth.forgot.go_to_login_button"
                    className="mt-2 bg-primary text-primary-foreground hover:bg-primary/90 font-semibold"
                  >
                    Go to Login
                  </Button>
                </div>
              ) : (
                <div>
                  <p className="text-sm text-muted-foreground mb-6">
                    Enter your old password and choose a new one to update your
                    account.
                  </p>
                  <form
                    onSubmit={handleForgotSubmit}
                    noValidate
                    className="space-y-4"
                    data-ocid="auth.forgot.form"
                  >
                    <div className="space-y-1.5">
                      <Label
                        htmlFor="forgot-old-pwd"
                        className="text-sm font-medium"
                      >
                        Old Password
                      </Label>
                      <PasswordField
                        id="forgot-old-pwd"
                        ocid="auth.forgot.old_password_input"
                        value={forgotOldPassword}
                        onChange={(v) => {
                          setForgotOldPassword(v);
                          if (forgotErrors.oldPassword)
                            setForgotErrors((p) => ({
                              ...p,
                              oldPassword: undefined,
                            }));
                        }}
                        error={forgotErrors.oldPassword}
                      />
                    </div>

                    <div className="space-y-1.5">
                      <Label
                        htmlFor="forgot-new-pwd"
                        className="text-sm font-medium"
                      >
                        New Password
                      </Label>
                      <PasswordField
                        id="forgot-new-pwd"
                        ocid="auth.forgot.new_password_input"
                        placeholder="At least 6 characters"
                        value={forgotNewPassword}
                        onChange={(v) => {
                          setForgotNewPassword(v);
                          if (forgotErrors.newPassword)
                            setForgotErrors((p) => ({
                              ...p,
                              newPassword: undefined,
                            }));
                        }}
                        error={forgotErrors.newPassword}
                      />
                    </div>

                    <div className="space-y-1.5">
                      <Label
                        htmlFor="forgot-confirm-pwd"
                        className="text-sm font-medium"
                      >
                        Confirm New Password
                      </Label>
                      <PasswordField
                        id="forgot-confirm-pwd"
                        ocid="auth.forgot.confirm_password_input"
                        value={forgotConfirmPassword}
                        onChange={(v) => {
                          setForgotConfirmPassword(v);
                          if (forgotErrors.confirmPassword)
                            setForgotErrors((p) => ({
                              ...p,
                              confirmPassword: undefined,
                            }));
                        }}
                        error={forgotErrors.confirmPassword}
                      />
                    </div>

                    {forgotErrors.general && (
                      <p
                        data-ocid="auth.forgot.error_state"
                        className="text-destructive text-sm bg-destructive/10 rounded-lg px-3 py-2"
                      >
                        {forgotErrors.general}
                      </p>
                    )}

                    <Button
                      type="submit"
                      data-ocid="auth.forgot.submit_button"
                      disabled={forgotLoading || actorLoading}
                      className="w-full bg-primary text-primary-foreground hover:bg-primary/90 font-semibold"
                    >
                      {actorLoading
                        ? "Loading…"
                        : forgotLoading
                          ? "Updating…"
                          : "Update Password"}
                    </Button>
                  </form>
                </div>
              )}
            </div>
          ) : (
            /* ── Auth Tabs ── */
            <>
              <div className="flex mb-8 rounded-xl bg-muted p-1 gap-1">
                <button
                  type="button"
                  data-ocid="auth.login_tab"
                  onClick={() => switchMode("login")}
                  className={`flex-1 py-2 text-sm font-medium rounded-lg transition-smooth ${
                    mode === "login"
                      ? "bg-card text-foreground shadow-sm"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  Log In
                </button>
                <button
                  type="button"
                  data-ocid="auth.signup_tab"
                  onClick={() => switchMode("signup")}
                  className={`flex-1 py-2 text-sm font-medium rounded-lg transition-smooth ${
                    mode === "signup"
                      ? "bg-card text-foreground shadow-sm"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  Sign Up
                </button>
              </div>

              <form
                data-ocid="auth.form"
                onSubmit={handleSubmit}
                noValidate
                className="space-y-5"
              >
                {mode === "signup" && (
                  <div className="space-y-1.5">
                    <Label htmlFor="name" className="text-sm font-medium">
                      Full Name
                    </Label>
                    <Input
                      id="name"
                      data-ocid="auth.name_input"
                      type="text"
                      placeholder="Alex Rivera"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (errors.name)
                          setErrors((p) => ({ ...p, name: undefined }));
                      }}
                      className={
                        errors.name
                          ? "border-destructive focus-visible:ring-destructive"
                          : ""
                      }
                    />
                    {errors.name && (
                      <p
                        data-ocid="auth.name.field_error"
                        className="text-destructive text-xs"
                      >
                        {errors.name}
                      </p>
                    )}
                  </div>
                )}

                <div className="space-y-1.5">
                  <Label htmlFor="email" className="text-sm font-medium">
                    Email
                  </Label>
                  <Input
                    id="email"
                    data-ocid="auth.email_input"
                    type="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (errors.email)
                        setErrors((p) => ({ ...p, email: undefined }));
                    }}
                    className={
                      errors.email
                        ? "border-destructive focus-visible:ring-destructive"
                        : ""
                    }
                  />
                  {errors.email && (
                    <p
                      data-ocid="auth.email.field_error"
                      className="text-destructive text-xs"
                    >
                      {errors.email}
                    </p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="password" className="text-sm font-medium">
                      Password
                    </Label>
                    {mode === "login" && (
                      <button
                        type="button"
                        onClick={openForgot}
                        className="text-xs text-primary hover:underline"
                        data-ocid="auth.forgot_password_link"
                      >
                        Forgot password?
                      </button>
                    )}
                  </div>
                  <Input
                    id="password"
                    data-ocid="auth.password_input"
                    type="password"
                    placeholder={
                      mode === "signup" ? "At least 6 characters" : "••••••••"
                    }
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      if (errors.password)
                        setErrors((p) => ({ ...p, password: undefined }));
                    }}
                    className={
                      errors.password
                        ? "border-destructive focus-visible:ring-destructive"
                        : ""
                    }
                  />
                  {errors.password && (
                    <p
                      data-ocid="auth.password.field_error"
                      className="text-destructive text-xs"
                    >
                      {errors.password}
                    </p>
                  )}
                </div>

                {errors.general && (
                  <p
                    data-ocid="auth.error_state"
                    className="text-destructive text-sm bg-destructive/10 rounded-lg px-3 py-2"
                  >
                    {errors.general}
                  </p>
                )}

                <Button
                  type="submit"
                  data-ocid="auth.submit_button"
                  disabled={loading || actorLoading}
                  className="w-full bg-primary text-primary-foreground hover:bg-primary/90 font-semibold transition-smooth"
                >
                  {actorLoading
                    ? "Loading…"
                    : loading
                      ? mode === "login"
                        ? "Logging in…"
                        : "Creating account…"
                      : mode === "login"
                        ? "Log In"
                        : "Create Account"}
                </Button>
              </form>
            </>
          )}
        </div>

        {/* Switch link */}
        {!showForgot && (
          <p className="text-center text-sm text-muted-foreground mt-6">
            {mode === "login" ? (
              <>
                Don&apos;t have an account?{" "}
                <button
                  type="button"
                  data-ocid="auth.switch_to_signup_link"
                  onClick={() => switchMode("signup")}
                  className="text-primary font-medium hover:underline"
                >
                  Sign up
                </button>
              </>
            ) : (
              <>
                Already have an account?{" "}
                <button
                  type="button"
                  data-ocid="auth.switch_to_login_link"
                  onClick={() => switchMode("login")}
                  className="text-primary font-medium hover:underline"
                >
                  Log in
                </button>
              </>
            )}
          </p>
        )}

        {/* Back to home */}
        <div className="text-center mt-4">
          <button
            type="button"
            data-ocid="auth.back_home_link"
            onClick={() => navigate({ to: "/" })}
            className="text-xs text-muted-foreground hover:text-foreground transition-smooth"
          >
            ← Back to store
          </button>
        </div>
      </div>
    </div>
  );
}
