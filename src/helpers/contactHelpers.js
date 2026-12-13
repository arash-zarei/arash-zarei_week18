const normalizeContact = (contact) => ({
  ...contact,
  name: contact.name.trim(),
  email: contact.email.trim(),
  phone: contact.phone.trim(),
  job: contact.job.trim(),
});

export { normalizeContact };
