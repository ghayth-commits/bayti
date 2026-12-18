import clsx from 'clsx';

export default function Badge({ tone = 'default', children }) {
  return (
    <span className={clsx(
      'badge',
      tone === 'default' && 'bg-bg text-muted',
      tone === 'success' && 'bg-success/10 text-success',
      tone === 'danger' && 'bg-danger/10 text-danger',
      tone === 'primary' && 'bg-primary/10 text-primary'
    )}>{children}</span>
  );
}