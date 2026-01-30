import Home from "./component/Home.jsx";
import { usePageContext, useAddPageContext } from "./context";
import { AddPageProvider, PageProvider } from "./context";
import {useState, useEffect} from "react";
import Tracker from "./pages/Tracker.jsx";
function App() {
  
  const [pages, setPages] = useState([]);
  const addPage = ()=>{
    setPages((prevPages)=>[...prevPages, {id: prevPages.length + 1, ...pages}]);
  }
  const removePage = (pageId)=>{
    setPages((prevPages)=> prevPages.filter((page)=> page.id !== pageId));
  }
  const clearPages = ()=>{
    setPages([]);
  } 

  useEffect(()=>{
    const pages = JSON.parse(localStorage.getItem("pages"));
    if(pages){
      setPages(pages);
    }
  },[]);
  
  useEffect(()=>{
    localStorage.setItem("pages", JSON.stringify(pages));
  }, [pages]);

  const [isAddPageVisible, setIsAddPageVisible] = useState(false);
  const hideAddPage = ()=>{
    setIsAddPageVisible(false);
  }
  const showAddPage = ()=>{
    setIsAddPageVisible(true);  

  }

  return (
   
    <PageProvider value={{pages, addPage, removePage, clearPages}}>
      <AddPageProvider value={{isAddPageVisible, showAddPage, hideAddPage}}>
   <Tracker/>
      </AddPageProvider>
    </PageProvider>    
     
    
      
  )
}

export default App
