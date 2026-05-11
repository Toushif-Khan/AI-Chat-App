import React from "react";
import Sidebar from "./Sidebar";
import TabOptions from "./TabOptions";

function ChatList({setActiveChatId , chats}) {

  return (
    <div className="h-screen flex flex-col gap-3 ">
      <Sidebar />
      <TabOptions />
      <div className=" flex flex-1 flex-col gap-3 overflow-y-auto">
      {chats.map((item)=>(
        <div className="rounded-2xl flex items-center h-20 px-3 mx-2 cursor-pointer transition-all duration-300 bg-white/10 backdrop-blur-md border border-white/10 hover:bg-white/20 hover:scale-[1.01]" key={item.id} onClick={()=>setActiveChatId(item.id)}  ><img src={item.imgsrc} className="size-14 rounded-full object-cover border-2 border-purple-300"/> <span className="text-lg pl-6 font-medium tracking-wide">{item.name}</span></div>
      ))}
        </div>
    </div>
  );
}

export default ChatList;
