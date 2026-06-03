import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { useActor } from "@caffeineai/core-infrastructure";
import { useNavigate } from "@tanstack/react-router";
import {
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Eye,
  EyeOff,
  KeyRound,
  Mail,
  User,
} from "lucide-react";
import { useEffect, useState } from "react";
import { createActor } from "../backend";
import { useUser } from "../contexts/UserContext";

// ─── Types ────────────────────────────────────────────────────────────────────

type Section = "profile" | "password";

// ─── Helpers ──────────────────────────────────────────────────────────────────

function validateEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function PasswordInput({
  id,
  value,
  onChange,
  placeholder,
  ocid,
}: {
  id: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  ocid: string;
}) {
  const [show, setShow] = useState(false);
  return (
    <div className="relative">
      <Input
        id={id}
        data-ocid={ocid}
        type={show ? "text" : "password"}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder ?? "••••••••"}
        className="pr-10"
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
  );
}

function SuccessBanner({ message }: { message: string }) {
  return (
    <div
      data-ocid="settings.success_state"
      className="flex items-center gap-2 rounded-lg bg-primary/10 border border-primary/20 px-4 py-3 text-sm text-primary font-medium"
    >
      <CheckCircle2 size={16} className="shrink-0" />
      {message}
    </div>
  );
}

function ErrorBanner({ message }: { message: string }) {
  return (
    <div
      data-ocid="settings.error_state"
      className="rounded-lg bg-destructive/10 border border-destructive/20 px-4 py-3 text-sm text-destructive font-medium"
    >
      {message}
    </div>
  );
}

// ─── Section: Profile Info ─────────────────────────────────────────────────────

