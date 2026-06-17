function Contact() {
  return (
    <section className="contact" id="contact">
      <div className="contact-container">
        <h2 className="section-title">CONTACT</h2>
        <p className="contact-text">ご興味を持っていただけましたら、GitHubまたはメールからご連絡ください。
        </p>
        <div className="contact-buttons">
          <a href="" className="btn btn-primary">メールを送る</a>
          <a
            href="https://github.com/fumiaki10"
            className="btn btn-secondary"
            rel="noopener noreferrer"
            target="_blank"
          >
            GitHub
          </a>
        </div>
      </div>
    </section>
  )
}

export default Contact