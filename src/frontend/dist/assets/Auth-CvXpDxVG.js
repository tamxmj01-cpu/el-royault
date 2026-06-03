import { f as useNavigate, m as useParams, r as reactExports, D as useUser, o as useActor, j as jsxRuntimeExports, q as createActor } from "./index-BGnGmJWy.js";
import { B as Button } from "./button-DUPK51sQ.js";
import { I as Input } from "./input-BGVNCLvg.js";
import { L as Label } from "./label-BuClyLfM.js";
import { E as EyeOff } from "./eye-off-CjbnDN4Y.js";
import { E as Eye } from "./eye-D0L3YzKl.js";
function PasswordField({
  id,
  ocid,
  placeholder,
  value,
  onChange,
  error
}) {
  const [show, setShow] = reactExports.useState(false);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Input,
        {
          id,
          "data-ocid": ocid,
          type: show ? "text" : "password",
          placeholder: placeholder ?? "••••••••",
          value,
          onChange: (e) => onChange(e.target.value),
          className: `pr-10 ${error ? "border-destructive focus-visible:ring-destructive" : ""}`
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
    ] }),
    error && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-destructive text-xs mt-1", children: error })
  ] });
}
function Auth() {
  const navigate = useNavigate();
  const params = useParams({ strict: false });
  const [mode, setMode] = reactExports.useState(
    params.mode === "signup" ? "signup" : "login"
  );
  const [showForgot, setShowForgot] = reactExports.useState(false);
  const { login, token } = useUser();
  const { actor, isFetching: actorLoading } = useActor(createActor);
  const [name, setName] = reactExports.useState("");
  const [email, setEmail] = reactExports.useState("");
  const [password, setPassword] = reactExports.useState("");
  const [errors, setErrors] = reactExports.useState({});
  const [loading, setLoading] = reactExports.useState(false);
  const [forgotOldPassword, setForgotOldPassword] = reactExports.useState("");
  const [forgotNewPassword, setForgotNewPassword] = reactExports.useState("");
  const [forgotConfirmPassword, setForgotConfirmPassword] = reactExports.useState("");
  const [forgotErrors, setForgotErrors] = reactExports.useState({});
  const [forgotLoading, setForgotLoading] = reactExports.useState(false);
  const [forgotSuccess, setForgotSuccess] = reactExports.useState(false);
  function validate() {
    const errs = {};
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
  async function handleSubmit(e) {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;
    if (actorLoading) {
      setErrors({
        general: "Service is starting up. Please wait a moment and try again."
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
          password
        );
        if (result.__kind__ === "err") {
          setErrors({ general: result.err });
        } else {
          const { token: tok, userName, userEmail } = result.ok;
          login(tok, userName, userEmail, false);
          navigate({ to: "/" });
        }
      } else {
        const result = await actor.loginUser(
          email.trim().toLowerCase(),
          password
        );
        if (result.__kind__ === "err") {
          setErrors({ general: result.err });
        } else {
          const { token: tok, userName, userEmail } = result.ok;
          let isAdmin = false;
          try {
            isAdmin = await actor.checkAdminToken(tok);
          } catch {
          }
          login(tok, userName, userEmail, isAdmin);
          navigate({ to: isAdmin ? "/admin" : "/" });
        }
      }
    } catch (err) {
      console.error("[Auth] handleSubmit error:", err);
      const msg = err instanceof Error ? err.message : null;
      setErrors({
        general: msg && msg.length < 200 ? msg : "Something went wrong. Please try again."
      });
    } finally {
      setLoading(false);
    }
  }
  function validateForgot() {
    const errs = {};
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
  async function handleForgotSubmit(e) {
    e.preventDefault();
    const errs = validateForgot();
    setForgotErrors(errs);
    if (Object.keys(errs).length > 0) return;
    if (!actor) {
      setForgotErrors({
        general: "Service unavailable. Please refresh the page."
      });
      return;
    }
    if (actorLoading) {
      setForgotErrors({
        general: "Service is starting up. Please wait a moment and try again."
      });
      return;
    }
    if (!token) {
      setForgotErrors({
        general: "You must be logged in to change your password. Please log in first."
      });
      return;
    }
    setForgotLoading(true);
    try {
      const result = await actor.changePassword(
        token,
        forgotOldPassword,
        forgotNewPassword
      );
      if (result.__kind__ === "err") {
        const msg = result.err.toLowerCase();
        if (msg.includes("incorrect") || msg.includes("wrong") || msg.includes("invalid")) {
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
        general: msg && msg.length < 200 ? msg : "Something went wrong. Please try again."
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
  function switchMode(next) {
    setMode(next);
    setErrors({});
    setName("");
    setEmail("");
    setPassword("");
    setShowForgot(false);
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "min-h-[80vh] flex items-center justify-center px-4 py-16 bg-background", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "w-full max-w-md", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center mb-10", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-display font-bold text-2xl tracking-tight text-foreground", children: [
        "EL",
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary", children: " ROYAULT" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mt-2", children: "Elevate Your Style. Define Your Night." })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        "data-ocid": "auth.card",
        className: "bg-card border border-border rounded-2xl shadow-sm px-8 py-10",
        children: showForgot ? (
          /* ── Reset Password ── */
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => setShowForgot(false),
                className: "text-xs text-muted-foreground hover:text-foreground transition-colors duration-200 mb-6 flex items-center gap-1",
                "data-ocid": "auth.forgot.back_button",
                children: "← Back to login"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-semibold text-lg text-foreground mb-1", children: "Reset Password" }),
            forgotSuccess ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                "data-ocid": "auth.forgot.success_state",
                className: "flex flex-col items-center gap-3 py-8 text-center",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary text-xl", children: "✓" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-semibold text-foreground", children: "Password updated!" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm", children: "Your password has been changed successfully." }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Button,
                    {
                      type: "button",
                      onClick: () => {
                        setShowForgot(false);
                        setMode("login");
                      },
                      "data-ocid": "auth.forgot.go_to_login_button",
                      className: "mt-2 bg-primary text-primary-foreground hover:bg-primary/90 font-semibold",
                      children: "Go to Login"
                    }
                  )
                ]
              }
            ) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mb-6", children: "Enter your old password and choose a new one to update your account." }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "form",
                {
                  onSubmit: handleForgotSubmit,
                  noValidate: true,
                  className: "space-y-4",
                  "data-ocid": "auth.forgot.form",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Label,
                        {
                          htmlFor: "forgot-old-pwd",
                          className: "text-sm font-medium",
                          children: "Old Password"
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        PasswordField,
                        {
                          id: "forgot-old-pwd",
                          ocid: "auth.forgot.old_password_input",
                          value: forgotOldPassword,
                          onChange: (v) => {
                            setForgotOldPassword(v);
                            if (forgotErrors.oldPassword)
                              setForgotErrors((p) => ({
                                ...p,
                                oldPassword: void 0
                              }));
                          },
                          error: forgotErrors.oldPassword
                        }
                      )
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Label,
                        {
                          htmlFor: "forgot-new-pwd",
                          className: "text-sm font-medium",
                          children: "New Password"
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        PasswordField,
                        {
                          id: "forgot-new-pwd",
                          ocid: "auth.forgot.new_password_input",
                          placeholder: "At least 6 characters",
                          value: forgotNewPassword,
                          onChange: (v) => {
                            setForgotNewPassword(v);
                            if (forgotErrors.newPassword)
                              setForgotErrors((p) => ({
                                ...p,
                                newPassword: void 0
                              }));
                          },
                          error: forgotErrors.newPassword
                        }
                      )
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Label,
                        {
                          htmlFor: "forgot-confirm-pwd",
                          className: "text-sm font-medium",
                          children: "Confirm New Password"
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        PasswordField,
                        {
                          id: "forgot-confirm-pwd",
                          ocid: "auth.forgot.confirm_password_input",
                          value: forgotConfirmPassword,
                          onChange: (v) => {
                            setForgotConfirmPassword(v);
                            if (forgotErrors.confirmPassword)
                              setForgotErrors((p) => ({
                                ...p,
                                confirmPassword: void 0
                              }));
                          },
                          error: forgotErrors.confirmPassword
                        }
                      )
                    ] }),
                    forgotErrors.general && /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "p",
                      {
                        "data-ocid": "auth.forgot.error_state",
                        className: "text-destructive text-sm bg-destructive/10 rounded-lg px-3 py-2",
                        children: forgotErrors.general
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Button,
                      {
                        type: "submit",
                        "data-ocid": "auth.forgot.submit_button",
                        disabled: forgotLoading || actorLoading,
                        className: "w-full bg-primary text-primary-foreground hover:bg-primary/90 font-semibold",
                        children: actorLoading ? "Loading…" : forgotLoading ? "Updating…" : "Update Password"
                      }
                    )
                  ]
                }
              )
            ] })
          ] })
        ) : (
          /* ── Auth Tabs ── */
          /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex mb-8 rounded-xl bg-muted p-1 gap-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  "data-ocid": "auth.login_tab",
                  onClick: () => switchMode("login"),
                  className: `flex-1 py-2 text-sm font-medium rounded-lg transition-smooth ${mode === "login" ? "bg-card text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"}`,
                  children: "Log In"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  "data-ocid": "auth.signup_tab",
                  onClick: () => switchMode("signup"),
                  className: `flex-1 py-2 text-sm font-medium rounded-lg transition-smooth ${mode === "signup" ? "bg-card text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"}`,
                  children: "Sign Up"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "form",
              {
                "data-ocid": "auth.form",
                onSubmit: handleSubmit,
                noValidate: true,
                className: "space-y-5",
                children: [
                  mode === "signup" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "name", className: "text-sm font-medium", children: "Full Name" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Input,
                      {
                        id: "name",
                        "data-ocid": "auth.name_input",
                        type: "text",
                        placeholder: "Alex Rivera",
                        value: name,
                        onChange: (e) => {
                          setName(e.target.value);
                          if (errors.name)
                            setErrors((p) => ({ ...p, name: void 0 }));
                        },
                        className: errors.name ? "border-destructive focus-visible:ring-destructive" : ""
                      }
                    ),
                    errors.name && /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "p",
                      {
                        "data-ocid": "auth.name.field_error",
                        className: "text-destructive text-xs",
                        children: errors.name
                      }
                    )
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "email", className: "text-sm font-medium", children: "Email" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Input,
                      {
                        id: "email",
                        "data-ocid": "auth.email_input",
                        type: "email",
                        placeholder: "you@example.com",
                        value: email,
                        onChange: (e) => {
                          setEmail(e.target.value);
                          if (errors.email)
                            setErrors((p) => ({ ...p, email: void 0 }));
                        },
                        className: errors.email ? "border-destructive focus-visible:ring-destructive" : ""
                      }
                    ),
                    errors.email && /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "p",
                      {
                        "data-ocid": "auth.email.field_error",
                        className: "text-destructive text-xs",
                        children: errors.email
                      }
                    )
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "password", className: "text-sm font-medium", children: "Password" }),
                      mode === "login" && /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "button",
                        {
                          type: "button",
                          onClick: openForgot,
                          className: "text-xs text-primary hover:underline",
                          "data-ocid": "auth.forgot_password_link",
                          children: "Forgot password?"
                        }
                      )
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Input,
                      {
                        id: "password",
                        "data-ocid": "auth.password_input",
                        type: "password",
                        placeholder: mode === "signup" ? "At least 6 characters" : "••••••••",
                        value: password,
                        onChange: (e) => {
                          setPassword(e.target.value);
                          if (errors.password)
                            setErrors((p) => ({ ...p, password: void 0 }));
                        },
                        className: errors.password ? "border-destructive focus-visible:ring-destructive" : ""
                      }
                    ),
                    errors.password && /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "p",
                      {
                        "data-ocid": "auth.password.field_error",
                        className: "text-destructive text-xs",
                        children: errors.password
                      }
                    )
                  ] }),
                  errors.general && /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "p",
                    {
                      "data-ocid": "auth.error_state",
                      className: "text-destructive text-sm bg-destructive/10 rounded-lg px-3 py-2",
                      children: errors.general
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Button,
                    {
                      type: "submit",
                      "data-ocid": "auth.submit_button",
                      disabled: loading || actorLoading,
                      className: "w-full bg-primary text-primary-foreground hover:bg-primary/90 font-semibold transition-smooth",
                      children: actorLoading ? "Loading…" : loading ? mode === "login" ? "Logging in…" : "Creating account…" : mode === "login" ? "Log In" : "Create Account"
                    }
                  )
                ]
              }
            )
          ] })
        )
      }
    ),
    !showForgot && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-center text-sm text-muted-foreground mt-6", children: mode === "login" ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      "Don't have an account?",
      " ",
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "button",
          "data-ocid": "auth.switch_to_signup_link",
          onClick: () => switchMode("signup"),
          className: "text-primary font-medium hover:underline",
          children: "Sign up"
        }
      )
    ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      "Already have an account?",
      " ",
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "button",
          "data-ocid": "auth.switch_to_login_link",
          onClick: () => switchMode("login"),
          className: "text-primary font-medium hover:underline",
          children: "Log in"
        }
      )
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-center mt-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      "button",
      {
        type: "button",
        "data-ocid": "auth.back_home_link",
        onClick: () => navigate({ to: "/" }),
        className: "text-xs text-muted-foreground hover:text-foreground transition-smooth",
        children: "← Back to store"
      }
    ) })
  ] }) });
}
export {
  Auth as default
};
