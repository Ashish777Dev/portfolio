import Title from "./Title";
const ContactSection = () => {
  return (
    <section className="contact-section">
      <div className="title-and-message">
        <Title label="Contact" />
        <p id="contact-msg">
          I'd love to hear about your project or role. Send a message and I'll
          get back to you.
        </p>
        <ul>
          <li>ashishvasava@gmail.com</li>
          <li>github</li>
          <li>linkedin</li>
        </ul>
      </div>

      <div className="form-content">
        <form action="">
          <div className="input-field">
            <label htmlFor="name">name</label>
            <input
              type="text"
              id="name"
              placeholder="Your name"
              value=""
              name="user-name"
              autoComplete="off"
            />
          </div>
          <div className="input-field">
            <label htmlFor="email">email</label>
            <input
              type="email"
              id="email"
              placeholder="name@company.com"
              value=""
              name="user-email"
              autoComplete="off"
            />
          </div>
          <div className="input-field">
            <label htmlFor="message">message</label>
            <textarea
              id="message"
              name="message"
              rows="4"
              maxLength="1000"
              required
              placeholder="Write your message"
              value=""
            />
          </div>
        </form>
      </div>
    </section>
  );
};

export default ContactSection;
