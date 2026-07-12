import { useParams, useNavigate, Link } from "react-router-dom"
import { PRODUCTS } from "../data"
import ProductGlyph from "../components/ProductImage"
import Eyebrow from "../components/Eyebrow"
import Button from "../components/Button"

const FactRow = ({ label, value }) => (
    <div className="flex items-center justify-between py-3 border-b border-[#2A7A9D] last:border-0">
        <span className="font-mono text-xs uppercase tracking-[0.1] text-[#000000]">{label}</span>
        <span className="font-body text-sm text-[#EDEFEA]">{value}</span>
    </div>
)

const ProductDetailPage = () => {
    const { id } = useParams()
    const navigate = useNavigate()
    const product = PRODUCTS.find((p) => p.id == id)

    if (!product) {
        return (
            <div className="max-w-2xl mx-auto px-6 py-24 text-center">
                <h1>Not Found</h1>
                <h1 className="font-display text-3xl font-semibold text-[#EDEFEA] mt-2">
                    We Could Not Find That Product
                </h1>
                <Link to="/" className="inline-block mt-6">
                    <Button variant="secondary">Back To Home Page</Button>
                </Link>
            </div>
        )
    }

    return (
        <div className="max-w-5xl mx-auto px-6 py-14 ">
           

            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 bg-[#3a9ac4] border border-[#78b7ff] rounded-xl overflow-hidden shadow-xl shadow-slate-950">
                <div className="bg-[#1A4D6D] flex items-center justify-center p-14 border-b md:border-b-0 md:border-r border-dashed border-[#3395ff] ">
                    <ProductGlyph glyph={product.glyph} image={product.img} className="w-45 h-45" />
                    
                </div>

                <div className="p-8 md:pr-10 flex flex-col">
                    <Eyebrow>{product.category}</Eyebrow>
                    <h1 className="font-display text-3xl font-semibold text-[#EDEFEA] mt-2 leading-tight">
                        {product.name}
                    </h1>
                    <p className="font-body text-[#2b2a2b] mt-3">{product.description}</p>

                    <div className="mt-6">
                        <FactRow label='Form' value={product.form} />
                        <FactRow label='Best For' value={product.bestFor} />
                        <FactRow label='Package size' value={product.packageSize} />
                    </div>

                    <div className="flex items-center justify-between mt-8">
                        <span className="font-mono text-2xl text-[#000000]">{product.price}AFN</span>
                        <Button onClick={()=> navigate(`/purchase?product=${product.id}`)}> 
                            Buy This Product
                        </Button>
                    </div>
                </div>

            </div>

        </div>
    )
}
export default ProductDetailPage



