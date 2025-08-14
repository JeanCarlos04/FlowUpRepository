// MediaSection.tsx
export default function MediaSection({ media }: { media: string[] }) {
  if (media.length === 0) return <p>No hay imágenes.</p>;

  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
      {media.map((img, i) => (
        <img
          key={i}
          src={img}
          alt={`media-${i}`}
          style={{ width: 120, height: "auto" }}
        />
      ))}
    </div>
  );
}
