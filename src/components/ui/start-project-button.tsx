"use client";

import type { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { useEnquiry } from "@/components/providers/enquiry-provider";

type Props = {
  children?: ReactNode;
  service?: string;
  variant?: "primary" | "ghost";
  className?: string;
  size?: "md" | "sm";
  showIcon?: boolean;
  label?: string;
};

export function StartProjectButton({
  children = "Start a Project",
  service,
  variant = "primary",
  className = "",
  size = "md",
  showIcon = true,
}: Props) {
  const { open } = useEnquiry();

  return (
    <button
      type="button"
      onClick={() => open({ service })}
      className={`btn ${variant === "primary" ? "btn-primary" : "btn-ghost"} ${
        size === "sm" ? "btn-sm" : ""
      } ${className}`}
      aria-haspopup="dialog"
    >
      {children}
      {showIcon && <ArrowUpRight className="h-4 w-4" aria-hidden="true" />}
    </button>
  );
}
