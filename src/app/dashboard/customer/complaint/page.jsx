'use client'

import { authClient } from "@/lib/auth-client";
import { toast } from "react-toastify";

const Complaint = () => {
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL

    const handleSubmit = async (e) => {
        e.preventDefault()

        const formData = new FormData(e.currentTarget)
        const complaintData = Object.fromEntries(formData.entries())

        const dataSubmit = {
            yourName: complaintData.yourName,
            pnoneNumber: complaintData.phoneNumber,
            productName: complaintData.productName,
            brandName: complaintData.brandName,
            issueType: complaintData.category,
            description: complaintData.description
        }

        try {
            const { data: tokenData } = await authClient.token();
            const token = tokenData?.token

            const res = await fetch(`${baseUrl}/api/customerComplaint`, {
                method: 'POST',
                headers: {
                    'Content-type': 'application/json',
                    Authorization: `Bearer ${token}`
                },
                body: JSON.stringify(dataSubmit)
            })
            const data = await res.json()

            if (data.insertedId) {
                toast.success('Complaint Submited Successfully')
                e.target.reset()
            }

        } catch (error) {
            console.error(error)
        }
    }

    return (
        <div className="max-w-4xl mx-auto px-4 py-10">
            {/* Page Header */}
            <div className="text-center mb-8">
                <h1 className="text-4xl text-blue-600">
                    Oumboo Customer Complaint Center
                </h1>
                <p className="text-gray-600 mt-2">
                    Please let us know if there are any issues with the product or the delivery.
                </p>
            </div>

            {/* Complaint Submission Form */}
            <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-6 mb-10">
                <h2 className="text-xl font-semibold text-gray-800 mb-4 border-b pb-2">
                    Submit a New Complaint
                </h2>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {/* Your Name */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Your Name <span className="text-red-500">*</span>
                            </label>
                            <input
                                type="text"
                                name="yourName"
                                required
                                placeholder="Your Name"
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                            />
                        </div>

                        {/* Pnone Number */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Phone Number
                            </label>
                            <input
                                type="number"
                                name="phoneNumber"
                                required

                                placeholder="Phone Number"
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                            />
                        </div>

                        {/* Product Name */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Product Name <span className="text-red-500">*</span>
                            </label>
                            <input
                                type="text"
                                name="productName"
                                required
                                placeholder="Product Name"
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                            />
                        </div>

                        {/* Brand Name */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Brand Name <span className="text-red-500">*</span>
                            </label>
                            <input
                                type="text"
                                name="brandName"
                                required
                                placeholder="Brand Name"
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                            />
                        </div>


                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {/* Complaint Category */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Issue Category <span className="text-red-500">*</span>
                            </label>
                            <select
                                name="category"
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-white focus:outline-none focus:border-blue-500"
                            >
                                <option value="Damaged Product">Damaged / Broken Product</option>
                                <option value="Wrong Item">Wrong Item Delivered</option>
                                <option value="Late Delivery">Late Delivery</option>
                                <option value="Seller Behavior">Deliveryman Behavior</option>
                                <option value="Other">Other</option>
                            </select>
                        </div>
                    </div>

                    {/* Description */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Complaint Details <span className="text-red-500">*</span>
                        </label>
                        <textarea
                            name="description"
                            required
                            rows="4"
                            placeholder="Describe your problem in detail..."
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                        ></textarea>
                    </div>

                    <div className="flex justify-end">
                        <button
                            type="submit"
                            className="px-6 py-2.5 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700 hover:text-white transition cursor-pointer"
                        >
                            Submit Complaint
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default Complaint