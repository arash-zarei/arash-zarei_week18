import { useContext, useState } from "react";
import styles from "./Header.module.css";
import Modal from "../modal/Modal";
import ContactForm from "../contactForm/ContactForm";
import { toast } from "react-toastify";
import { ContactContext } from "../../context/ContactContext";
import { normalizeContact } from "../../helpers/contactHelpers";

function Header() {
  const [openAddForm, setOpenAddForm] = useState(false);
  const [openRemoveModal, setOpenRemoveModal] = useState(false);
  const [contact, setContact] = useState({
    name: "",
    email: "",
    phone: "",
    job: "",
  });
  const { selectGroup, setSelectGroup, updateContacts, search, setSearch } =
    useContext(ContactContext);

  const addContactHandler = async (values, { resetForm }) => {
    const newContact = {
      ...normalizeContact(values),
      id: crypto.randomUUID(),
    };

    try {
      await updateContacts({
        type: "ADD_CONTACT",
        payload: newContact,
      });
      setOpenAddForm(false);
      resetForm();
      toast.success("مخاطب جدید اضافه شد.");
    } catch {
      toast.error("افزودن مخاطب ناموفق بود.");
    }
  };

  const closeModalHandler = () => {
    setOpenAddForm(false);

    setContact({
      name: "",
      email: "",
      phone: "",
      job: "",
    });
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
        title="افزودن مخاطب"
        confirmText="افزودن"
        formId="contact-form"
      >
        <ContactForm contact={contact} onSubmit={addContactHandler} />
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
