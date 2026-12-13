import { useContext, useState } from "react";
import styles from "./Header.module.css";
import Modal from "../modal/Modal";
import ContactForm from "../contactForm/ContactForm";
import { toast } from "react-toastify";
import { ContactContext } from "../../context/ContactContext";

function Header() {
  const [openAddForm, setOpenAddForm] = useState(false);
  const [openRemoveModal, setOpenRemoveModal] = useState(false);
  const [contact, setContact] = useState({
    name: "",
    email: "",
    phone: "",
    job: "",
  });
  const [errors, setErrors] = useState({});
  const { selectGroup, setSelectGroup, updateContacts, search, setSearch } =
    useContext(ContactContext);

  const addContactHandler = () => {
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

    const newContact = {
      id: crypto.randomUUID(),
      ...contact,
    };

    updateContacts({
      type: "ADD_CONTACT",
      payload: newContact,
    });

    setOpenAddForm(false);

    setContact({
      name: "",
      email: "",
      phone: "",
      job: "",
    });

    toast("مخاطب جدید اضافه شد.");
  };

  const closeModalHandler = () => {
    setOpenAddForm(false);

    setContact({
      name: "",
      email: "",
      phone: "",
      job: "",
    });

    setErrors({});
  };

  const closeRemoveModal = () => {
    setSelectGroup(false);
    setOpenRemoveModal(false);
  };

  const removeAllSelectedHandler = () => {
    updateContacts({
      type: "REMOVE_ALL_CONTACT",
      payload: selectGroup,
    });
    closeRemoveModal();
    toast("مخاطبین حذف شدند.");
  };

  return (
    <header className={styles["header"]}>
      <p>جستجو در مخاطبین</p>
      <input
        className={`${styles["search-input"]}`}
        type="search"
        name="search"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <div className={styles["action-btns"]}>
        <button
          onClick={() => setOpenAddForm(true)}
          className={`${styles["add-btn"]}`}
        >
          افزودن
        </button>
        {selectGroup ? (
          <>
            <button
              onClick={() => setOpenRemoveModal(true)}
              className={`${styles["delete-btn"]} ${!selectGroup.length ? styles["de-delete-btn"] : ""}`}
              disabled={!selectGroup.length}
            >
              حذف همه
            </button>
            <button
              className={`${styles["back-btn"]}`}
              onClick={() => setSelectGroup(false)}
            >
              برگشت
            </button>
          </>
        ) : (
          <button
            className={`${styles["select-group-btn"]}`}
            onClick={() => setSelectGroup([])}
          >
            انتخاب گروهی
          </button>
        )}
      </div>
      <Modal
        isOpen={openAddForm}
        onClose={closeModalHandler}
        onConfirm={addContactHandler}
        title="افزودن مخاطب"
      >
        <ContactForm
          contact={contact}
          errors={errors}
          setContact={setContact}
        />
      </Modal>
      <Modal
        isOpen={openRemoveModal}
        onClose={closeRemoveModal}
        onConfirm={removeAllSelectedHandler}
        title="حذف گروهی مخاطبان"
      >
        <h3>آیا از حذف {selectGroup.length} مخاطب اطمینان دارید؟</h3>
      </Modal>
    </header>
  );
}

export default Header;
