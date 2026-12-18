'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import { getBanner } from '@/lib/api/products'

const Bannar = () => {
    const [banner, setBanner] = useState(null)

    useEffect(() => {
        const fetchBanner = async () => {
            const data = await getBanner()
            setBanner(data)
        }
        fetchBanner()
    }, [])

    if (!banner?.imageUrl) {
        return (
            <div className="w-full px-4 lg:px-20 py-4">
                <div className="relative w-full aspect-video md:aspect-16/5 bg-gray-100 flex items-center justify-center rounded-2xl">
                    <p className="text-gray-400">No banner set yet</p>
                </div>
            </div>
        )
    }

    return (
        <div className="w-full mb-5 px-4 lg:px-20">
            <div className="relative w-full aspect-16/10 sm:aspect-16/6 md:aspect-16/5 bg-gray-100 overflow-hidden rounded-xl shadow-sm">
                <Image
                    src={banner.imageUrl}
                    alt={banner.title || "Banner"}
                    fill
                    sizes="(max-width: 768px) 100vw, 1200px"
                    className="object-contain bg-white"
                    unoptimized
                    priority
                />
            </div>
        </div>
    )
}

export default Bannar
