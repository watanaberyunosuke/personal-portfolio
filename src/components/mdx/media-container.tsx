/* eslint-disable @next/next/no-img-element */

interface MediaContainerProps {
  src: string;
  alt?: string;
  type?: "image" | "video";
  className?: string;
}

export function MediaContainer({
  src,
  alt = "",
  type = "image",
  className = "",
}: MediaContainerProps) {
  return (
    <div className={`ring-4 ring-muted w-full rounded-lg overflow-hidden ${className}`}>
      {type === "image" ? (
        <img
          src={src}
          alt={alt}
          className="block w-full h-auto object-contain"
        />
      ) : (
        <video
          src={src}
          className="block w-full h-auto object-contain"
          controls
        />
      )}
    </div>
  );
}

