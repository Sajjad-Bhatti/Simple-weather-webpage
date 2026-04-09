import React from 'react'

export default function Category({ finalCategory, setCatName }) {

  let cat = finalCategory.map((v, i) => {

    return (
      <li onClick={() => setCatName(v)} key={i} className=' li cursor-pointer bg-[#ccc]  text-[20px] font-serif  rounded-md' >{v}</li>
    )

  })

  return (
    <div>
      <h3 className='text-[25px] font-[500px] p-[10px]'>Product Category</h3>
      <ul>

        {cat}

      </ul>
    </div>


  )

}
