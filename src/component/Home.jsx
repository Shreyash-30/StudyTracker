import { useAddPageContext, usePageContext } from "../context"
import PageCard from "./PageCard.jsx"

export default function Home(){
    const {pages} = usePageContext();
    const {isAddPageVisible, showAddPage, hideAddPage} = useAddPageContext();

    const handleAddPage = ()=>{
        showAddPage();
    }


    return(
        <>

        <section className="h-screen bg-black ">
            <div className="mx-auto p-4 max-w-7xl">

                <div className="flex items-center justify-center mb-4 mt-4">
                    <h1 className = "text-white text-2xl font-bold">Hi, Welcome to Study Tracker</h1>
                </div>

                <div className="flex items-center justify-center mb-4 ">
                    <button 
                    className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition cursor-pointer"
                    onClick={handleAddPage}
                    >
                        Add New Page
                    </button>
                </div>

                <div className="flex items-center justify-between mb-4 ">
                    <div className="grid grid-cols-2 md:grid-cols-8">
                        {pages.map((page)=>(
                            <PageCard key={page.id} page={page}/>
                        ))}

                    </div>

                </div>
            </div>
        </section>
        </>
    )
}