'use client'

import { getProductById, updateProduct } from '@/lib/api/products'
import { useSession } from '@/lib/auth-client'
import Image from 'next/image'
import Link from 'next/link'
import { useRouter, useParams } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import { toast } from 'react-toastify'
import { FaCloudUploadAlt, FaSpinner } from 'react-icons/fa'

const EditProduct = () => {
    const { data: session, isPending } = useSession()
    const user = session?.user
    const router = useRouter()
    const params = useParams()
    const productId = params.id

    const [product, setProduct] = useState(null)
    const [loading, setLoading] = useState(true)
    const [submitting, setSubmitting] = useState(false)

    const [uploading, setUploading] = useState(false)
    const [imagePreview, setImagePreview] = useState(null)
    const [imageUrl, setImageUrl] = useState('')
    const fileInputRef = useRef(null)

    useEffect(() => {
        if (!productId) return

        const fetchProduct = async () => {
            try {
                const data = await getProductById(productId)
                setProduct(data)
                setImageUrl(data.image)
                setImagePreview(data.image)
            } catch (error) {
                console.error(error)
                toast.error('Failed to load product')
            } finally {
                setLoading(false)
            }
        }
        fetchProduct()
    }, [productId])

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

        const marketPrice = Number(productData.marketPrice)
        const oumbooPrice = productData.oumbooPrice
            ? Number(productData.oumbooPrice)
            : marketPrice

        const updatedData = {
            name: productData.name,
            category: productData.category,
            marketPrice,
            oumbooPrice,
            stock: Number(productData.stock),
            image: imageUrl,
            description: productData.description
        }

        try {
            const result = await updateProduct(productId, updatedData)

            if (result.modifiedCount > 0) {
                toast.success('Product updated successfully!')
                router.push('/dashboard/seller/products')
                router.refresh()
            } else if (result.matchedCount > 0) {
                toast.info('No changes detected')
            } else {
                toast.error('Failed to update product')
            }
        } catch (error) {
            console.error(error)
            toast.error('Something went wrong')
        } finally {
            setSubmitting(false)
        }
    }

    if (isPending || loading) {
        return <h3 className="text-center py-20 text-gray-500">Loading...</h3>
    }

    if (!user) {
        return <h3 className="text-center py-20 text-red-500">Please Login</h3>
    }

    if (!product) {
        return <h3 className="text-center py-20 text-red-500">Product not found</h3>
    }

    const initialOumbooPrice = product.oumbooPrice ?? ''
    const initialMarketPrice = product.marketPrice ?? product.price ?? ''

    return (
        <div className="p-6 max-w-4xl mx-auto">
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h1 className="text-3xl font-bold text-gray-800">Edit Product</h1>
                    <p className="text-gray-500 mt-1">Update the details of your product.</p>
                </div>
                <Link href="/dashboard/seller/products" className="text-blue-600 font-semibold hover:underline">
                    Back to Products
                </Link>
            </div>

            <form onSubmit={handleSubmit} className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-gray-100 space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Product Name</label>
                        <input
                            type="text"
                            name="name"
                            defaultValue={product.name}
                            required
                            className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                        <select
                            name="category"
                            defaultValue={product.category}
                            required
                            className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                        >
                            <option value="">Select Category</option>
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

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Oumboo Price (৳)</label>
                        <input
                            type="number"
                            name="oumbooPrice"
                            defaultValue={initialOumbooPrice}
                            placeholder="খালি রাখলে discount থাকবে না"
                            className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Market Price (৳)</label>
                        <input
                            type="number"
                            name="marketPrice"
                            defaultValue={initialMarketPrice}
                            required
                            className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Stock Quantity</label>
                        <input
                            type="number"
                            name="stock"
                            defaultValue={product.stock}
                            required
                            className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>
                </div>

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

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Product Description</label>
                    <textarea
                        name="description"
                        defaultValue={product.description}
                        required
                        rows="4"
                        className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                    ></textarea>
                </div>

                <div className="pt-4 border-t border-gray-100 flex gap-3">
                    <button
                        type="submit"
                        disabled={submitting || uploading}
                        className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg transition shadow-md cursor-pointer disabled:bg-blue-300"
                    >
                        {submitting ? 'Updating...' : 'Update Product'}
                    </button>
                    <Link
                        href="/dashboard/seller/products"
                        className="px-8 py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold rounded-lg transition"
                    >
                        Cancel
                    </Link>
                </div>
            </form>
        </div>
    )
}

export default EditProduct