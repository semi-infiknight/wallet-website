import React from 'react'
import GasChecker from '../../components/GasChecker'

const page = () => {
  return (
    <div className="bg-black overflow-hidden w-full text-white h-screen">
        <p className="text-center text-xl md:text-2xl lg:text-3xl pt-[3%] font-semibold">Gas checker</p>
        <GasChecker />
    </div>
  )
}

export default page

