import React from 'react'
import Hero from '../components/blog/Hero'
import BlogCard from '../components/blog/BlogCard'
import { blogs } from '../components/blog/Blogs'
import SubFooter from '../components/blog/SubFooter'

const Blog = () => {
  return (
    <div className='w-full h-auto bg-gray flex flex-col justify-center items-center '>
      <Hero/>
      <div className="container mx-auto flex flex-col gap-4 bg-gray">
      {blogs.map((blog) => (
        <BlogCard key={blog.id} {...blog}/>
      ))}
      </div>
      <SubFooter/>
    </div>
  )
}

export default Blog