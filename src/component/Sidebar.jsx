import {useState} from "react";
import {usePageContext, useAddPageContext} from "../context";

export default function Sidebar(){
    const { pages} = usePageContext();
  

        return(
        <>
        <div>
            <aside className="h-screen  p-4  border-r border-gray-600 ">
            <h2 className="text-white text-xl font-bold mb-4">Pages</h2>
            <div className="flex flex-col gap-4 overflow-y-auto h-[80vh] ">
                {pages.map((page)=>(
                    <div className="flex items-center justify-between">
                        <h1 className=" text-md font-md text-xl text-white">{page.title}</h1>

                    </div>
                ))}
            </div>
            </aside>
        </div>
        </>
    )
}