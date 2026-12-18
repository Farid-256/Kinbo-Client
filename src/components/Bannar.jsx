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
                <div className="w-full h-64 md:h-96 bg-gray-100 flex items-center justify-center rounded-2xl">
                    <p className="text-gray-400">No banner set yet</p>
                </div>
            </div>
        )
    }

    return (
        <div className="w-full mb-6">
            <div className="w-full max-w-7xl mx-auto overflow-hidden rounded-sm shadow-sm bg-[#f5f2ed]">
                <Image
                    src={banner.imageUrl}
                    alt={banner.title || "Banner"}
                    width={1920}
                    height={1080}
                    className="w-full h-auto block"
                    unoptimized
                    priority
                />
            </div>
        </div>
    )
}

export default Bannar
