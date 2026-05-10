"use client"
import Image from 'next/image';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import React, { useEffect, useState } from 'react'

function page( ) {
    let {cid}=useParams()
     let [data, setData]=useState([])
        useEffect(()=>{
            fetch(`https://bankingkhabar.com/wp-json/wp/v2/posts?categories=${cid}`).then(a=>a.json()).then(b=>setData(b))
        },[cid])
  return (
    < >
      <section>
        <div className="container mx-auto">
            <div className="  p-5">
                <h4 className='text-2xl font-bold'>Post List </h4>
                <div className="grid grid-cols-4 gap-5">
                    {data.map(a=>(
                        <div className='border p-2 bg-white'>
                             <h2 className='font-bold py-4'> {a.title.rendered}</h2>
                            <img className='inline hover:scale-105 duration-300 ease-in' src={a.featured_image_src} alt="" />
                        </div>
                    ))}
                </div>
            </div>
        </div>
      </section>
    </ >
  )
}

export default page
