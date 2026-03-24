import "./contactform.css";

function ContactForm() {
  return (
    <form className="contact-form">
      <label>
        <span>Nom</span>
        <input type="text" name="name" placeholder="Votre nom" required/>
      </label>

      <label>
        <span>Email</span>
        <input type="email" name="email" placeholder="Votre email" required/>
      </label>

      <label>
        <span>Message</span>
        <textarea name="message" placeholder="Votre message"></textarea>
      </label>

      <button type="submit" className="btn">Envoyer</button>
    </form>
  );
}

export default ContactForm;