const contacts = [
  {
    label: "هاتف",
    value: "+218 91 711244",
    href: "tel:+21891711244",
    icon: "phone",
  },
  {
    label: "بريد إلكتروني",
    value: "info@elafalammar.ly",
    href: "mailto:info@elafalammar.ly",
    icon: "mail",
  },
  {
    label: "العنوان",
    value: "طرابلس – شارع 20 رمضان (11 يونيو)",
    href: "https://maps.google.com/?q=Tripoli+20+Ramadan+Street",
    icon: "pin",
  },
  {
    label: "فيسبوك",
    value: "Elaf Alammar",
    href: "https://facebook.com",
    icon: "facebook",
  },
];

function ContactIcon({ type }) {
  switch (type) {
    case "phone":
      return (
        <svg viewBox="0 0 24 24" role="img" aria-hidden="true">
          <path d="M5 3h4l2 6-3 2c1 3 3 5 6 6l2-3 6 2v4c0 1-1 2-2 2C9 22 2 15 2 4c0-1 1-2 3-1z" />
        </svg>
      );
    case "mail":
      return (
        <svg viewBox="0 0 24 24" role="img" aria-hidden="true">
          <path d="M2 5h20v14H2zm0 0 10 7 10-7" />
        </svg>
      );
    case "pin":
      return (
        <svg viewBox="0 0 24 24" role="img" aria-hidden="true">
          <path d="M12 2a7 7 0 0 1 7 7c0 5-7 13-7 13s-7-8-7-13a7 7 0 0 1 7-7zm0 4a3 3 0 1 0 0 6 3 3 0 0 0 0-6z" />
        </svg>
      );
    case "facebook":
    default:
      return (
        <svg viewBox="0 0 24 24" role="img" aria-hidden="true">
          <path d="M13 22V12h3l1-4h-4V6c0-1 1-2 2-2h2V1h-3c-3 0-5 2-5 5v2H7v4h2v10z" />
        </svg>
      );
  }
}

export default function ContactSection() {
  return (
    <section id="contact" className="section contact">
      <div className="section__content contact__grid">
        <div>
          <p className="eyebrow">تواصل</p>
          <h2>نرافقك من أول اتصال حتى آخر قطعة بورسلين</h2>
          <p>
            أخبرنا عن رؤيتك لنحوّلها إلى تصميم متكامل. فريقنا جاهز لإعداد عروض
            الأسعار السريعة وزيارات الموقع في طرابلس وضواحيها.
          </p>
          <ul className="contact-list">
            {contacts.map((contact) => (
              <li key={contact.label}>
                <span aria-hidden="true" className="contact-icon">
                  <ContactIcon type={contact.icon} />
                </span>
                <div>
                  <p>{contact.label}</p>
                  <a dir="ltr" href={contact.href} target="_blank" rel="noreferrer">
                    {contact.value}
                  </a>
                </div>
              </li>
            ))}
          </ul>
        </div>
        <form className="contact-form">
          <label>
            الاسم الكامل
            <input type="text" name="name" placeholder="اكتب اسمك هنا" required />
          </label>
          <label>
            البريد الإلكتروني
            <input
              type="email"
              name="email"
              placeholder="example@email.com"
              required
            />
          </label>
          <label>
            نوع الخدمة
            <select name="service">
              <option value="ceramic">تركيب سيراميك</option>
              <option value="porcelain">حلول بورسلين</option>
              <option value="design">استشارات تصميم</option>
              <option value="commercial">مشروع تجاري</option>
            </select>
          </label>
          <label>
            رسالتك
            <textarea
              name="message"
              rows="4"
              placeholder="أخبرنا عن مساحة مشروعك وموعد التنفيذ."
            />
          </label>
          <button type="submit" className="btn btn--gold">
            أرسل الرسالة
          </button>
        </form>
      </div>
      <div className="map-embed">
        <iframe
          title="موقع إيلاف الأمّار"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d13747.987690122332!2d13.193!3d32.883!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x13a8ef86a7f29bdb%3A0x2d8db05fe00419c!2sTripoli%2C%20Libya!5e0!3m2!1sar!2sly!4v1700000000000!5m2!1sar!2sly"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
    </section>
  );
}

