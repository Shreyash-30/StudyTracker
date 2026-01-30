import { usePageContext, useAddPageContext } from "../context";
import { useState } from "react";
export default function Page() {
  const { addPage } = usePageContext();
  const { isAddPageVisible, showAddPage, hideAddPage } = useAddPageContext();
  const [page, setPage] = useState({id: "", title: "", content: []});

  const handleAddPage=()=>{
    addPage(page);
    hideAddPage();
    console.log(page);
  }

  return <>


 <div className=" h-screen flex justify-center ">
    <div className="w-full max-w-7xl mx-auto p-4 flex items-center justify-center mb-4 px-6  ">
        <div className="flex flex-col justify-between items-center mb-4 w-120 bg-white p-4 rounded-2xl shadow-lg ">
            <div className="flex items-center w-full flex-row justify between gap-4 " >
                <h1 className="text-center text-[20px] font-medium ">Enter Title:</h1>
                <input type="text"
                        className="border-1 black flex-1 rounded-lg p-2 outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                        placeholder= "Enter title here" 
                        value = {page.title}
                        onChange = {(e)=> setPage({...page, title: e.target.value})}

                        />

            </div>

            <div className="flex flex-col items-center justify-center w-full mt-4 gap-4 ">
                 <div className="flex items-center w-full flex-row justify between gap-4 " >
                <h1 className="text-center text-[20px] font-medium ">Enter Goal:</h1>
                <input type="text"
                        className="border-1 black flex-1 rounded-lg p-2 outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                        placeholder= "Enter Goal here" 
                       
                        onChange = {(e)=> setPage({...page, content: [...page.content, {id: page.content.length + 1, goal: e.target.value}]})}


                        />


            </div>
                </div>
            <div className="w-full flex items-center justify-end mt-4 ">
                <button 
                className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition cursor-pointer"
                onClick={handleAddPage}
                >
                    Add Page
                </button>
                </div>
        </div>



     </div>

    
    </div>
   
 
  </>;
}
