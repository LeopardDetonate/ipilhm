// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import emailjs from "@emailjs/browser";
import { emailjs as emailjsConfig } from "../../config.js";

export function sendContactEmail(formElement) {
	return emailjs.sendForm(
		emailjsConfig.serviceId,
		emailjsConfig.templateId,
		formElement,
		emailjsConfig.publicKey
	);
}