function ProfileInfoSection() {
  const { token, name, email, updateProfile } = useUser();
  const { actor, isFetching: actorLoading } = useActor(createActor);

  const [formName, setFormName] = useState(name);
  const [formEmail, setFormEmail] = useState(email);
  const [errors, setErrors] = useState<{ name?: string; email?: string }>({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [apiError, setApiError] = useState("");

  // Sync when context loads
  useEffect(() => {
    setFormName(name);
    setFormEmail(email);
  }, [name, email]);

  function validate() {
    const errs: { name?: string; email?: string } = {};
    if (!formName.trim()) errs.name = "Name is required.";
    if (!formEmail.trim()) errs.email = "Email is required.";
    else if (!validateEmail(formEmail)) errs.email = "Enter a valid email.";
    return errs;
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;
    if (!actor || !token) {
      setApiError(
        actorLoading
          ? "Service is starting up. Please wait and try again."
          : "Not connected. Please refresh.",
      );
      return;
    }
    setLoading(true);
    setApiError("");
    setSuccess(false);
    try {
      const newEmail = formEmail !== email ? formEmail : null;
      const result = await actor.updateUserProfile(token, formName, newEmail);
      if (result.__kind__ === "err") {
        setApiError(result.err);
      } else {
        updateProfile(formName, formEmail);
        setSuccess(true);
        setTimeout(() => setSuccess(false), 4000);
      }
    } catch (err) {
      console.error("[ProfileSettings] handleSave error:", err);
      const msg = err instanceof Error ? err.message : null;
      setApiError(
        msg && msg.length < 200
          ? msg
          : "Something went wrong. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <form
      data-ocid="settings.profile.form"
      onSubmit={handleSave}
      className="space-y-5"
    >
      {success && <SuccessBanner message="Profile updated successfully." />}
      {apiError && <ErrorBanner message={apiError} />}

      <div className="space-y-1.5">
        <Label htmlFor="prof-name" className="text-sm font-medium">
          Full Name
        </Label>
        <Input
          id="prof-name"
          data-ocid="settings.profile.name_input"
          value={formName}
          onChange={(e) => {
            setFormName(e.target.value);
            if (errors.name) setErrors((p) => ({ ...p, name: undefined }));
          }}
          placeholder="Your full name"
          className={errors.name ? "border-destructive" : ""}
        />
        {errors.name && (
          <p
            data-ocid="settings.profile.name.field_error"
            className="text-destructive text-xs"
          >
            {errors.name}
          </p>
        )}
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="prof-email" className="text-sm font-medium">
          Email Address
        </Label>
        <Input
          id="prof-email"
          data-ocid="settings.profile.email_input"
          type="email"
          value={formEmail}
          onChange={(e) => {
            setFormEmail(e.target.value);
            if (errors.email) setErrors((p) => ({ ...p, email: undefined }));
          }}
          placeholder="you@example.com"
          className={errors.email ? "border-destructive" : ""}
        />
        {errors.email && (
          <p
            data-ocid="settings.profile.email.field_error"
            className="text-destructive text-xs"
          >
            {errors.email}
          </p>
        )}
      </div>

      <Button
        type="submit"
        data-ocid="settings.profile.save_button"
        disabled={loading || actorLoading}
        className="bg-primary text-primary-foreground hover:bg-primary/90 font-semibold transition-smooth"
      >
        {actorLoading ? "Loading…" : loading ? "Saving…" : "Save Changes"}
      </Button>
    </form>
  );
}

// ─── Section: Change Password ──────────────────────────────────────────────────

function ChangePasswordSection() {
  const { token } = useUser();
  const { actor, isFetching: actorLoading } = useActor(createActor);

  const [current, setCurrent] = useState("");
  const [next, setNext] = useState("");
  const [confirm, setConfirm] = useState("");
  const [errors, setErrors] = useState<{
    current?: string;
    next?: string;
    confirm?: string;
  }>({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [apiError, setApiError] = useState("");

  function validate() {
    const errs: { current?: string; next?: string; confirm?: string } = {};
    if (!current) errs.current = "Current password is required.";
    if (!next) errs.next = "New password is required.";
    else if (next.length < 8)
      errs.next = "New password must be at least 8 characters.";
    if (!confirm) errs.confirm = "Please confirm your new password.";
    else if (next !== confirm) errs.confirm = "Passwords do not match.";
    return errs;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;
    if (!actor || !token) {
      setApiError(
        actorLoading
          ? "Service is starting up. Please wait and try again."
          : "Not connected. Please refresh.",
      );
      return;
    }
    setLoading(true);
    setApiError("");
    setSuccess(false);
    try {
      const result = await actor.changePassword(token, current, next);
      if (result.__kind__ === "err") {
        // Surface clear message for wrong current password
        if (
          result.err.toLowerCase().includes("incorrect") ||
          result.err.toLowerCase().includes("wrong") ||
          result.err.toLowerCase().includes("invalid")
        ) {
          setErrors((p) => ({
            ...p,
            current: "Current password is incorrect.",
          }));
        } else {
          setApiError(result.err);
        }
      } else {
        setSuccess(true);
        setCurrent("");
        setNext("");
        setConfirm("");
        setTimeout(() => setSuccess(false), 4000);
      }
    } catch (err) {
      console.error("[ProfileSettings] handleSubmit error:", err);
      const msg = err instanceof Error ? err.message : null;
      setApiError(
        msg && msg.length < 200
          ? msg
          : "Something went wrong. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <form
      data-ocid="settings.password.form"
      onSubmit={handleSubmit}
      className="space-y-5"
    >
      {success && <SuccessBanner message="Password changed successfully." />}
      {apiError && <ErrorBanner message={apiError} />}

      <div className="space-y-1.5">
        <Label htmlFor="pwd-current" className="text-sm font-medium">
          Current Password
        </Label>
        <PasswordInput
          id="pwd-current"
          value={current}
          onChange={(v) => {
            setCurrent(v);
            if (errors.current)
              setErrors((p) => ({ ...p, current: undefined }));
          }}
          ocid="settings.password.current_input"
        />
        {errors.current && (
          <p
            data-ocid="settings.password.current.field_error"
            className="text-destructive text-xs"
          >
            {errors.current}
          </p>
        )}
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="pwd-new" className="text-sm font-medium">
          New Password
        </Label>
        <PasswordInput
          id="pwd-new"
          value={next}
          onChange={(v) => {
            setNext(v);
            if (errors.next) setErrors((p) => ({ ...p, next: undefined }));
          }}
          placeholder="At least 8 characters"
          ocid="settings.password.new_input"
        />
        {errors.next && (
          <p
            data-ocid="settings.password.new.field_error"
            className="text-destructive text-xs"
          >
            {errors.next}
          </p>
        )}
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="pwd-confirm" className="text-sm font-medium">
          Confirm New Password
        </Label>
        <PasswordInput
          id="pwd-confirm"
          value={confirm}
          onChange={(v) => {
            setConfirm(v);
            if (errors.confirm)
              setErrors((p) => ({ ...p, confirm: undefined }));
          }}
          ocid="settings.password.confirm_input"
        />
        {errors.confirm && (
          <p
            data-ocid="settings.password.confirm.field_error"
            className="text-destructive text-xs"
          >
            {errors.confirm}
          </p>
        )}
      </div>

      <Button
        type="submit"
        data-ocid="settings.password.submit_button"
        disabled={loading || actorLoading}
        className="bg-primary text-primary-foreground hover:bg-primary/90 font-semibold transition-smooth"
      >
        {actorLoading ? "Loading…" : loading ? "Updating…" : "Update Password"}
      </Button>
    </form>
  );
}

// ─── Collapsible Card ──────────────────────────────────────────────────────────

function SettingsCard({
  id,
  icon: Icon,
  title,
  subtitle,
  expanded,
  onToggle,
  children,
}: {
  id: string;
  icon: React.ComponentType<{ size?: number; className?: string }>;
  title: string;
  subtitle: string;
  expanded: boolean;
  onToggle: () => void;
  children: React.ReactNode;
}) {
  return (
    <div
      data-ocid={`settings.${id}.card`}
      className="bg-card border border-border rounded-2xl shadow-sm overflow-hidden"
    >
      <button
        type="button"
        data-ocid={`settings.${id}.toggle`}
        onClick={onToggle}
        className="w-full flex items-center justify-between px-6 py-5 text-left hover:bg-muted/40 transition-colors duration-200"
        aria-expanded={expanded}
      >
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
            <Icon size={18} className="text-primary" />
          </div>
          <div>
            <p className="font-display font-semibold text-sm text-foreground">
              {title}
            </p>
            <p className="text-xs text-muted-foreground mt-0.5">{subtitle}</p>
          </div>
        </div>
        {expanded ? (
          <ChevronUp size={16} className="text-muted-foreground shrink-0" />
        ) : (
          <ChevronDown size={16} className="text-muted-foreground shrink-0" />
        )}
      </button>
      {expanded && (
        <>
          <Separator />
          <div className="px-6 py-6">{children}</div>
        </>
      )}
    </div>
  );
}

// ─── Page ──────────────────────────────────────────────────────────────────────

export default function ProfileSettings() {
  const { isLoggedIn, isAuthLoading, name } = useUser();
  const navigate = useNavigate();
  const [open, setOpen] = useState<Section>("profile");

  useEffect(() => {
    if (!isAuthLoading && !isLoggedIn) {
      navigate({ to: "/auth" });
    }
  }, [isAuthLoading, isLoggedIn, navigate]);

  if (isAuthLoading) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center bg-background">
        <div className="flex flex-col items-center gap-3">
          <div className="w-8 h-8 rounded-full border-2 border-primary border-t-transparent animate-spin" />
          <p className="text-sm text-muted-foreground">Loading your account…</p>
        </div>
      </div>
    );
  }

  if (!isLoggedIn) return null;

  function toggle(s: Section) {
    setOpen(s);
  }

  return (
    <div
      data-ocid="settings.page"
      className="min-h-[80vh] bg-background py-12 px-4"
    >
      <div className="max-w-2xl mx-auto">
        {/* Page header */}
        <div className="mb-8">
          <div className="flex items-center gap-2 text-xs text-muted-foreground mb-3">
            <a href="/" className="hover:text-foreground transition-colors">
              Home
            </a>
            <span>/</span>
            <span className="text-foreground font-medium">
              Account Settings
            </span>
          </div>
          <h1 className="font-display font-bold text-2xl text-foreground tracking-tight">
            Account Settings
          </h1>
          <p className="text-muted-foreground text-sm mt-1">
            Manage your profile, security, and password for{" "}
            <span className="font-medium text-foreground">
              {name || "your account"}
            </span>
          </p>
        </div>

        {/* Cards */}
        <div className="space-y-4">
          <SettingsCard
            id="profile"
            icon={User}
            title="Profile Information"
            subtitle="Update your name and email address"
            expanded={open === "profile"}
            onToggle={() => toggle("profile")}
          >
            <ProfileInfoSection />
          </SettingsCard>

          <SettingsCard
            id="password"
            icon={KeyRound}
            title="Change Password"
            subtitle="Update your current account password"
            expanded={open === "password"}
            onToggle={() => toggle("password")}
          >
            <ChangePasswordSection />
          </SettingsCard>
        </div>

        {/* Footer note */}
        <div className="mt-8 text-center">
          <p className="text-xs text-muted-foreground flex items-center justify-center gap-1.5">
            <Mail size={12} />
            Need help? Contact us on{" "}
            <a
              href="https://www.instagram.com/midn8.accessories/"
              target="_blank"
              rel="noreferrer"
              className="text-primary hover:underline"
            >
              Instagram
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
