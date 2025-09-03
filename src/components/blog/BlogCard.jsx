import React from 'react'
const BlogCard = ({image, title, details}) => {
  return (
    <div>
        <div className="flex flex-col md:flex-row gap-2 p-8 md:p-12 rounded-md mx-4 bg-gray shadow-xl group hover:bg-gradient-to-b hover:from-gray-900 hover:gray-900 transition-colors duration-1000">
            <div className="w-full overflow-hidden md:w-1/2 rounded-xl">
            <img src={image} alt="" className='w-full object-cover  group-hover:scale-110 duration-300 cursor-pointer'/>
            </div>
            <div className="text-white font-grotesk w-full md:w-1/2 space-y-7 px-3">
                <h1 className='text-4xl font-bold'>{title}</h1>
                <p className='text-base md:text-lg font-medium '>{details} […]</p>
            </div>
        </div>
    </div>
  )
}

export default BlogCard