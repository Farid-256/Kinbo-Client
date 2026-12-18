import Image from 'next/image';
import Link from 'next/link';

const ProductCard = ({ product, brandName }) => {
    if (!product) return null;

    const marketPrice = Number(product.marketPrice ?? product.price) || 0;
    const rawOumbooPrice = Number(product.oumbooPrice);

    const hasOumbooPrice =
        product.oumbooPrice !== null &&
        product.oumbooPrice !== undefined &&
        product.oumbooPrice !== '' &&
        !Number.isNaN(rawOumbooPrice) &&
        rawOumbooPrice > 0 &&
        rawOumbooPrice < marketPrice;

    const oumbooPrice = hasOumbooPrice ? rawOumbooPrice : marketPrice;
    const saveAmount = hasOumbooPrice ? marketPrice - oumbooPrice : 0;

    return (
        <Link href={`/shop/${product._id}`} className="block h-full group">

            <div className="bg-white rounded-sm shadow-md border border-gray-200 
        overflow-hidden hover:shadow-xs transition-all duration-300 hover:-translate-y-0.2 flex flex-col h-full">

                {/* Image Container (Brand badge removed from overlay) */}
                <div className="relative w-full aspect-4/3 bg-gray-100 overflow-hidden">

                    <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                        className="object-cover object-center"
                        unoptimized
                    />
                </div>

                {/* Product Content */}
                <div className="p-3 sm:p-4 flex flex-col flex-1 border-t border-gray-100">

                    {/* Brand Badge — moved below image */}
                    {brandName && (
                        <div className="mb-2">
                            <span className="inline-block bg-blue-50 text-blue-700 text-xs font-semibold
                                px-2.5 py-1 rounded-full border border-blue-100">
                                {brandName}
                            </span>
                        </div>
                    )}

                    {/* Product Name */}
                    <h3 className="text-sm sm:text-base font-medium text-gray-800
                        line-clamp-2 leading-relaxed group-hover:text-blue-600
                        transition-colors min-h-10">
                        {product.name}
                    </h3>

                    {/* Price Section */}
                    <div className="mt-auto pt-4">

                        {hasOumbooPrice ? (
                            <div className="space-y-2">

                                <div className="flex flex-wrap items-center gap-x-2 gap-y-1">

                                    <span className="text-xs text-gray-400">
                                        Market:
                                    </span>

                                    <span className="text-sm text-gray-400 line-through">
                                        {marketPrice}/-
                                    </span>

                                </div>

                                <div className="flex flex-wrap items-center justify-between gap-2">

                                    <div className="flex items-center gap-x-2">
                                        <p className="text-xs text-gray-500 mb-0.5">
                                            Oumboo:
                                        </p>

                                        <p className="text-lg sm:text-xl text-blue-700">
                                            {oumbooPrice}/-
                                        </p>
                                    </div>

                                    <span className="text-xs font-semibold text-green-700
                                        bg-green-50 px-2.5 py-1.5 rounded-lg">
                                        Save {saveAmount}/-
                                    </span>

                                </div>

                            </div>
                        ) : (

                            <div>
                                <p className="text-xs text-gray-500 mb-0.5">
                                    Oumboo Price
                                </p>

                                <p className="text-lg sm:text-xl font-bold text-gray-800">
                                    {marketPrice}/-
                                </p>
                            </div>

                        )}

                    </div>

                </div>
            </div>
        </Link>
    );
};

export default ProductCard;
