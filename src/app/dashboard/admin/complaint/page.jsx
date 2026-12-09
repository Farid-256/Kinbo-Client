
'use client'

import { authClient } from "@/lib/auth-client";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";

const Complaint = () => {
const baseUrl = process.env.NEXT_PUBLIC_BASE_URL
const [complaint, setComplaint] = useState([])

   useEffect(() =>{
    const fetchComplaint = async () =>{
        try{
            const { data: tokenData } = await authClient.token()
            const token = tokenData?.token

            const res = await fetch(`${baseUrl}/api/customerComplaint`, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            })
            const data = await res.json()
            setComplaint(data)

        }catch(error){
            console.error(error)
        }
    }
    fetchComplaint()
   }, [baseUrl])

   const handleDelete = async(id) =>{
    const confirmDelete = window.confirm('Are you sure you want to delete this complaint')
    if(!confirmDelete) return

    try{
        const { data: tokenData } = await authClient.token()
        const token = tokenData?.token

        const res = await fetch(`${baseUrl}/api/customerComplaint/${id}`, {
            method: 'DELETE',
            headers: {
                'Content-type' : 'application/json',
                Authorization: `Bearer ${token}`
            }
        })
        const data = await res.json()
        if(data.deletedCount > 0){
            toast.success('Complaint deleted successfully')
        }
    }catch(error){
        console.error(error)
    }
   }



    return (
        <div className="p-4 md:p-8 max-w-6xl mx-auto">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 border-b pb-4">
                <div>
                    <h1 className="text-2xl md:text-3xl font-bold text-blue-600">
                        Customer Complaints
                    </h1>
                    <p className="text-sm text-gray-500 mt-1">
                        Review customer issues, contact buyer & seller, and update resolution status.
                    </p>
                </div>

                <div className="bg-blue-50 text-blue-700 px-4 py-2 rounded-lg font-semibold text-sm self-start md:self-auto">
                    Total Complaints: {complaint.length}
                </div>
            </div>

            {/* Complaint Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {complaint.map((item) => (
                    <div
                        key={item._id}
                        className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm hover:shadow-md transition flex flex-col justify-between"
                    >
                        <div>
                            {/* Top Row: Customer Info & Status Badge */}
                            <div className="flex items-start justify-between gap-2 mb-3">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-700 font-bold flex items-center justify-center shrink-0">
                                        {item.yourName?.charAt(0).toUpperCase() || "C"}
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-gray-800">
                                            {item.yourName}
                                        </h3>
                                        <p className="text-xs font-medium text-blue-600">
                                            Phone: {item.phoneNumber || item.pnoneNumber}
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* Product & Brand Info */}
                            <div className="bg-gray-50 rounded-lg p-3 mb-3 text-sm space-y-1">
                                <p className="text-gray-700">
                                    <span className="font-semibold">Product:</span> {item.productName}
                                </p>
                                <p className="text-gray-700">
                                    <span className="font-semibold">Brand / Seller:</span> {item.brandName}
                                </p>
                                <p className="text-gray-700">
                                    <span className="font-semibold">Issue Type:</span>{" "}
                                    <span className="text-red-600 font-medium">{item.issueType}</span>
                                </p>
                            </div>

                            {/* Description */}
                            <p className="text-sm text-gray-600 leading-relaxed mb-4">
                                {item.description}
                            </p>
                        </div>

                        {/* Bottom Actions */}
                        <div className="pt-3 border-t border-gray-100 flex items-center justify-between gap-2">
                            <span className="text-xs text-gray-400">
                                {item.createdAt ? new Date(item.createdAt).toLocaleDateString() : ""}
                            </span>

                            <div>
                                <button onClick={() =>handleDelete(item._id)} type="button" className="px-3 py-1.5 text-xs font-semibold bg-red-50 text-red-600 hover:bg-red-100 rounded-md transition cursor-pointer">
                                    Delete
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Complaint;