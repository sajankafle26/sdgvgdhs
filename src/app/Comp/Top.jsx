"use client"
import Image from 'next/image';
import Link from 'next/link';
import React, { useEffect, useState } from 'react'
import { AiOutlineGlobal } from "react-icons/ai";
import { FaFacebook } from "react-icons/fa";
function Top() {
    let [data, setData]=useState([])
    useEffect(()=>{
        fetch('https://bankingkhabar.com/wp-json/wp/v2/categories').then(a=>a.json()).then(b=>setData(b))
    },[])
  return (
    < >
      <section className='bg-[#1A1A2E] text-white py-2 items-center text-sm'>
        <div className='container mx-auto flex justify-between'>
            <div>वि सं २०८३ बैशाख २५ शुक्रवार</div>
            <div className='flex gap-2 items-center'> <AiOutlineGlobal /> English  <FaFacebook /></div>
        </div>
      </section>
      <header className='py-6'>
        <div className="container mx-auto flex justify-between">
            <Link href="/">
            <Image src="/logo.jpg" width="240" height="190"/>
            </Link>
             <img className='w-[600px]' src="https://bankingkhabar.com/wp-content/uploads/2026/03/subisu.jpeg" alt="" />

        </div>
      </header>
      <nav className='bg-[#1A1A2E] py-2 text-white'>
        <div className="container mx-auto">
            <ul className='flex gap-4 justify-between'>
                <li><Link href="/">मुख्य पेज</Link></li>
            {data.map(a=><li key={a.name}><Link href={`/cat/${a.id}`}>{a.name}</Link></li>)}
            </ul>
        </div>
      </nav>
    </ >
  )
}

export default Top
