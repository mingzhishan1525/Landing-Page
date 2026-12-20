"use client";

import type { AnchorHTMLAttributes, ReactNode } from "react";

type TrackedLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  children: ReactNode;
  buttonName: string;
  eventSource?: string;
  commercialEvent?: "UPGRADE_CLICK" | "CHECKOUT_START";
};

export default function TrackedLink({
  children,
  buttonName,
  eventSource = "website",
  commercialEvent,
  href,
  onClick,
  ...props
}: TrackedLinkProps) {
  return (
    <a {...props} href={href} onClick={onClick}>
      {children}
    </a>
  );
}
