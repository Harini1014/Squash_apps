const brands = [
  "ByteBloom",
  "CodeNest",
  "CloudSprint",
  "NexSoft",
  "AlgoWave",
  "NeuroNex",
  "DeepSync",
];

const rollingBrands = [...brands, ...brands];

export default function Brands() {
  return (
    <section
      className="brands-marquee-section interactive-fade-in"
      aria-label="Partners"
    >
      <div className="brands-marquee-viewport">
        <div className="brands-marquee-track">
          {rollingBrands.map((brand, index) => (
            <div key={`${brand}-${index}`} className="brand-entry">
              <div className="brand-item interactive-lift">
                <span>{brand}</span>
              </div>
              {index < rollingBrands.length - 1 && (
                <span className="brand-separator" aria-hidden="true">
                  ✦
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
