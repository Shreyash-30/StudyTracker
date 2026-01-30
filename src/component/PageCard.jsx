import { usePageContext } from "../context"
import document from "../assets/document.png"
export default function PageCard({key, page}){
    
    return(
        <>
        <div className=" flex flex-col items-center justify-between p-4 border border-gray-300 rounded-lg m-2 bg-white shadow-md hover:shadow-lg transition cursor-pointer ">
            <div className="w-full flex items-center justify-start overflow-hidden  ">
                <img src={document}
                 alt="document"
                   />
            </div>
            <div className="w-full flex items-center justify-start mt-2  p-2 rounded-lg ">
                <h1 className="text-black text-lg font-medium truncate ">{page.title}</h1>
            </div>

        </div>
        </>
    )
}