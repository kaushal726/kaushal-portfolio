import emailjs from "@emailjs/browser";
import { emailJs } from "../content/site";

/** Emails the message to Kaushal. The parameter names belong to the EmailJS template. */
export const sendLetter = ({ name, email, message }) =>
  emailjs.send(
    emailJs.serviceId,
    emailJs.templateId,
    { user_name: name, user_email: email, user_message: message },
    emailJs.publicKey
  );
