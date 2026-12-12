"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { trackEvent } from "@/lib/track";

type Props = {
  href: string;
  children: ReactNode;
  className: string;
  eventName: string;
  target?: string;
};

export default function PlaybookTrackedLink({ href, children, className, eventName, target }: Props) {
  const handleClick = () => trackEvent(eventName, { source_page: "ecommerce-indexing-playbook" });

  if (target === "_blank") {
    return <a href={href} target={target} rel="noopener noreferrer" className={className} onClick={handleClick}>{children}</a>;
  }

  return <Link href={href} className={className} onClick={handleClick}>{children}</Link>;
}
