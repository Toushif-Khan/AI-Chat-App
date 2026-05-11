import React, { useEffect, useRef } from "react";

function Messages({messages , loading}) {

  const bottomref = useRef();

      useEffect(()=>{
        bottomref.current.scrollIntoView({behavior:"smooth"})
      },[messages])

  return (
    <div className="flex flex-col flex-1 overflow-y-auto gap-4 p-4">

        { messages.map((items)=>(
          <div className={`flex transition-all duration-300 ${
    items.sender === "me" ? "justify-end" : "justify-start"
      }`}>

        <div className={`max-w-[65%] px-4 py-3 rounded-2xl shadow-md transition-all duration-300
      ${
        items.sender === "me"
        ? "bg-gradient-to-r from-violet-500 to-fuchsia-500 text-white"
          : "bg-white/10 backdrop-blur-md border border-white/10 text-gray-100"
        }`}>
          {items.text}

          <span className="text-[10px] opacity-60 pl-3">{items.time}</span>

        </div>
      </div>
      ))}

  {loading && (
  <div className="flex justify-start">
    <div className="bg-white/10 backdrop-blur-md border border-white/10 px-4 py-3 rounded-2xl flex gap-1">
      <span className="w-2 h-2 bg-purple-300 rounded-full animate-bounce"></span>

      <span className="w-2 h-2 bg-purple-300 rounded-full animate-bounce [animation-delay:0.2s]"></span>

      <span className="w-2 h-2 bg-purple-300 rounded-full animate-bounce [animation-delay:0.4s]"></span>
    </div>
  </div>
 )}

    <div ref={bottomref}></div>

    </div>
  );
}

export default Messages;
