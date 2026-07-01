import React, { forwardRef } from 'react';
import { ArrowRight } from 'lucide-react';

type ButtonVariant =
  | 'primary'
  | 'secondary'
  | 'outline-white'
  | 'text-link'
  | 'text-link-dark'
  | 'tertiary';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  href?: string;
  showArrow?: boolean;
  magnetic?: boolean;
  children: React.ReactNode;
}

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    'bg-primary text-white border-none hover:bg-primary-hover hover:scale-[1.02]',
  secondary:
    'bg-transparent text-dark border border-dark hover:border-primary hover:text-primary',
  'outline-white':
    'bg-transparent text-white border border-white hover:bg-white hover:text-dark',
  'text-link':
    'bg-transparent text-primary border-none hover:underline underline-offset-4',
  'text-link-dark':
    'bg-transparent text-dark border-none hover:underline underline-offset-4',
  tertiary:
    'bg-transparent text-dark border border-grey-line hover:border-dark',
};

const Button = forwardRef<HTMLButtonElement | HTMLAnchorElement, ButtonProps>(
  (
    {
      variant = 'primary',
      href,
      showArrow = false,
      magnetic = false,
      children,
      className = '',
      ...props
    },
    ref
  ) => {
    const baseStyles =
      'inline-flex items-center justify-center gap-2 font-inter font-medium text-caption-l rounded-10 px-6 py-3.5 md:px-6 md:py-3.5 transition-all duration-300 ease-out cursor-pointer relative overflow-hidden';

    const combinedStyles = `${baseStyles} ${variantStyles[variant]} ${className}`;

    if (href) {
      return (
        <a
          ref={ref as React.Ref<HTMLAnchorElement>}
          href={href}
          className={combinedStyles}
        >
          {children}
          {showArrow && <ArrowRight className="w-5 h-5" />}
        </a>
      );
    }

    return (
      <button
        ref={ref as React.Ref<HTMLButtonElement>}
        className={combinedStyles}
        {...props}
      >
        {children}
        {showArrow && <ArrowRight className="w-5 h-5" />}
      </button>
    );
  }
);

Button.displayName = 'Button';

export default Button;
