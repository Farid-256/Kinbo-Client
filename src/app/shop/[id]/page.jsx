import AddToCartSection from "@/components/AddToCartSection";
import { getSellerCompany } from "@/lib/api/products";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import Image from "next/image";
import Link from "next/link";
import { FaTruck, FaShieldAlt, FaUndoAlt } from "react-icons/fa";
import { IoArrowBack } from "react-icons/io5";

const ProductDetails = async ({ params }) => {
    const { id } = await params;
    const { token } = await auth.api.getToken({
        headers: await headers()
    });

    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;
    const res = await fetch(`${baseUrl}/api/products/${id}`, {
        headers: {
            authorization: `Bearer ${token}`
        },
        cache: "no-store"
    });
    const product = await res.json();

    if (!product || product.error) {
        return (
            <div className="max-w-7xl mx-auto p-6 text-center py-16">
                <p className="text-xl font-semibold text-gray-700">Product not found</p>
                <Link href="/" className="inline-flex items-center gap-2 text-blue-600 font-semibold hover:underline mt-4">
                    <IoArrowBack />
                    Back to Shop
                </Link>
            </div>
        );
    }

    const company = await getSellerCompany(product.sellerId);

    // Market Price vs Oumboo Price logic (with legacy fallback)
    const marketPrice = Number(product.marketPrice ?? product.price) || 0;
    const rawOumbooPrice = Number(product.oumbooPrice);

    const hasOumbooPrice =
        product.oumbooPrice !== null &&
        product.oumbooPrice !== undefined &&
        product.oumbooPrice !== '' &&
        !Number.isNaN(rawOumbooPrice) &&
        rawOumbooPrice > 0 &&
        rawOumbooPrice < marketPrice;

    const legacyDiscount = Number(product.discountPrice);
    const hasLegacyDiscount =
        !hasOumbooPrice &&
        legacyDiscount > 0 &&
        legacyDiscount < marketPrice;

    const oumbooPrice = hasOumbooPrice
        ? rawOumbooPrice
        : hasLegacyDiscount
            ? legacyDiscount
            : marketPrice;

    const hasDiscount = oumbooPrice < marketPrice;
    const saveAmount = hasDiscount ? marketPrice - oumbooPrice : 0;

    return (
        <div className="max-w-7xl mx-auto p-4 sm:p-6">

            {/* Back Link */}
            <Link href="/" className="inline-flex items-center gap-2 text-blue-600 font-semibold hover:underline mb-6">
                <IoArrowBack />
                Back to Shop
            </Link>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10 bg-white rounded-3xl shadow-sm border border-gray-100 p-4 sm:p-6 md:p-8">
                {/* Left: Product Image */}
                <div className="lg:sticky lg:top-24 lg:self-start">
                    <div className="relative w-full aspect-4/3 sm:aspect-square bg-gray-100 rounded-2xl overflow-hidden border border-gray-100">
                        <Image
                            src={product.image}
                            alt={product.name}
                            fill
                            sizes="(max-width: 1024px) 100vw, 50vw"
                            className="object-cover object-center"
                            unoptimized
                            priority
                        />
                    </div>

                    {/* Company Badge — moved below image so product photo stays clean */}
                    <div className="mt-3 flex items-center justify-between gap-2">
                        <span className="inline-block bg-blue-50 text-blue-700 text-xs font-semibold px-3.5 py-1.5 rounded-full border border-blue-100 uppercase tracking-wide">
                            {company?.companyName || product.companyName || 'Brand Name'}
                        </span>
                        {product.category && (
                            <span className="text-xs font-medium text-gray-500 bg-gray-100 px-3 py-1 rounded-full">
                                {product.category}
                            </span>
                        )}
                    </div>
                </div>

                {/* Right: Product Info */}
                <div className="flex flex-col">

                    {/* Title */}
                    <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 leading-snug">
                        {product.name}
                    </h1>

                    {/* Price Section: Market vs Oumboo + Save */}
                    <div className="mt-5 space-y-2">
                        {hasDiscount ? (
                            <>
                                <div className="flex flex-col">
                                    <div className="flex items-center gap-2 text-gray-400">
                                        <span className="text-sm">Market Price:</span>
                                        <span className="text-xl line-through">{marketPrice}/-</span>
                                    </div>

                                    <div className="flex flex-wrap items-center gap-3">
                                        <div className="flex items-baseline gap-2">
                                            <span className="text-sm text-gray-500">Oumboo Price:</span>
                                            <span className="text-xl sm:text-xl text-blue-700">
                                                {oumbooPrice}/-
                                            </span>
                                        </div>

                                        <span className="text-sm text-green-700 font-semibold bg-green-50 px-3 py-1 rounded-lg">
                                            Save {saveAmount}/-
                                        </span>
                                    </div>
                                </div>
                            </>
                        ) : (
                            <div>
                                <p className="text-xs text-gray-500 mb-0.5">Oumboo Price</p>
                                <span className="text-3xl sm:text-4xl font-bold text-gray-800">
                                    {marketPrice}/-
                                </span>
                            </div>
                        )}
                    </div>

                    {/* Stock */}
                    <div className="mt-4">
                        <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${product.stock > 10
                            ? 'bg-green-100 text-green-700'
                            : product.stock > 0
                                ? 'bg-yellow-100 text-yellow-700'
                                : 'bg-red-100 text-red-700'
                            }`}>
                            {product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
                        </span>
                    </div>

                    {/* Divider */}
                    <div className="border-t border-gray-100 my-6"></div>

                    {/* Description */}
                    <div>
                        <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wide mb-2">
                            Description
                        </h3>
                        <p className="text-gray-600 leading-relaxed">
                            {product.description}
                        </p>
                    </div>

                    {/* Add to Cart */}
                    <AddToCartSection
                        product={{
                            ...product,
                            companyName: company?.companyName || product.companyName || ''
                        }}
                    />


                    {/* Trust Badges */}
                    <div className="grid grid-cols-3 gap-3 mt-8 pt-6 border-t border-gray-100">
                        <div className="flex flex-col items-center text-center gap-1">
                            <FaTruck className="text-blue-600 text-xl" />
                            <span className="text-xs text-gray-600 font-medium">Fast Delivery</span>
                        </div>
                        <div className="flex flex-col items-center text-center gap-1">
                            <FaShieldAlt className="text-blue-600 text-xl" />
                            <span className="text-xs text-gray-600 font-medium">Secure Payment</span>
                        </div>
                        <div className="flex flex-col items-center text-center gap-1">
                            <FaUndoAlt className="text-blue-600 text-xl" />
                            <span className="text-xs text-gray-600 font-medium">Easy Return</span>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default ProductDetails