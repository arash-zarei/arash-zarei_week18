import { createContext, useReducer, useState } from "react";
import { reducer } from "../reducer/reducers";

// eslint-disable-next-line react-refresh/only-export-components
export const ContactContext = createContext();

const getInitialState = () => {
  try {
    return JSON.parse(localStorage.getItem("contacts")) || [];
  } catch {
    return [];
  }
};

function ContactProvider({ children }) {
  const [contactsList, dispatch] = useReducer(
    reducer,
    undefined,
    getInitialState,
  );

  const [selectGroup, setSelectGroup] = useState(false);
  const [search, setSearch] = useState("");

  const updateContacts = (action) => {
    const updatedContacts = reducer(contactsList, action);
    localStorage.setItem("contacts", JSON.stringify(updatedContacts));
    dispatch(action);
  };

  const filteredContacts = contactsList.filter((contact) =>
    `${contact.name} ${contact.email} ${contact.phone} ${contact.job}`
      .toLowerCase()
      .includes(search.toLowerCase().trim()),
  );

  return (
    <ContactContext.Provider
      value={{
        contactsList,
        updateContacts,
        selectGroup,
        setSelectGroup,
        search,
        setSearch,
        filteredContacts,
      }}
    >
      {children}
    </ContactContext.Provider>
  );
}

export default ContactProvider;
