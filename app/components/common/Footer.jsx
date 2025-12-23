import Image from 'next/image'
import React from 'react'

export const Footer = () => {
  return (
    <div className='max-w-[1440px] w-full mx-auto px-8 py-[21px] bg-[#252D3D] flex justify-between gap-4 items-center'>
        <p className='text-[#9CA3AF] font-[inter]'>© 2025 - Copyright: <span className='text-white' >World of Interns</span></p>
        <div className='flex gap-5 items-center'>
            <p className='font-[poppins] text-white'>Follow us:</p>
            <Image src="/images/linkedin-icon.png" alt='linked-in' height={24} width={24} />
        </div>
    </div>
  )
}
