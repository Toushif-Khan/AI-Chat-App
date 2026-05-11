import React from 'react'
import {CircleUserRound, Inbox, MessageCircle, Phone, User} from "lucide-react";
function Sidebar() {
  const sidebarItems = [
    {id:1, name:"messages" , icon : MessageCircle},
    {id:2, name:"call"   , icon : Phone},
    {id:3, name:"inbox" , icon: Inbox},
    {id:4, name:"group" , icon: User},
    {id:5, name:"profile", icon: CircleUserRound}
  ]
  return (
    <div className='flex justify-around py-4 bg-white/10 backdrop-blur-md rounded-b-2xl border-b border-white/10'>
      {
        sidebarItems.map((items)=>(
          <div key={items.id} onClick={()=> {if(items.name == "messages" ){ alert(" already opened")} else{alert(`${items.name} will come soon`)}}} className='p-2 rounded-xl hover:bg-purple-500/30 transition-all duration-300 cursor-pointer' ><items.icon size={24} /></div>
        ))
      }
    </div>
  )
}

export default Sidebar