import * as Yup from "yup";

export const contactValidationSchema = Yup.object({
  name: Yup.string().trim().required("نام را وارد کنید."),

  email: Yup.string()
    .trim()
    .matches(/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "ایمیل معتبر نیست.")
    .required("ایمیل را وارد کنید."),

  phone: Yup.string()
    .trim()
    .matches(/^09\d{9}$/, "شماره موبایل معتبر نیست.")
    .required("شماره موبایل را وارد کنید."),

  job: Yup.string(),
});
