export default function ProductGallery({ image }) {
  return (
    <div className="aspect-square bg-bg overflow-hidden rounded-lg border border-border">
      {image ? <img src={image} alt="" className="w-full h-full object-cover" /> : null}
    </div>
  );
}