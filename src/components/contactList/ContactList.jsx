import { useContext, useState } from "react";
import ContactItem from "../contactItem/ContactItem";
import Modal from "../modal/Modal";
import styles from "./ContactList.module.css";
import ContactForm from "../contactForm/ContactForm";
import { toast } from "react-toastify";
import { ContactContext } from "../../context/ContactContext";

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
  const [errors, setErrors] = useState({});
  const { filteredContacts, updateContacts } = useContext(ContactContext);

  const removeContactHandler = () => {
    updateContacts({
      type: "REMOVE_CONTACT",
      payload: openRemoveModal,
    });
    setOpenRemoveModal(false);
    toast("مخاطب حذف شد.");
  };

  const editContactHandler = () => {
    const newErrors = {};

    if (!contact.name.trim()) {
      newErrors.name = "نام را وارد کنید.";
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact.email)) {
      newErrors.email = "ایمیل معتبر نیست.";
    }

    if (!/^09\d{9}$/.test(contact.phone)) {
      newErrors.phone = "شماره موبایل معتبر نیست.";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length) return;

    const updatedContact = {
      ...contact,
      name: contact.name.trim(),
      email: contact.email.trim(),
      phone: contact.phone.trim(),
    };

    updateContacts({
      type: "EDIT_CONTACT",
      payload: updatedContact,
    });

    setOpenEditModal(false);

    setContact({
      id: "",
      name: "",
      email: "",
      phone: "",
      job: "",
    });

    setErrors({});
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
        onClose={() => {
          setOpenEditModal(false);
          setErrors({});
        }}
        onConfirm={editContactHandler}
        confirmText="ویرایش"
        title="ویرایش مخاطب"
      >
        <ContactForm
          contact={contact}
          setContact={setContact}
          errors={errors}
        />
      </Modal>
    </div>
  );
}

export default ContactList;
