const services = [
  {
    title: "تركيب بلاط السيراميك",
    description: "سطوح متينة مقاومة للرطوبة مع محاذاة دقيقة بين القطع.",
    image: "/media/fitting.png",
  },
  {
    title: "حلول البورسلين للجدران",
    description: "ألواح كبيرة خالية من الفواصل تمنح جاذبية فندقية للمساحات.",
    image: "/media/borsaleen.png",
  },
  {
    title: "استشارات تصميم مخصصة",
    description: "جلسات مشتركة لاختيار الألوان والنقوش بما يتماشى مع هوية المكان.",
    image:
    "/media/desk.png",
  },
  {
    title: "تجديد وصيانة",
    description: "إعادة تلميع واستبدال بلاط متشقق مع جدولة عمل سريعة.",
    image:
      "/media/maintenance.png",
  },
 
];

export default function ServicesGrid() {
  return (
    <section id="services" className="section services">
      <div className="section__content">
        <div className="section__header">
          <p className="eyebrow">خدماتنا</p>
          <h2>شبكة متكاملة من الحلول لتشكيل المساحات</h2>
        </div>
        <div className="services__grid">
          {services.map((service) => (
            <article key={service.title} className="service-card">
              <div
                className="service-card__media"
                style={{ backgroundImage: `url(${service.image})` }}
                aria-hidden="true"
              />
              <div className="service-card__body">
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <a href="#contact" className="service-card__link">
                  اطلب عرضاً
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

