'use client';

export default function StarRating({ value = 0, onChange, size = 20 }) {
  return (
    <div className="inline-flex items-center gap-1" dir="ltr">
      {[1, 2, 3, 4, 5].map((n) => (
        <button key={n} type="button" disabled={!onChange} onClick={() => onChange?.(n)}
          className={n <= value ? 'text-yellow-500' : 'text-border'}
          style={{ fontSize: size }} aria-label={`${n}`}>★</button>
      ))}
    </div>
  );
}