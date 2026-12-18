'use client'
import { useCart } from "@/context/CartContext";
import { signOut, useSession } from "@/lib/auth-client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { BsCart3 } from "react-icons/bs";
import { IoReorderThreeOutline } from "react-icons/io5";
import { RxCross2 } from "react-icons/rx";



const Navbar = () => {
    const pathName = usePathname()
    const [open, setOpen] = useState(false)
    const { data: session } = useSession()
    const user = session?.user
    const router = useRouter()
    const { cart } = useCart()
    const totalItems = cart.length

    const handleClick = () => {
        setOpen(!open)
    }

    const closeMenu = () => {
        setOpen(false)
    }

    const handleSignOut = async () => {
        await signOut()
        router.push('/auth/login')
    }


    return (
        <>
            <nav className="px-5 md:px-10 lg:px-20 py-2 border-b flex justify-between items-center sticky top-0 z-50 bg-white">

                <div>
                    <Link href='/'><h3 className="text-3xl text-blue-500">
                        <span className="text-blue-600 text-4xl">o</span>
                        <span className="text-blue-500">u</span>
                        <span className="text-blue-400">m</span>
                        <span className="text-blue-300">b</span>
                        <span className="text-blue-200">o</span>
                        <span className="text-blue-100">o</span>

                    </h3></Link>
                </div>

                {/* Desktop Menu */}
                <div className="hidden md:flex gap-5">
                    <Link href='/' className={`text-xl ${pathName === '/' ? 'font-bold text-blue-500' : 'text-xl text-gray-500'}`}>
                        Home</Link>

                    <Link href='/about' className={`text-xl ${pathName === '/about' ? 'font-bold text-blue-500' : 'text-gray-500'}`}>
                        About</Link>

                    <Link href='/dashboard/seller' className={`text-xl ${pathName === '/dashboard/seller' ? 'font-bold text-blue-500' : 'text-gray-500'}`}>Dashboard</Link>
                </div>

                {/* Desktop Cart & Auth */}
                <div className="hidden md:flex items-center gap-10">
                    <Link href='/cart' className="flex flex-col items-center">
                        <h3 className="text-2xl"><BsCart3 /></h3>
                        <div className="flex gap-1">
                            <h3 className="text-xl text-gray-500">My Cart</h3>
                            <h4 className="text-green-500">{totalItems}</h4>
                        </div>
                    </Link>

                    <div>
                        {
                            user ?
                                <button onClick={handleSignOut} className="px-8 py-2 bg-blue-900 font-bold text-yellow-200 cursor-pointer hover:bg-blue-700 hover:text-white">Log Out</button> : <Link href='/auth/login'>
                                    <button className="px-8 py-2 bg-blue-900 font-bold text-yellow-200 cursor-pointer hover:bg-blue-700 hover:text-white">Login</button>
                                </Link>
                        }
                    </div>

                </div>

                {/* Mobile Menu*/}
                <div className="flex md:hidden items-center gap-5">
                    <Link href='/cart' className="flex flex-col items-center">
                        <h3 className="text-2xl"><BsCart3 /></h3>
                        <div className="flex gap-1">
                            <h3 className="text-xl text-gray-500">My Cart</h3>
                            <h4 className="text-green-500">{totalItems}</h4>
                        </div>
                    </Link>

                    <button onClick={handleClick}>
                        {open === false ? <IoReorderThreeOutline className="text-3xl" /> : <RxCross2 className="text-3xl" />}
                    </button>
                </div>

                {/* Mobile Menu Dropdown */}
                {
                    open && (
                        <div className="md:hidden absolute right-4 top-full mt-2 w-48 bg-white border border-gray-200 rounded-lg shadow-xl p-4 z-50">

                            <div className="flex flex-col gap-4 items-end">

                                <Link onClick={closeMenu} href='/'
                                    className={`text-xl ${pathName === '/' ? 'font-bold text-blue-500' : 'text-gray-500'}`}>
                                    Home
                                </Link>

                                <Link onClick={closeMenu} href='/dashboard/seller'
                                    className={`text-xl ${pathName === '/dashboard/seller' ? 'font-bold text-blue-500' : 'text-gray-500'}`}>
                                    Dashboard
                                </Link>

                                <Link onClick={closeMenu} href='/about'
                                    className={`text-xl ${pathName === '/about' ? 'font-bold text-blue-500' : 'text-gray-500'}`}>
                                    About
                                </Link>

                                <div>
                                    {
                                        user ?
                                            <button onClick={() => { handleSignOut(); closeMenu(); }}
                                                className="w-full px-8 py-2 bg-blue-900 font-bold text-yellow-200 cursor-pointer hover:bg-blue-700 hover:text-white rounded">
                                                Log Out
                                            </button>
                                            :
                                            <Link href='/auth/login'>
                                                <button onClick={closeMenu}
                                                    className="w-full px-8 py-2 bg-blue-900 font-bold text-yellow-200 cursor-pointer hover:bg-blue-700 hover:text-white rounded">
                                                    Login
                                                </button>
                                            </Link>
                                    }
                                </div>

                            </div>
                        </div>
                    )
                }
        </nav >

        </>
    )
}

export default Navbar