export default function ProductInfo({ product }) {
  return (
    <div className="space-y-2">
      <h1 className="text-xl font-bold">{product.name}</h1>
      <div className="text-lg font-semibold">{product.price_yer} ر.ي</div>
      {product.description && (
        <p className="text-sm text-muted whitespace-pre-line">{product.description}</p>
      )}
    </div>
  );
}