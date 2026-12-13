import styles from "./ContactForm.module.css";

function ContactForm({ contact, setContact, errors }) {
  const changeHandler = (e) => {
    const { name, value } = e.target;
    setContact((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  return (
    <form className={styles["contact-form"]}>
      <div className={styles["form-group"]}>
        <label>نام و نام خانوادگی</label>
        <input name="name" value={contact.name} onChange={changeHandler} />
        {errors.name && <span>{errors.name}</span>}
      </div>

      <div className={styles["form-group"]}>
        <label>ایمیل</label>
        <input
          name="email"
          type="email"
          dir="ltr"
          value={contact.email}
          onChange={changeHandler}
        />
        {errors.email && <span>{errors.email}</span>}
      </div>

      <div className={styles["form-group"]}>
        <label>شماره موبایل</label>
        <input
          name="phone"
          type="tel"
          dir="ltr"
          maxLength={11}
          value={contact.phone}
          onChange={changeHandler}
        />
        {errors.phone && <span>{errors.phone}</span>}
      </div>

      <div className={styles["form-group"]}>
        <label>شغل</label>
        <input name="job" value={contact.job} onChange={changeHandler} />
      </div>
    </form>
  );
}

export default ContactForm;
