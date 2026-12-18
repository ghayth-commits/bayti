import clsx from 'clsx';

export default function Button({ variant = 'primary', className, children, ...rest }) {
  return (
    <button
      className={clsx(
        'btn',
        variant === 'primary' && 'btn-primary',
        variant === 'outline' && 'btn-outline',
        variant === 'danger' && 'btn-danger',
        className
      )}
      {...rest}
    >
      {children}
    </button>
  );
}