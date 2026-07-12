import { useState } from "react"
import { useParams } from "react-router-dom"
import { useForm } from "react-hook-form"
import { PRODUCTS } from "../data"
import Eyebrow from "../components/Eyebrow"
import Button from "../components/Button"
import Field, { inputClass } from "../components/Field"
import OrderConfirmation from "../components/OrderConfirmation"

const PurchasePage = () => {
    const { productId } = useParams()


    const { register, handleSubmit, watch, reset, formState: { errors } } = useForm({
        defaultValues: {
            name: "",
            contact: "",
            productId: productId || PRODUCTS[0].id,
            quantity: 1,
            Notes: ""
        }
    })

    const [submited, setSubmited] = useState(null)
    const [slipNo] = useState(() => String(Math.floor(1000 + Math.random() * 9000)))

    const watchedProductsId = watch("productId")
    const watchedQuantity = watch("quantity")
    const selectedProduct = PRODUCTS.find((p) => p.id === watchedProductsId)
    const total = selectedProduct ? selectedProduct.price * Number(watchedQuantity || 1) : 0

    const onSubmit = (data) => {
        setSubmited(data)
    }

    const handleReset = () => {
        setSubmited(null)
        reset()
    }

    if (submited) {
        return (
            <OrderConfirmation slipNo={slipNo} product={PRODUCTS.find((p) => p.id === submited.productId)} contact={submited.contact} onReset={handleReset} />
        )
    }


    return (
        <div className="max-w-2xl mx-auto px-6 py-14 ">
            Order Request
            <h1 className="font-display text-3xl font-semibold text-ivory mt-2">
                Fill out your order slip.
            </h1>
            

            <form
                onSubmit={handleSubmit(onSubmit)}
                noValidate
                className="mt-8  bg-[#6dd8ff34] border border-dashed border-dash rounded-xl p-7 relative"
            >
                

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <Field label={"Name"} required error={errors.name?.message}>
                        <input className={inputClass} placeholder="Name" {...register("name", { required: "please Enter Your Name" })} />
                    </Field>

                    <Field label="Phone" required hint="How We'll confirm your order" error={errors.contact?.message}
                    >
                        <input className={inputClass} placeholder="Phone Number" {...register('contact', { required: "Enter Your Phone Number" })} />
                    </Field>

                    <Field label="Product" required>
                        <select className={inputClass} {...register("productId", { required: true })}>
                            {PRODUCTS.map((p) => (
                                <option key={p.id} value={p.id}>
                                    {p.name} ; {p.price} AFN
                                </option>
                            ))}
                        </select>
                    </Field>


                    <Field label="Quantity" required error={errors.quantity?.message}>
                        <input type="number" className={inputClass}
                            {...register("quantity", {
                                required: "Required",
                                min: { value: 1, message: "Minimum is 1" },
                                max: { value: 20, message: "Maximum is 20" },
                                valueAsNumber: true
                            })}
                        />
                    </Field>

                    <div className="sm:col-span-2">
                        <Field label="Notes" hint="Optional — anything we should know">
                            <textarea
                                className={`${inputClass} min-h-[80px] resize-none `}
                                placeholder="Description"
                                {...register("notes")}
                            />
                        </Field>
                    </div>
                </div>

                <div className="flex items-center justify-between mt-7 pt-5 border-t border-line">
                    <div>
                        <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-faint block">
                            Total
                        </span>
                        <span className="font-mono text-xl text-amber">{total} AFN</span>
                    </div>
                    <Button type="submit">Submit order slip</Button>
                </div>


            </form>
        </div>
    )

}
export default PurchasePage