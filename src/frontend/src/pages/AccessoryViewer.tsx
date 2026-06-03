import { useNavigate } from "@tanstack/react-router";
import { useEffect } from "react";

// ─── Component ────────────────────────────────────────────────────────────────

export default function AccessoryViewer() {
  const navigate = useNavigate();

  useEffect(() => {
    navigate({ to: "/" });
  }, [navigate]);

  return null;
}
