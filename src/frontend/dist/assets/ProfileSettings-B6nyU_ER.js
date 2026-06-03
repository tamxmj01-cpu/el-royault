import { c as createLucideIcon, D as useUser, f as useNavigate, r as reactExports, j as jsxRuntimeExports, U as User, w as ChevronDown, o as useActor, q as createActor } from "./index-BGnGmJWy.js";
import { B as Button } from "./button-DUPK51sQ.js";
import { I as Input } from "./input-BGVNCLvg.js";
import { L as Label } from "./label-BuClyLfM.js";
import { S as Separator, C as CircleCheck } from "./separator-nZKXPsOn.js";
import { M as Mail } from "./mail-CeF0Ghp5.js";
import { C as ChevronUp } from "./chevron-up-CrWmi_IN.js";
import { E as EyeOff } from "./eye-off-CjbnDN4Y.js";
import { E as Eye } from "./eye-D0L3YzKl.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z",
      key: "1s6t7t"
    }
  ],
  ["circle", { cx: "16.5", cy: "7.5", r: ".5", fill: "currentColor", key: "w0ekpg" }]
];
const KeyRound = createLucideIcon("key-round", __iconNode);
function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}
function PasswordInput({
  id,
  value,
  onChange,
  placeholder,
  ocid
}) {
  const [show, setShow] = reactExports.useState(false);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      Input,
      {
        id,
        "data-ocid": ocid,
        type: show ? "text" : "password",
        value,
        onChange: (e) => onChange(e.target.value),
        placeholder: placeholder ?? "••••••••",
        className: "pr-10"
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "button",
      {
        type: "button",
        onClick: () => setShow((s) => !s),
        className: "absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors",
        "aria-label": show ? "Hide password" : "Show password",
        children: show ? /* @__PURE__ */ jsxRuntimeExports.jsx(EyeOff, { size: 15 }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Eye, { size: 15 })
      }
    )
  ] });
}
function SuccessBanner({ message }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      "data-ocid": "settings.success_state",
      className: "flex items-center gap-2 rounded-lg bg-primary/10 border border-primary/20 px-4 py-3 text-sm text-primary font-medium",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { size: 16, className: "shrink-0" }),
        message
      ]
    }
  );
}
function ErrorBanner({ message }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      "data-ocid": "settings.error_state",
      className: "rounded-lg bg-destructive/10 border border-destructive/20 px-4 py-3 text-sm text-destructive font-medium",
      children: message
    }
  );
}
function ProfileInfoSection() {
  const { token, name, email, updateProfile } = useUser();
  const { actor, isFetching: actorLoading } = useActor(createActor);
  const [formName, setFormName] = reactExports.useState(name);
  const [formEmail, setFormEmail] = reactExports.useState(email);
  const [errors, setErrors] = reactExports.useState({});
  const [loading, setLoading] = reactExports.useState(false);
  const [success, setSuccess] = reactExports.useState(false);
  const [apiError, setApiError] = reactExports.useState("");
  reactExports.useEffect(() => {
    setFormName(name);
    setFormEmail(email);
  }, [name, email]);
  function validate() {
    const errs = {};
    if (!formName.trim()) errs.name = "Name is required.";
    if (!formEmail.trim()) errs.email = "Email is required.";
    else if (!validateEmail(formEmail)) errs.email = "Enter a valid email.";
    return errs;
  }
  async function handleSave(e) {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;
    if (!actor || !token) {
      setApiError(
        actorLoading ? "Service is starting up. Please wait and try again." : "Not connected. Please refresh."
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
        setTimeout(() => setSuccess(false), 4e3);
      }
    } catch (err) {
      console.error("[ProfileSettings] handleSave error:", err);
      const msg = err instanceof Error ? err.message : null;
      setApiError(
        msg && msg.length < 200 ? msg : "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "form",
    {
      "data-ocid": "settings.profile.form",
      onSubmit: handleSave,
      className: "space-y-5",
      children: [
        success && /* @__PURE__ */ jsxRuntimeExports.jsx(SuccessBanner, { message: "Profile updated successfully." }),
        apiError && /* @__PURE__ */ jsxRuntimeExports.jsx(ErrorBanner, { message: apiError }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "prof-name", className: "text-sm font-medium", children: "Full Name" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              id: "prof-name",
              "data-ocid": "settings.profile.name_input",
              value: formName,
              onChange: (e) => {
                setFormName(e.target.value);
                if (errors.name) setErrors((p) => ({ ...p, name: void 0 }));
              },
              placeholder: "Your full name",
              className: errors.name ? "border-destructive" : ""
            }
          ),
          errors.name && /* @__PURE__ */ jsxRuntimeExports.jsx(
            "p",
            {
              "data-ocid": "settings.profile.name.field_error",
              className: "text-destructive text-xs",
              children: errors.name
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "prof-email", className: "text-sm font-medium", children: "Email Address" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              id: "prof-email",
              "data-ocid": "settings.profile.email_input",
              type: "email",
              value: formEmail,
              onChange: (e) => {
                setFormEmail(e.target.value);
                if (errors.email) setErrors((p) => ({ ...p, email: void 0 }));
              },
              placeholder: "you@example.com",
              className: errors.email ? "border-destructive" : ""
            }
          ),
          errors.email && /* @__PURE__ */ jsxRuntimeExports.jsx(
            "p",
            {
              "data-ocid": "settings.profile.email.field_error",
              className: "text-destructive text-xs",
              children: errors.email
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            type: "submit",
            "data-ocid": "settings.profile.save_button",
            disabled: loading || actorLoading,
            className: "bg-primary text-primary-foreground hover:bg-primary/90 font-semibold transition-smooth",
            children: actorLoading ? "Loading…" : loading ? "Saving…" : "Save Changes"
          }
        )
      ]
    }
  );
}
function ChangePasswordSection() {
  const { token } = useUser();
  const { actor, isFetching: actorLoading } = useActor(createActor);
  const [current, setCurrent] = reactExports.useState("");
  const [next, setNext] = reactExports.useState("");
  const [confirm, setConfirm] = reactExports.useState("");
  const [errors, setErrors] = reactExports.useState({});
  const [loading, setLoading] = reactExports.useState(false);
  const [success, setSuccess] = reactExports.useState(false);
  const [apiError, setApiError] = reactExports.useState("");
  function validate() {
    const errs = {};
    if (!current) errs.current = "Current password is required.";
    if (!next) errs.next = "New password is required.";
    else if (next.length < 8)
      errs.next = "New password must be at least 8 characters.";
    if (!confirm) errs.confirm = "Please confirm your new password.";
    else if (next !== confirm) errs.confirm = "Passwords do not match.";
    return errs;
  }
  async function handleSubmit(e) {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;
    if (!actor || !token) {
      setApiError(
        actorLoading ? "Service is starting up. Please wait and try again." : "Not connected. Please refresh."
      );
      return;
    }
    setLoading(true);
    setApiError("");
    setSuccess(false);
    try {
      const result = await actor.changePassword(token, current, next);
      if (result.__kind__ === "err") {
        if (result.err.toLowerCase().includes("incorrect") || result.err.toLowerCase().includes("wrong") || result.err.toLowerCase().includes("invalid")) {
          setErrors((p) => ({
            ...p,
            current: "Current password is incorrect."
          }));
        } else {
          setApiError(result.err);
        }
      } else {
        setSuccess(true);
        setCurrent("");
        setNext("");
        setConfirm("");
        setTimeout(() => setSuccess(false), 4e3);
      }
    } catch (err) {
      console.error("[ProfileSettings] handleSubmit error:", err);
      const msg = err instanceof Error ? err.message : null;
      setApiError(
        msg && msg.length < 200 ? msg : "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "form",
    {
      "data-ocid": "settings.password.form",
      onSubmit: handleSubmit,
      className: "space-y-5",
      children: [
        success && /* @__PURE__ */ jsxRuntimeExports.jsx(SuccessBanner, { message: "Password changed successfully." }),
        apiError && /* @__PURE__ */ jsxRuntimeExports.jsx(ErrorBanner, { message: apiError }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "pwd-current", className: "text-sm font-medium", children: "Current Password" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            PasswordInput,
            {
              id: "pwd-current",
              value: current,
              onChange: (v) => {
                setCurrent(v);
                if (errors.current)
                  setErrors((p) => ({ ...p, current: void 0 }));
              },
              ocid: "settings.password.current_input"
            }
          ),
          errors.current && /* @__PURE__ */ jsxRuntimeExports.jsx(
            "p",
            {
              "data-ocid": "settings.password.current.field_error",
              className: "text-destructive text-xs",
              children: errors.current
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "pwd-new", className: "text-sm font-medium", children: "New Password" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            PasswordInput,
            {
              id: "pwd-new",
              value: next,
              onChange: (v) => {
                setNext(v);
                if (errors.next) setErrors((p) => ({ ...p, next: void 0 }));
              },
              placeholder: "At least 8 characters",
              ocid: "settings.password.new_input"
            }
          ),
          errors.next && /* @__PURE__ */ jsxRuntimeExports.jsx(
            "p",
            {
              "data-ocid": "settings.password.new.field_error",
              className: "text-destructive text-xs",
              children: errors.next
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "pwd-confirm", className: "text-sm font-medium", children: "Confirm New Password" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            PasswordInput,
            {
              id: "pwd-confirm",
              value: confirm,
              onChange: (v) => {
                setConfirm(v);
                if (errors.confirm)
                  setErrors((p) => ({ ...p, confirm: void 0 }));
              },
              ocid: "settings.password.confirm_input"
            }
          ),
          errors.confirm && /* @__PURE__ */ jsxRuntimeExports.jsx(
            "p",
            {
              "data-ocid": "settings.password.confirm.field_error",
              className: "text-destructive text-xs",
              children: errors.confirm
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            type: "submit",
            "data-ocid": "settings.password.submit_button",
            disabled: loading || actorLoading,
            className: "bg-primary text-primary-foreground hover:bg-primary/90 font-semibold transition-smooth",
            children: actorLoading ? "Loading…" : loading ? "Updating…" : "Update Password"
          }
        )
      ]
    }
  );
}
function SettingsCard({
  id,
  icon: Icon,
  title,
  subtitle,
  expanded,
  onToggle,
  children
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      "data-ocid": `settings.${id}.card`,
      className: "bg-card border border-border rounded-2xl shadow-sm overflow-hidden",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            "data-ocid": `settings.${id}.toggle`,
            onClick: onToggle,
            className: "w-full flex items-center justify-between px-6 py-5 text-left hover:bg-muted/40 transition-colors duration-200",
            "aria-expanded": expanded,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { size: 18, className: "text-primary" }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-semibold text-sm text-foreground", children: title }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: subtitle })
                ] })
              ] }),
              expanded ? /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronUp, { size: 16, className: "text-muted-foreground shrink-0" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { size: 16, className: "text-muted-foreground shrink-0" })
            ]
          }
        ),
        expanded && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, {}),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-6 py-6", children })
        ] })
      ]
    }
  );
}
function ProfileSettings() {
  const { isLoggedIn, isAuthLoading, name } = useUser();
  const navigate = useNavigate();
  const [open, setOpen] = reactExports.useState("profile");
  reactExports.useEffect(() => {
    if (!isAuthLoading && !isLoggedIn) {
      navigate({ to: "/auth" });
    }
  }, [isAuthLoading, isLoggedIn, navigate]);
  if (isAuthLoading) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "min-h-[80vh] flex items-center justify-center bg-background", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-8 h-8 rounded-full border-2 border-primary border-t-transparent animate-spin" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Loading your account…" })
    ] }) });
  }
  if (!isLoggedIn) return null;
  function toggle(s) {
    setOpen(s);
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      "data-ocid": "settings.page",
      className: "min-h-[80vh] bg-background py-12 px-4",
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-2xl mx-auto", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-8", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 text-xs text-muted-foreground mb-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: "/", className: "hover:text-foreground transition-colors", children: "Home" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "/" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground font-medium", children: "Account Settings" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-bold text-2xl text-foreground tracking-tight", children: "Account Settings" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-muted-foreground text-sm mt-1", children: [
            "Manage your profile, security, and password for",
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium text-foreground", children: name || "your account" })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            SettingsCard,
            {
              id: "profile",
              icon: User,
              title: "Profile Information",
              subtitle: "Update your name and email address",
              expanded: open === "profile",
              onToggle: () => toggle("profile"),
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(ProfileInfoSection, {})
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            SettingsCard,
            {
              id: "password",
              icon: KeyRound,
              title: "Change Password",
              subtitle: "Update your current account password",
              expanded: open === "password",
              onToggle: () => toggle("password"),
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChangePasswordSection, {})
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-8 text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground flex items-center justify-center gap-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Mail, { size: 12 }),
          "Need help? Contact us on",
          " ",
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "a",
            {
              href: "https://www.instagram.com/midn8.accessories/",
              target: "_blank",
              rel: "noreferrer",
              className: "text-primary hover:underline",
              children: "Instagram"
            }
          )
        ] }) })
      ] })
    }
  );
}
export {
  ProfileSettings as default
};
