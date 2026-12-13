import { Formik, Form, Field, ErrorMessage } from "formik";
import styles from "./ContactForm.module.css";
import { contactValidationSchema } from "../../helpers/validationSchema";

function ContactForm({ contact, onSubmit }) {
  return (
    <Formik
      initialValues={contact}
      validationSchema={contactValidationSchema}
      enableReinitialize
      onSubmit={onSubmit}
    >
      <Form id="contact-form" className={styles["contact-form"]}>
        <div className={styles["form-group"]}>
          <label>نام و نام خانوادگی</label>
          <Field name="name" />
          <ErrorMessage name="name" component="span" />
        </div>

        <div className={styles["form-group"]}>
          <label>ایمیل</label>
          <Field name="email" type="email" dir="ltr" />
          <ErrorMessage name="email" component="span" />
        </div>

        <div className={styles["form-group"]}>
          <label>شماره موبایل</label>
          <Field name="phone" type="tel" dir="ltr" maxLength={11} />
          <ErrorMessage name="phone" component="span" />
        </div>

        <div className={styles["form-group"]}>
          <label>شغل</label>
          <Field name="job" />
        </div>
      </Form>
    </Formik>
  );
}

export default ContactForm;
