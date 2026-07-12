const ProductGlyph = ({ glyph, image, className = "w-40 h-40" }) => (
  <div className={className}>
    <img src={image} alt={glyph} className="h-full w-full object-contain" />
  </div>
)

export default ProductGlyph
