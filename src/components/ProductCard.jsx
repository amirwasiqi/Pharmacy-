import { Link } from 'react-router-dom'
import ProductGlyph from'./ProductImage'
import Eyebrow from './Eyebrow'
import Button from './Button'

const ProductCard = ({ product }) => (
    <div className='group bg-[#033d56] shadow-xl shadow-slate-950 border border-[#5497ef] rounded-lg overflow-hidden flex flex-col hover:border-[#0ccec1] transition-colors'>
        <div className='h-36 flex items-center justify-center p-8 bg-surface2 border-b border-dashed border-lineSoft'>
            <ProductGlyph glyph={product.glyph} image={product.img} className="w-24 h-24" />
            
        </div>

        <div className='p-5 flex flex-col gap-2 flex-1'>
            <Eyebrow>{product.category}</Eyebrow>
            <h3 className='font-display text-lg font-semibold text-[#EDEFEA] leading-snug ' >{product.name}</h3>
            <p className='font-body text-sm text-[#d3f3ff] flex-1'>{product.tagline}</p>
            
            <div className='flex items-center justify-between pt-2'>
                <span className="font-mono text-sm text-[#d5e9ff]">{product.price}AFG</span>
                <Link to={`/product/${product.id}`}>
                    <Button variant='secondary'>View Details</Button>
                </Link>
            </div>
        </div>
    </div>
)

export default ProductCard