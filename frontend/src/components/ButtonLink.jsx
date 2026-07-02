import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

// ButtonLink — unifies internal vs external CTA links with brand styling.
export default function ButtonLink({
  href,
  children,
  variant = "primary",
  external = false,
  className = "",
  showArrow = true,
  testId
}) {
  const cls = `${variant === "primary" ? "btn-primary" : variant === "secondary" ? "btn-secondary" : "btn-ghost"} ${className}`;
  const content = (
    <>
      <span>{children}</span>
      {showArrow && (
        <ArrowRight aria-hidden="true" className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
      )}
    </>
  );

  if (external || (href && /^https?:\/\//.test(href))) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={`group ${cls}`}
        data-testid={testId}
      >
        {content}
      </a>
    );
  }
  return (
    <Link to={href} className={`group ${cls}`} data-testid={testId}>
      {content}
    </Link>
  );
}
