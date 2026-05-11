import { Search } from "lucide-react";
import React from "react";

function TabOptions() {
  return (
    <div className=" flex flex-col h-36 justify-between  pb-1">
      <div className="text-4xl text-center font-bold bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">Chat</div>
      <div className="flex">
        <button className="pl-18 text-xl text-purple-600">Direct</button>
        <span className="pr-4 pl-4">|</span>
        <button onClick={()=>alert("group feature will come soon")}  className="text-xl text-purple-600"> Groups</button>
      </div>
      <div className="relative">
        <Search
          className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
          size={18}
        />
        <input
          className="w-full pl-10 pr-3 py-3 outline-none rounded-2xl bg-white/10 backdrop-blur-md border border-white/10 text-white placeholder:text-gray-300"
          type="text"
          onClick={()=> alert("limited friends no use of searching")}
          placeholder="search"
        />
      </div>
    </div>
  );
}

export default TabOptions;
