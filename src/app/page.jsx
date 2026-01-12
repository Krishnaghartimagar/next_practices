"use client"
import React, { useEffect,useState } from 'react'
import Link from 'next/link'
function page() {
  let [data,setData]=useState([])
  useEffect(()=>{
    fetch('https://dummyjson.com/products').then(a=>a.json()).then(b=>setData(b.products))
  },[])

  return (
    <div>
      <h2>Home page</h2>
      <div className="grid grid-cols-6 ">
        {data.map((a)=>(
          <div className='border p-2' key={a.id}>
            <img src={a.thumbnail} alt="" />
            <Link href={`/product/${a.id}`}>
            {a.title} </Link>
            </div>
        ))}
      </div>
    </div>
  )
}

export default page
