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
  const { filteredContacts, updateContacts } = useContext(ContactContext);

  const removeContactHandler = () => {
    updateContacts({
      type: "REMOVE_CONTACT",
      payload: openRemoveModal,
    });
    setOpenRemoveModal(false);
    toast("مخاطب حذف شد.");
  };

  const editContactHandler = (values, { resetForm }) => {
    const updatedContact = normalizeContact(values);
    updateContacts({
      type: "EDIT_CONTACT",
      payload: updatedContact,
    });
    setOpenEditModal(false);
    resetForm();
    toast("مخاطب ویرایش شد.");
  };

  return (
    <div className={styles["contact-list"]}>
      {filteredContacts.length ? (
        filteredContacts.map((contact) => (
          <ContactItem
            key={contact.id}
            contact={contact}
            setOpenRemoveModal={setOpenRemoveModal}
            setOpenEditModal={setOpenEditModal}
            setContact={setContact}
          />
        ))
      ) : (
        <p>لیست مخاطبین خالی میباشد.</p>
      )}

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
