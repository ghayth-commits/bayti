import clsx from 'clsx';

export default function Input({ className, ...rest }) {
  return <input className={clsx('input', className)} {...rest} />;
}