export default function HeroSection() {
  return (
    <section id="home" className="hero">
      <div className="hero__content">
        <p className="eyebrow">خبرة ليبية منذ 2010</p>
        <h1>نصنع مساحات خالدة بخبرة السيراميك والبورسلين</h1>
        <p className="intro">
          نساعدكم على تحويل منازلكم ومشاريعكم التجارية إلى لوحات معمارية
          تجمع بين الفخامة والدقة، مع مواد مختارة بعناية من أفضل الموردين
          العالميين.
        </p>
        <div className="hero__actions">
          <a href="#contact" className="btn btn--gold">
            تواصل معنا الآن
          </a>
          <a href="#services" className="btn btn--ghost">
            اكتشف خدماتنا
          </a>
        </div>
      </div>
      <button className="hero__scroll" aria-label="الانتقال لأسفل">
        <span>تابع التمرير</span>
      </button>
    </section>
  );
}

