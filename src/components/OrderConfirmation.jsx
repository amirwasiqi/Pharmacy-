import Button from "./Button"

const OrderConfirmation = ({slipNo, product, contact, onReset}) =>(
    <div className="max-w-md mx-auto px-6 py-24 text-center">
        <div className="w-14 h-14 mx-auto rounded-full bg-[#8FAE8B] text-[#6d846a] flex items-center justify-center">
        </div>
        <h1 className="font-display text-2xl font-semibold text-[#EDEFEA] mt-6">Order slip received</h1>
        <p className="font-body text-[#9AA79E] mt-2">
            Slip No. {slipNo} for {product?.name} has been logged. We'll reach out at {contact} to confirm.
        </p>
        <Button variant="secondary" className="mt-8" onClick={onReset}>Submit Another Order</Button>
    </div>
)
export default OrderConfirmation