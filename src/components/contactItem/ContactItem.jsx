import { useContext, useState } from "react";
import styles from "./ContactItem.module.css";
import { ContactContext } from "../../context/ContactContext";

function ContactItem({
  contact,
  setContact,
  setOpenRemoveModal,
  setOpenEditModal,
}) {
  const { name, email } = contact;
  const [actions, setActions] = useState(false);
  const { selectGroup, setSelectGroup } = useContext(ContactContext);

  const openEditModalHandler = () => {
    setActions(false);
    setOpenEditModal(contact.id);
    setContact({ ...contact, id: contact.id });
  };

  const openRemoveModalHandler = () => {
    setActions(false);
    setOpenRemoveModal(contact.id);
  };

  const selectHandler = (e) => {
    if (e.target.checked) {
      setSelectGroup((prev) => [...prev, contact.id]);
    } else {
      setSelectGroup((prev) => prev.filter((id) => id !== contact.id));
    }
  };

  return (
    <div className={styles["contact-item"]}>
      <p>{name}</p>
      <p>{email}</p>
      <div className={styles["action-btns"]}>
        {selectGroup ? (
          <input
            type="checkbox"
            checked={selectGroup.includes(contact.id)}
            onChange={selectHandler}
          />
        ) : (
          <div className={styles["edit-remove-btns"]}>
            {actions ? (
              <>
                <button
                  onClick={openRemoveModalHandler}
                  className={styles["remove-btn"]}
                >
                  حذف
                </button>
                <button
                  onClick={openEditModalHandler}
                  className={styles["edit-btn"]}
                >
                  ویرایش
                </button>
              </>
            ) : (
              <button onClick={() => setActions(true)}>تنظیمات</button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default ContactItem;
