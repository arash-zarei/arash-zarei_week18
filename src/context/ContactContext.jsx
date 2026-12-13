import { createContext, useEffect, useReducer, useState } from "react";
import { reducer } from "../reducer/reducers";

import {
  getContacts,
  createContact,
  editContact,
  deleteContact,
  deleteContacts,
} from "../services/contactService";
import { toast } from "react-toastify";

// eslint-disable-next-line react-refresh/only-export-components
export const ContactContext = createContext();

function ContactProvider({ children }) {
  const [contactsList, dispatch] = useReducer(reducer, []);

  const [selectGroup, setSelectGroup] = useState(false);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let ignore = false;

    const fetchContacts = async () => {
      try {
        const contacts = await getContacts();
        if (!ignore) {
          dispatch({
            type: "SET_CONTACTS",
            payload: contacts,
          });
        }
      } catch (error) {
        if (!ignore) {
          setError(error.response?.data?.message || error.message);
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    };

    fetchContacts();

    return () => {
      ignore = true;
    };
  }, []);

  const updateContacts = async (action) => {
    setError(null);
    try {
      switch (action.type) {
        case "ADD_CONTACT": {
          const newContact = await createContact(action.payload);
          dispatch({
            type: "ADD_CONTACT",
            payload: newContact,
          });
          return newContact;
        }

        case "EDIT_CONTACT": {
          const updatedContact = await editContact(action.payload);
          dispatch({
            type: "EDIT_CONTACT",
            payload: updatedContact,
          });
          return updatedContact;
        }

        case "REMOVE_CONTACT": {
          await deleteContact(action.payload);
          dispatch(action);
          break;
        }

        case "REMOVE_ALL_CONTACT": {
          await deleteContacts(action.payload);
          dispatch(action);
          break;
        }

        default:
          throw new Error("عملیات نامعتبر است.");
      }
    } catch (error) {
      setError(error.response?.data?.message || error.message);

      try {
        const contacts = await getContacts();
        dispatch({
          type: "SET_CONTACTS",
          payload: contacts,
        });
      } catch {
        toast.error("خطایی رخ داده است!");
      }
      throw error;
    }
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
        loading,
        error,
      }}
    >
      {children}
    </ContactContext.Provider>
  );
}

export default ContactProvider;
