export default function Footer() {
  return (
    <footer className="footer">
      <div className="section__content footer__content">
        <p>© {new Date().getFullYear()} إيلاف الأمّار للسيراميك والسيراميك</p>
        <p>نخدم طرابلس وما حولها بشغف وإتقان.</p>
        <a href="#home" className="footer__top">
          العودة للأعلى
        </a>
      </div>
        <div className="footer__bottom">
         <p>تم تنفيذ هذا الموقع بواسطة فريق <span className="company-name">أفاق برمجية لتقنية المعلومات</span></p>
        </div>
    </footer>
  );
}

