import { useContext, useState } from "react";
import ContactItem from "../contactItem/ContactItem";
import Modal from "../modal/Modal";
import styles from "./ContactList.module.css";
import ContactForm from "../contactForm/ContactForm";
import { toast } from "react-toastify";
import { ContactContext } from "../../context/ContactContext";
import { normalizeContact } from "../../helpers/contactHelpers";

function ContactList() {
  const [openRemoveModal, setOpenRemoveModal] = useState(false);
  const [openEditModal, setOpenEditModal] = useState(false);
  const [contact, setContact] = useState({
    id: "",
    name: "",
    email: "",
    phone: "",
    job: "",
  });

  const { filteredContacts, updateContacts, loading, error } =
    useContext(ContactContext);

  const removeContactHandler = async () => {
    try {
      await updateContacts({
        type: "REMOVE_CONTACT",
        payload: openRemoveModal,
      });
      setOpenRemoveModal(false);
      toast.success("مخاطب حذف شد.");
    } catch {
      toast.error("حذف مخاطب ناموفق بود.");
    }
  };

  const editContactHandler = async (values, { resetForm }) => {
    const updatedContact = normalizeContact(values);

    try {
      await updateContacts({
        type: "EDIT_CONTACT",
        payload: updatedContact,
      });
      setOpenEditModal(false);
      resetForm();
      toast.success("مخاطب ویرایش شد.");
    } catch {
      toast.error("ویرایش مخاطب ناموفق بود.");
    }
  };

  if (loading) {
    return <p className={styles['loading-text']}>در حال دریافت مخاطبین...</p>;
  }

  return (
    <div className={styles["contact-list"]}>
      {error && <p role="alert">{error}</p>}
      {filteredContacts.length
        ? filteredContacts.map((contact) => (
            <ContactItem
              key={contact.id}
              contact={contact}
              setOpenRemoveModal={setOpenRemoveModal}
              setOpenEditModal={setOpenEditModal}
              setContact={setContact}
            />
          ))
        : !error && <p>لیست مخاطبین خالی میباشد.</p>}
      <Modal
        isOpen={!!openRemoveModal}
        onClose={() => setOpenRemoveModal(false)}
        onConfirm={removeContactHandler}
      >
        <h3>آیا از حذف مخاطب اطمینان دارید؟</h3>
      </Modal>
      <Modal
        isOpen={openEditModal}
        onClose={() => setOpenEditModal(false)}
        confirmText="ویرایش"
        title="ویرایش مخاطب"
        formId="contact-form"
      >
        <ContactForm contact={contact} onSubmit={editContactHandler} />
      </Modal>
    </div>
  );
}

export default ContactList;
