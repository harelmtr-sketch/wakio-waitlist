type IphoneMockupProps = {
  src: string;
  alt: string;
  priority?: boolean;
};

export function IphoneMockup({ src, alt, priority = false }: IphoneMockupProps) {
  return (
    <div className="iphone">
      <div className="iphone-bezel">
        <img
          src={src}
          alt={alt}
          width={403}
          height={898}
          decoding="async"
          fetchPriority={priority ? "high" : "auto"}
        />
      </div>
    </div>
  );
}
