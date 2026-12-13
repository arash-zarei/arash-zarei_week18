import { api } from "./config";


export const getContacts = async () => {
  const { data } = await api.get("/contacts");
  return data;
};

export const createContact = async (contact) => {
  const { data } = await api.post("/contacts", contact);
  return data;
};

export const editContact = async (contact) => {
  const { id, ...contactData } = contact;

  const { data } = await api.patch(
    `/contacts/${encodeURIComponent(id)}`,
    contactData,
  );

  return data;
};

export const deleteContact = async (id) => {
  return api.delete(`/contacts/${encodeURIComponent(id)}`);
};

export const deleteContacts = async (ids) => {
  return Promise.all(ids.map((id) => deleteContact(id)));
};
