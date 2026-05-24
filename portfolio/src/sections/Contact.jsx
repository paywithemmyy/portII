import { useState } from "react";
import emailjs from "@emailjs/browser";
import { useInView } from "../hooks/useInView";
import "./Contact.css";

export default function Contact() {
  const [ref, inView] = useInView();
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error

  function set(k, v) { setForm(f => ({ ...f, [k]: v })); }

  function handleSubmit(e) {
    e.preventDefault();
    setStatus("sending");

    emailjs.send(
  "service_72zz9oo",
  "template_4bz2zsw",
  {
    from_name: form.name,
    from_email: form.email,
    message: form.message,
    to_email: "olaideolamide001@gmail.com",
  },
  "zLUk6xaEEFU-pL7Aj"
)
    .then(() => {
      setStatus("sent");
      setForm({ name: "", email: "", message: "" });
      setTimeout(() => setStatus("idle"), 4000);
    })
    .catch(() => {
      setStatus("error");
      setTimeout(() => setStatus("idle"), 4000);
    });
  }

  return (
    <section id="contact" className="contact section">
      <div ref={ref} className={`contact__inner reveal ${inView ? "revealed" : ""}`}>
        <div className="contact__left">
          <p className="section__label">// let's talk</p>
          <h2 className="section__title">Get In Touch</h2>
          <p className="contact__text">
            I'm open to frontend developer roles, collaborations, and interesting projects.
            Drop a message — I'd love to connect!
          </p>

          <div className="contact__links">
            <a href="mailto:olaideolamide001@gmail.com" className="contact__link">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/></svg>
              olaideolamide001@gmail.com
            </a>
            <a href="https://wa.me/2347057126928" target="_blank" rel="noreferrer" className="contact__link">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/><path d="M12 0C5.373 0 0 5.373 0 12c0 2.127.558 4.126 1.533 5.858L0 24l6.335-1.521A11.942 11.942 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.818 9.818 0 0 1-5.001-1.37l-.358-.213-3.762.904.962-3.666-.234-.374A9.789 9.789 0 0 1 2.182 12C2.182 6.575 6.575 2.182 12 2.182c5.424 0 9.818 4.393 9.818 9.818 0 5.424-4.394 9.818-9.818 9.818z"/></svg>
              WhatsApp
            </a>
            <a href="https://github.com/paywithemmyy" target="_blank" rel="noreferrer" className="contact__link">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z"/></svg>
              GitHub
            </a>
          </div>
        </div>

        <form className="contact__form" onSubmit={handleSubmit}>
          <div className="contact__field">
            <label>Your Name</label>
            <input type="text" placeholder="e.g. John Doe" value={form.name} onChange={e => set("name", e.target.value)} required />
          </div>
          <div className="contact__field">
            <label>Your Email</label>
            <input type="email" placeholder="you@email.com" value={form.email} onChange={e => set("email", e.target.value)} required />
          </div>
          <div className="contact__field">
            <label>Message</label>
            <textarea rows={5} placeholder="Tell me about your project or opportunity..." value={form.message} onChange={e => set("message", e.target.value)} required />
          </div>
          <button type="submit" disabled={status === "sending"} className={`contact__submit ${status === "sent" ? "contact__submit--sent" : ""}`}>
            {status === "sending" && <>Sending...</>}
            {status === "sent" && <><svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg> Sent!</>}
            {status === "error" && <>Failed, try again</>}
            {status === "idle" && <>Send Message <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/></svg></>}
          </button>
        </form>
      </div>
    </section>
  );
}