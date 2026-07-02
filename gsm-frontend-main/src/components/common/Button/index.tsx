import clsx from 'clsx';
import { ImSpinner9 } from 'react-icons/im';
import {
  BsProps,
  IButtonProps,
  SsProps,
  VsProps,
} from '@/interfaces/button.interface';

const baseStyles: BsProps = {
  solid:
    'inline-flex justify-center items-center rounded-[8px] border-2 leading-none font-medium disabled:cursor-not-allowed disabled:text-black',
  outline:
    'inline-flex justify-center items-center outline-none rounded-[8px] leading-none font-medium border-2 disabled:cursor-not-allowed disabled:text-black',
};

const variantStyles: VsProps = {
  solid: {
    primary:
      'bg-primary border text-[#080808] active:text-[#080808]/80 border-primary hover:!border-primary/50 disabled:opacity-30 disabled:hover:bg-primary disabled:text-black hover:bg-primary/90 hover:text-[#080808]',
  },
  outline: {
    primary:
      'border-borderColor border hover:text-[#080808] text-white/60 hover:bg-primary active:border-primary active:bg-primary active:text-[#080808] disabled:text-black disabled:opacity-40 disabled:hover:border-primary disabled:hover:bg-transparent',
  },
};

const sizeStyles: SsProps = {
  sm: 'px-2.5 py-1 text-xs',
  md: 'px-4 py-3 text-base font-medium',
  lg: 'px-7 py-2 text-base',
};
const Button = ({
  variant = 'solid',
  color = 'primary',
  size = 'md',
  className,
  type,
  disabled,
  isLoading,
  children,
  loaderClass,
  ...props
}: IButtonProps) => {
  return (
    <button
      className={clsx(
        baseStyles[variant],
        variantStyles[variant][color],
        sizeStyles[size],
        className,
        isLoading &&
          'relative !cursor-wait !text-transparent hover:!text-transparent',
      )}
      type={type || 'button'}
      disabled={disabled}
      {...props}
    >
      {isLoading && (
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-black">
          <ImSpinner9 className={clsx('animate-spin text-sm', loaderClass)} />
        </div>
      )}
      {children}
    </button>
  );
};
export default Button;
