'use client'

import { creatProduct } from '@/lib/actions/products'
import { useSession } from '@/lib/auth-client'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { toast } from 'react-toastify'
import { useRef, useState } from 'react'
import { FaArrowLeft, FaCloudUploadAlt, FaSpinner } from 'react-icons/fa'
import Image from 'next/image'

const AddProduct = () => {
    const router = useRouter()
    const { data: session } = useSession()
    const user = session?.user


    const [uploading, setUploading] = useState(false)
    const [imagePreview, setImagePreview] = useState(null)
    const [imageUrl, setImageUrl] = useState('')
    const [submitting, setSubmitting] = useState(false)
    const fileInputRef = useRef(null)


    const handleImageUpload = async (e) => {
        const file = e.target.files[0]
        if (!file) return

        if (file.size > 5 * 1024 * 1024) {
            toast.error('Image must be less than 5MB')
            return
        }
        if (!file.type.startsWith('image/')) {
            toast.error('Please select an image file')
            return
        }

        setUploading(true)
        const formData = new FormData()
        formData.append('image', file)

        try {
            const res = await fetch(
                `https://api.imgbb.com/1/upload?key=${process.env.NEXT_PUBLIC_IMGBB_API_KEY}`,
                { method: 'POST', body: formData }
            )
            const data = await res.json()

            if (data.success) {
                setImageUrl(data.data.url)
                setImagePreview(data.data.url)
                toast.success('Image uploaded!')
            } else {
                toast.error('Upload failed')
            }
        } catch (error) {
            console.error(error)
            toast.error('Error uploading image')
        } finally {
            setUploading(false)
        }
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        setSubmitting(true)

        const formData = new FormData(e.currentTarget)
        const productData = Object.fromEntries(formData.entries())

        const variantOptions = productData.variantOptions
            ? productData.variantOptions
                .split(',')
                .map(opt => opt.trim())
                .filter(opt => opt !== '')
            : []

        const submitData = {
            companyName: productData.companyName,
            name: productData.name,
            category: productData.category,
            marketPrice: Number(productData.marketPrice),
            oumbooPrice: Number(productData.oumbooPrice) || 0,
            stock: Number(productData.stock),
            image: imageUrl,
            description: productData.description,
            variantName: productData.variantName || '',
            variantOptions: variantOptions,
            sellerId: user?.id,
            status: 'active'
        }


        try {
            const res = await creatProduct(submitData)

            if (res.insertedId) {
                toast.success('Product added successfully!')
                router.push('/dashboard/seller/products')
            } else {
                toast.error('Failed to add product')
            }
        } catch (error) {
            console.error(error)
            toast.error('Something went wrong')
        } finally {
            setSubmitting(false)
        }
    }

    return (
        <div className="p-6 max-w-4xl mx-auto">

            {/* Page Header */}
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h1 className="text-3xl font-bold text-gray-800">Add New Product</h1>
                    <p className="text-gray-500 mt-1">Fill in the details to add a new product to your store.</p>
                </div>
                <Link href="/dashboard/seller/products" className="flex items-center gap-1 text-blue-600 font-semibold hover:underline">
                    <FaArrowLeft /> Back
                </Link>
            </div>

            <form onSubmit={handleSubmit} className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-gray-100 space-y-6">

                {/* Product Name & Category */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Company Name</label>
                        <input type="text" name="companyName" required placeholder="Your Company Name"
                            className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Product Name</label>
                        <input type="text" name="name" required placeholder="e.g. Refined flour"
                            className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                        <select name="category" required
                            className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white">
                            <option value="">All Categories</option>
                            <option value="Rice">Rice</option>
                            <option value="Flour">Flour</option>
                            <option value="Lentils/Dal">Lentils/Dal</option>
                            <option value="Oil">Oil</option>
                            <option value="Chemical">Chemical</option>
                            <option value="Chicken">Chicken</option>
                            <option value="Fish">Fish</option>
                            <option value="Egg">Egg</option>
                            <option value="Spices">Spices</option>
                            <option value="Others">Others</option>
                        </select>
                    </div>
                </div>

                {/* Price, Discount & Stock */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Market Price</label>
                        <input type="number" name="marketPrice" required placeholder="e.g. 700"
                            className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Oumboo Price</label>
                        <input type="number" name="oumbooPrice" placeholder="e.g. 680"
                            className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Stock Quantity</label>
                        <input type="number" name="stock" required placeholder="e.g. 20"
                            className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
                    </div>
                </div>

                {/*Image Upload (ImgBB) */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                        Product Image <span className="text-red-500">*</span>
                    </label>
                    <div
                        className={`border-2 border-dashed rounded-lg p-6 text-center transition cursor-pointer
                            ${imagePreview ? 'border-green-500 bg-green-50' : 'border-gray-300 hover:border-blue-500'}`}
                        onClick={() => fileInputRef.current?.click()}
                    >
                        <input
                            type="file"
                            ref={fileInputRef}
                            onChange={handleImageUpload}
                            accept="image/*"
                            className="hidden"
                        />

                        {uploading ? (
                            <div className="flex items-center justify-center gap-2">
                                <FaSpinner className="animate-spin text-blue-600" size={24} />
                                <span className="text-gray-600">Uploading...</span>
                            </div>
                        ) : imagePreview ? (
                            <div>
                                <Image
                                    src={imagePreview}
                                    alt="Preview"
                                    width={200}
                                    height={200}
                                    className="mx-auto rounded-lg object-cover max-h-48"
                                    unoptimized
                                />
                                <p className="text-sm text-green-600 mt-2">✅ Click to change image</p>
                            </div>
                        ) : (
                            <div className="flex flex-col items-center gap-2">
                                <FaCloudUploadAlt size={48} className="text-gray-400" />
                                <p className="text-gray-600">Click or drag to upload product image</p>
                                <p className="text-xs text-gray-400">PNG, JPG up to 5MB</p>
                            </div>
                        )}
                    </div>
                </div>

                {/* Description */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Product Description</label>
                    <textarea name="description" required rows="4"
                        placeholder="Write a detailed description about the product..."
                        className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                    ></textarea>
                </div>

                {/* Variant Name & Options */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Variant Type (Optional)
                        </label>
                        <input
                            type="text"
                            name="variantName"
                            placeholder="e.g. Size / Weight / Color"
                            className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                        <p className="text-xs text-gray-400 mt-1">
                            Fashion এ: Size, Food এ: Weight
                        </p>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Variant Options (Optional)
                        </label>
                        <input
                            type="text"
                            name="variantOptions"
                            placeholder="1kg, 500g"
                            className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                        <p className="text-xs text-gray-400 mt-1">
                            Write them separated by commas (,)
                        </p>
                    </div>
                </div>

                {/* Submit Button */}
                <div className="pt-4 border-t border-gray-100">
                    <button
                        type="submit"
                        disabled={submitting || uploading || !imageUrl}
                        className="w-full md:w-auto px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg transition shadow-md cursor-pointer disabled:bg-blue-300"
                    >
                        {submitting ? 'Adding...' : 'Add Product'}
                    </button>
                    {!imageUrl && (
                        <p className="text-xs text-gray-400 mt-2">Please upload a product image first</p>
                    )}
                </div>

            </form>
        </div>
    )
}

export default AddProduct