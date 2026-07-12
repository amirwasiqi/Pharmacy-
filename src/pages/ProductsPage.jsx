import {PRODUCTS} from '../data'
import Eyebrow from '../components/Eyebrow'
import ProductCard from '../components/ProductCard'

const ProductsPage=()=> (
    <div className='max-w-6x1 mx-auto px-6 py-14'>
        <Eyebrow>Asia Farma</Eyebrow>
        <h1 className='font-display text-4xl font-semibold text-[#B3D7E0]'>
            Formulated care, clearly labeled.
        </h1>
        <p className='font-body text-[#7FB3C1] max-w-lg'>
            Six everyday essentials, each with a plain-language label so you know what it's for before
            you buy it.
        </p>

        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-10'> 
            {PRODUCTS.map((p) =>(

            
                <ProductCard key={p.id} product={p}/>
            ))}
        </div>

    </div>

)

     
export default ProductsPage

