export default function ContactForm() {
  return (
    <section className="section contact-section" id="contact">
      <div><p className="eyebrow">Say hello</p><h2>Let’s build something clear.</h2><p>Task 05 adds validation and a success state to this form.</p></div>
      <form className="contact-form" noValidate>
        <label>Name<input name="name" placeholder="Your name" /></label>
        <label>Email<input name="email" type="email" placeholder="you@example.com" /></label>
        <label>Message<textarea name="message" rows="4" placeholder="Tell me about your idea" /></label>
        <button className="button primary" type="submit">Send message</button>
      </form>
    </section>
  )
}
