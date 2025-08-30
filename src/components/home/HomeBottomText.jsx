import React from 'react'
import { Link } from 'react-router-dom'

function HomeBottomText() {
  return (
    <div className='flex items-center justify-center gap-4 bottom-4  absolute w-full font-stretch-200%'>
      <Link to='/projects' className='text-[6.5vw] rounded-full leading-[6vw] pt-0 border-4 border-white px-5 hover:border-[#D3FD50] hover:text-[#D3FD50]'>PROJECTS</Link>
      <Link to='/agence' className='text-[6.5vw] rounded-full leading-[6vw] pt-0 border-4 border-white px-5 hover:border-[#D3FD50] hover:text-[#D3FD50]'>AGENCE</Link>
    </div>
  )
}

export default HomeBottomText