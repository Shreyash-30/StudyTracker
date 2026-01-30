import Home from "../component/Home.jsx";
import Sidebar from "../component/Sidebar.jsx";
import Page from "../component/Page.jsx";
import {useAddPageContext} from "../context";
 export default function Tracker(){
    const {isAddPageVisible} = useAddPageContext();

    return(
        <>
        <main className="h-screen bg-black">
            <div className="grid grid-cols-2 gap-4  md:grid-cols-12">
                <section className="col-span-2 md:col-span-2 bg-gray-700 max-w-screen-7xl ">
                    <Sidebar/>
                    </section>
                <section className="col-span-10 md:col-span-10 ">
                 {
                    isAddPageVisible ? <Page/> : <Home/>
                 }
                </section>

            </div>
    

            
        </main>
        </>
    )
 }