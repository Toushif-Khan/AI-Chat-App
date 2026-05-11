import { Ellipsis, Phone, Video } from 'lucide-react'
import React from 'react'

function Header({ activeChat }) {
  return (
    <div className='flex w-full items-center justify-between px-5 py-4 bg-white/10 backdrop-blur-md border-b border-white/10'>
      <div className='flex items-center gap-5'>
        <img className="size-14 rounded-full border-2 border-purple-400 object-cover" src={activeChat.imgsrc} />
        <span className='text-2xl font-semibold tracking-wide'>{activeChat.name}</span>
      </div>
      <div className='flex gap-6 pr-2 text-gray-200'>
        <div  onClick={()=> alert("Calling feature will come soon")} className='p-2 rounded-xl hover:bg-purple-500/30 transition-all duration-300 cursor-pointer'>
        <Phone />
        </div>

        <div  onClick={()=> alert("videocalling feature will come soon")} className='p-2 rounded-xl hover:bg-purple-500/30 transition-all duration-300 cursor-pointer'>
        <Video />
        </div>

        <div className='p-2 rounded-xl hover:bg-purple-500/30 transition-all duration-300 cursor-pointer'>
        <Ellipsis />
        </div>
      </div>
    </div>
  )
}

export default Header