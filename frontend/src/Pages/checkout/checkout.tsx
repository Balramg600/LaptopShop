import React, { useEffect, useState } from "react";
import { ScanLine, IndianRupee } from "lucide-react";
import useStore from "../../config/store"
import AlertModal from "../../Components/alertModal";
import { useNavigate, useLocation } from "react-router-dom";
import { getPageFromPathname } from '../../utils/utils.ts'

const Input = ({
    label,
    required,
    ...props
}: {
    label: string;
    required?: boolean;
} & React.InputHTMLAttributes<HTMLInputElement>) => (
    <div className="flex flex-col gap-1">
        <label className="text-sm font-medium">
            {label} {required && <span className="text-red-600">*</span>}
        </label>
        <input
            {...props}
            className="border rounded-md px-3 py-2 focus:outline-none focus:ring focus:ring-blue-300"
        />
    </div>
);

const CheckoutForm: React.FC = () => {
    const { getSelectedItem, cartItems, setSelectedId, clearCart} = useStore();
    const item = getSelectedItem();
    const [show, setShow]=useState(false);
    const [total, setTotal]=useState(0);
    // console.log(item, "itadkddfaskdflkjkjl")
     const navigate = useNavigate();
    const location = useLocation();
    const cartFlag=location.pathname.includes("true")
// console.log(cartFlag, "cartFlag" , location.pathname)
    const [formData, setFormData] = useState({
        firstName: "",
        lastName: "",
        address: "",
        city: "",
        state: "",
        zip: "",
        country: "",
    });
    const [tab, setTab] = useState(1)

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handlePlaceOrder=(e: React.FormEvent)=>{
        e.preventDefault();
        setShow((prev)=>!prev);
        if(!cartFlag){
            setSelectedId(null);
        }
        else clearCart();
    }

    useEffect(()=>{
        const calculateTotal=()=>{
            const total=cartItems.reduce((acc, curr)=>acc+curr.price,0)
            setTotal(total);
        }
        if(!cartFlag){
            // console.log(item)
            setTotal(item.price)
        }
        else calculateTotal();
    },[])


    return (
        <div className="flex items-center justify-center pt-8 bg-gray-100 overflow-x-hidden">
            <div className="max-w-md bg-white rounded shadow p-6">
                <h1 className="flex justify-center gap-4 text-2xl font-semibold text-center mb-6">
                    Checkout <ScanLine className="w-10 h-10 text-blue-500 mb-2" />
                </h1>

                <div className="flex justify-center mb-6">
                    <div className="flex items-center space-x-4">
                        <div className="flex items-center">
                            <span className="w-8 h-8 flex items-center justify-center rounded-full bg-blue-600 text-white text-sm">1</span>
                            <span className="ml-2 font-medium">Shipping</span>
                        </div>
                        <div className="w-10 h-px bg-gray-400"></div>
                        <div className={`flex items-center ${tab == 1 ? "text-gray-400" : ""}`}>
                            <span className={`w-8 h-8 flex items-center justify-center rounded-full text-sm ${tab == 1 ? "bg-gray-200 text-white" : "bg-blue-600 text-white"}`}>2</span>
                            <span className={`ml-2 ${tab == 1 ? "" : "font-medium"}`}>Review</span>
                        </div>
                    </div>
                </div>


                {tab == 1 ? <form onSubmit={() => setTab(2)} className="space-y-4">
                    <h2 className="text-lg font-medium">Shipping Address</h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <Input label="First Name" name="firstName" required value={formData.firstName} onChange={handleChange} />
                        <Input label="Last Name" name="lastName" required value={formData.lastName} onChange={handleChange} />
                    </div>

                    <Input label="Address" name="address" required value={formData.address} onChange={handleChange} />

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <Input label="City" name="city" required value={formData.city} onChange={handleChange} />
                        <Input label="State / Province" name="state" value={formData.state} onChange={handleChange} />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <Input label="Zip / Postal Code" name="zip" required value={formData.zip} onChange={handleChange} />
                        <Input label="Country" name="country" required value={formData.country} onChange={handleChange} />
                    </div>

                    {/* <p className="text-sm text-gray-600 font-medium">
                        <span className="font-bold">Note:</span> Submit first, then click Next.
                    </p> */}

                    <button
                        type="submit"
                        className="bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700 transition">
                        Submit
                    </button>
                </form> : <>
                    <div>
                        <h6 className="text-lg font-semibold mb-2">Order summary</h6>
                        <ul className="border rounded-md p-4">
                            <li className="flex justify-between items-center py-2">
                                <h6 className="text-md font-medium">Total</h6>
                                <div className="flex items-center">
                                    <IndianRupee className="w-4 h-4" />{total}
                                </div>
                            </li>
                        </ul>
                        <div className="mt-4">
                            <h6 className="text-md font-medium mb-2">Shipping</h6>
                            <p className="text-gray-700 text-sm">{formData.firstName + " " + formData.lastName},</p>
                            <p className="text-gray-700 text-sm">
                                {formData.address},
                            </p>
                            <p className="text-gray-700 text-sm">{formData.city + " " + formData.lastName},</p>
                            <p className="text-gray-700 text-sm">{formData.zip + " " + formData.country}.</p>
                        </div>
                    </div>
                    <div className="mt-6 flex justify-end gap-3">
                        <button
                            type="button"
                            className="px-4 py-2 rounded border border-gray-300 text-gray-700 hover:bg-gray-100 transition"
                            onClick={() => setTab(1)}
                        >
                            Back
                        </button>
                        <button
                            type="button"
                            className="px-4 py-2 rounded bg-green-600 text-white hover:bg-green-700 transition"
                            onClick={handlePlaceOrder}
                        >
                            Place order
                        </button>
                    </div>


                </>}

            </div>
            {
                show && <AlertModal
            title="Placing Order...."
            timer={3000}
            onClose={() =>navigate("/dashboard") }
        />
            }
        </div>
    );
};

export default CheckoutForm;