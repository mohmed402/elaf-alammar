const portfolioItems = [
  {
    title: "جناح حمّام فاخر – شارع رمضان",
    caption: "رخام أبيض بخطوط درامية مع فواصل ذهبية ولمسات معدنية دافئة",
    image: "/media/toilet.png",
  },
  {
    title: "فيلا حي الأندلس",
    caption: "بورسلين كبير الحجم مع إضاءة مخفية",
    image: "/media/fullhouse.png",
  },
  {
    title: "صالة منزل معاصر",
    caption: "تصميم معاصر بلمسات بيج دافئة وإضاءة دائرية",
    image: "/media/saloon.png",
  },
  {
    title: "مقهى وسط المدينة",
    caption: "خليط من النقوش الهندسية والرخام",
    image:
      "/media/cafe.png",
  },
 
];

export default function PortfolioGallery() {
  return (
    <section id="portfolio" className="section portfolio">
      <div className="section__content">
        <div className="section__header">
          <p className="eyebrow">معرض الأعمال</p>
          <h2>مشاريع تحتفي بالأناقة الليبية المعاصرة</h2>
        </div>
        <div className="portfolio__grid">
          {portfolioItems.map((item) => (
            <article key={item.title} className="portfolio-card">
              <div
                className="portfolio-card__image"
                style={{ backgroundImage: `url(${item.image})` }}
                aria-hidden="true"
              />
              <div className="portfolio-card__info">
                <h3>{item.title}</h3>
                <p>{item.caption}</p>
                <span>عرض المزيد</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

