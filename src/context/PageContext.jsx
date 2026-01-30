import { createContext, useContext, useState } from "react";

export const PageContext = createContext(null);

export const usePageContext = () => {
  return useContext(PageContext);
};

export function PageProvider({ children }) {
  
  const [pages, setPages] = useState([]);

  const addPage = (page) => {
    setPages(prev => [...prev, page]);
  };

  const removePage = (pageId) => {
    setPages(prev => prev.filter(p => p.id !== pageId));
  };

  const clearPages = () => {
    setPages([]);
  };

  return (
    <PageContext.Provider
      value={{ pages, addPage, removePage, clearPages }}
    >
      {children}
    </PageContext.Provider>
  );
}
