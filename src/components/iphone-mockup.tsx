type IphoneMockupProps = {
  alt: string;
  priority?: boolean;
};

const SHEET_SRC = "/screens/g1.jpg";

export function IphoneMockup({ alt, priority = false }: IphoneMockupProps) {
  return (
    <div className="iphone">
      <div className="iphone-bezel">
        <div className="iphone-screen">
          <img
            src={SHEET_SRC}
            srcSet={`${SHEET_SRC} 1x, ${SHEET_SRC} 2x, ${SHEET_SRC} 3x`}
            alt={alt}
            width={2460}
            height={898}
            decoding="async"
            fetchPriority={priority ? "high" : "auto"}
          />
        </div>
      </div>
    </div>
  );
}
