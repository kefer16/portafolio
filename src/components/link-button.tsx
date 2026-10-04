"use client";

import Link from "next/link";
import { ReactNode } from "react";
import { Button, ButtonProps } from "@heroui/button";

interface LinkButtonProps {
   href: string;
   external?: boolean;
   color?: ButtonProps["color"];
   variant?: ButtonProps["variant"];
   size?: ButtonProps["size"];
   isIconOnly?: boolean;
   startContent?: ReactNode;
   endContent?: ReactNode;
   children?: ReactNode;
   "aria-label"?: string;
}

// HeroUI's `as={Link}` takes a component (a function), which a Server
// Component can't pass to a Client Component. This thin client wrapper
// takes only plain props instead, so server sections can render link
// buttons; `external` adds the new-tab + noopener attributes in one place.
function LinkButton({ href, external, children, ...buttonProps }: LinkButtonProps) {
   return (
      <Button
         as={Link}
         href={href}
         {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
         {...buttonProps}
      >
         {children}
      </Button>
   );
}

export default LinkButton
