function ContactPage() {
  return (
    <div>
      <h2>Contact Us</h2>

      <form>
        <input
          type="text"
          placeholder="Name"
        />

        <input
          type="email"
          placeholder="Email"
        />

        <textarea
          placeholder="Message"
        />

        <button type="submit">
          Send
        </button>
      </form>
    </div>
  );
}

export default ContactPage;