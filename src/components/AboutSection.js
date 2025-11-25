const pillars = [
  {
    title: "جودة مصنوعة بعناية",
    description: "نختار كل قطعة بورسلين وسيراميك بعين الخبير لضمان صلابة فاخرة.",
    icon: "craft",
  },
  {
    title: "عميل في المقام الأول",
    description:
      "نرافقكم في كل خطوة من الاستشارة إلى التسليم لنصمم حلولاً تناسب أسلوب حياتكم.",
    icon: "handshake",
  },
  {
    title: "أناقة مستدامة",
    description:
      "نستخدم مواد صديقة للبيئة وأنظمة عزل حديثة تحافظ على الطاقة وتطيل عمر الأرضيات.",
    icon: "leaf",
  },
];

function PillarIcon({ type }) {
  switch (type) {
    case "craft":
      return (
        <svg viewBox="0 0 24 24" role="img" aria-hidden="true">
          <path d="M3 13h18v2H3zm3-4h12v2H6zm2-4h8v2H8zm-1 12h10v2H7z" />
        </svg>
      );
    case "handshake":
      return (
        <svg viewBox="0 0 24 24" role="img" aria-hidden="true">
          <path d="m2 12 4-4h4l3-3 9 9-3 3-3-3-3 3-3-3-2 2z" />
        </svg>
      );
    case "leaf":
    default:
      return (
        <svg viewBox="0 0 24 24" role="img" aria-hidden="true">
          <path d="M12 3c5 5 6 10 2 14s-9 3-11-4C7 6 12 3 12 3zm0 0v6l4 2" />
        </svg>
      );
  }
}

export default function AboutSection() {
  return (
    <section id="about" className="section about">
      <div className="section__content">
        <div className="about__story">
          <p className="eyebrow">من نحن</p>
          <h2>حرفة تجمع الدقة بالابتكار في قلب طرابلس</h2>
          <p>
            تأسست إيلاف الأمّار على قيم الحرفة الواضحة والخدمة الشفافة، مقدّمة
            حلول السيراميك والبورسلين للمنازل والمشاريع التجارية منذ أكثر من
            عقد. فريقنا يجمع بين الحرفيين المخضرمين والمصممين الشباب لتجربة
            تجمع الطابع الليبي الأصيل مع أحدث الصيحات العالمية.
          </p>
          <ul className="timeline">
            <li>
              <strong>2010</strong>
              <span> انطلاقنا في شارع رمضان بطرابلس بخدمات تركيب أساسية.</span>
            </li>
            <li>
              <strong>2016</strong>
              <span> افتتاح صالة عرض بخيارات مستوردة من إيطاليا وإسبانيا.</span>
            </li>
            <li>
              <strong>اليوم</strong>
              <span> نقود مشاريع سكنية وتجارية راقية بطابع عصري ومستدام.</span>
            </li>
          </ul>
        </div>
        <div className="about__cards">
          {pillars.map((pillar) => (
            <article key={pillar.title} className="about-card">
              <span className="about-card__icon" aria-hidden="true">
                <PillarIcon type={pillar.icon} />
              </span>
              <h3>{pillar.title}</h3>
              <p>{pillar.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

