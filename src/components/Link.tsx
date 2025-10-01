import React from "react";

interface Props {
  href: string;
  variant?: "default" | "button" | "nav" | "subtle";
  external?: boolean;
  className?: string;
  onClick?: () => void;
  children: React.ReactNode;
}

const Link: React.FC<Props> = ({
  href,
  variant = "default",
  external = false,
  className = "",
  onClick,
  children,
}) => {
  const baseStyles =
    "transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary focus-visible:ring-offset-2 rounded";

  const variants = {
    default: "text-accent-primary hover:underline",
    button:
      "inline-flex items-center justify-center font-medium px-4 py-2 bg-accent-primary text-white rounded-lg hover:opacity-90",
    nav: "text-primary hover:text-accent-primary font-medium",
    subtle:
      "text-secondary hover:text-primary underline-offset-2 hover:underline",
  };

  const classes = `${baseStyles} ${variants[variant]} ${className}`;

  const externalProps = external
    ? { target: "_blank", rel: "noopener noreferrer" }
    : {};

  return (
    <a
      href={href}
      className={classes}
      onClick={onClick}
      {...externalProps}
    >
      {children}
    </a>
  );
};

export default Link;
