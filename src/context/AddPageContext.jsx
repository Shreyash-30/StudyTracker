import { createContext, useContext, useState } from "react";

export const AddPageContext = createContext(null);

export const useAddPageContext = () => {
  return useContext(AddPageContext);
};

export function AddPageProvider({ children }) {
  const [isAddPageVisible, setIsAddPageVisible] = useState(false);

  const showAddPage = () => setIsAddPageVisible(true);
  const hideAddPage = () => setIsAddPageVisible(false);

  return (
    <AddPageContext.Provider
      value={{ isAddPageVisible, showAddPage, hideAddPage }}
    >
      {children}
    </AddPageContext.Provider>
  );
}
