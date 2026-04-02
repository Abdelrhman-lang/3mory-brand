"use client"
import { UserButton, useUser } from '@clerk/nextjs'
import { XLogoIcon, InstagramLogoIcon, UserCircleIcon } from '@phosphor-icons/react'
import { FacebookLogoIcon } from '@phosphor-icons/react/dist/ssr'
import { UserIcon } from 'lucide-react'
import Link from 'next/link'

import React from 'react'

const socialIcons = [
    { id: 1, icon: FacebookLogoIcon },
    { id: 2, icon: XLogoIcon },
    { id: 3, icon: InstagramLogoIcon },
]
export default function SubHead() {
    const { isSignedIn, isLoaded } = useUser()

    if (!isLoaded) return null

    return (
        <section className='bg-[#4a6d97] p-3 hidden md:block'>
            <div className='container mx-auto'>
                <div className='flex items-center justify-between'>
                    <div className='flex items-center gap-5'>
                        {socialIcons.map((icon) => {
                            return (
                                <div className='w-[30px] h-[30px] bg-white rounded-full flex items-center justify-center group'>
                                    <a href="#" className='group-hover:text-accent transition-colors duration-300'>
                                        <icon.icon size={20} />
                                    </a>
                                </div>
                            )
                        })}
                    </div>
                    <div className='flex items-center gap-5'>
                        <div>
                            <select className='bg-transparent border-none outline-none text-white hover:text-accent transition-colors duration-300 cursor-pointer'>
                                <option value="en" className='text-black'>English</option>
                                <option value="ar" className='text-black'>Arabic</option>
                            </select>
                        </div>
                        <div className='flex items-center justify-center'>
                            {isSignedIn ? <UserButton /> : <div className='flex items-center gap-2 hover:text-accent transition-colors duration-300 text-white'>
                                <UserCircleIcon size={20} />
                                <Link href={"/sign-in"}>Sign in</Link>
                            </div>}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
