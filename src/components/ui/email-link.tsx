"use client";

import type { ComponentPropsWithoutRef, MouseEvent } from "react";
import { gmailHref, isMobileUserAgent, nativeMailtoHref } from "@/lib/site";

type EmailLinkProps = Omit<ComponentPropsWithoutRef<"a">, "href"> & {
  email: string;
  subject?: string;
  body?: string;
  gmailUrl?: string;
  mailtoUrl?: string;
};

/**
 * Opens Gmail web compose on desktop/laptop and triggers the native `mailto:`
 * handler (Gmail / default mail app compose screen) on mobile devices without
 * opening an empty tab or causing SSR hydration mismatches.
 */
export function EmailLink({
  email,
  subject,
  body,
  gmailUrl,
  mailtoUrl,
  onClick,
  children,
  ...rest
}: EmailLinkProps) {
  const desktopHref = gmailUrl ?? gmailHref(email, subject, body);
  const mobileHref = mailtoUrl ?? nativeMailtoHref(email, subject, body);

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event);
    if (event.defaultPrevented) return;
    if (isMobileUserAgent()) {
      event.preventDefault();
      window.location.href = mobileHref;
    }
  };

  return (
    <a
      href={desktopHref}
      target="_blank"
      rel="noopener noreferrer"
      onClick={handleClick}
      {...rest}
    >
      {children}
    </a>
  );
}
