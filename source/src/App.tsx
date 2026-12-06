import { useEffect } from 'react';
import marble from './assets/marble.jpg';

const CLAIMS = [
  'أطباء متخصصون بخبرة واسعة',
  'نتائج طبيعية وآمنة',
  'أحدث تقنيات التجميل العالمية',
  'رعاية ومتابعة متكاملة',
];

const CLINICS = [
  { n: 'I', ar: 'عيادة التجميل', body: 'جراحات وحقن تجميل الوجه والجسم، شفط الدهون، شد الوجه، تكبير وتصغير الثدي، تجميل الأنف والأذن.' },
  { n: 'II', ar: 'عيادة الجلدية', body: 'الجلدية والليزر: فراكشنال ليزر، تقشير كيميائي، حب الشباب، تساقط الشعر، ديرما بن، الكافيتيشن.' },
  { n: 'III', ar: 'عيادة زراعة الشعر', body: 'زراعة الشعر وعلاج الصلع، زراعة شعر اللحية، وتقنيات علاج تساقط الشعر.' },
  { n: 'IV', ar: 'عيادة الأسنان', body: 'زراعة الأسنان، تبييض، ليزر الأسنان، فينير، وجراحة الوجه والفكين.' },
];

const TEAM = [
  { name: 'د. محمد عماد الدين', role: 'المؤسس والرئيس التنفيذي · استشاري جراحة التجميل وتنسيق القوام' },
  { name: 'د. أحمد شمس', role: 'جراح تجميل متخصص في زراعة الشعر وتجميل الوجه' },
  { name: 'د. شادي الدماطي', role: 'استشاري جراحات التجميل وزراعة الشعر' },
  { name: 'د. نور الدين مصطفى', role: 'استشاري تجميل وزراعة الأسنان' },
  { name: 'د. محمد السيد', role: 'استشاري زراعة الشعر' },
];

export function App() {
  useEffect(() => {
    const items = Array.from(document.querySelectorAll('.c-reveal'));
    document.body.classList.add('ready');
    if (!('IntersectionObserver' in window)) {
      items.forEach((el) => el.classList.add('in'));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('in');
            io.unobserve(e.target);
          }
        });
      },
      { rootMargin: '0px 0px -6% 0px', threshold: 0.05 }
    );
    items.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <div className="c" dir="rtl">
      <a className="c-skip" href="#clinics">تخطَّ إلى العيادات</a>

      <header className="c-top">
        <div className="c-top-in">
          <span className="c-word">Change<span>Me</span></span>
          <a className="c-book" href="tel:16732">احجز الآن <b dir="ltr">16732</b></a>
        </div>
      </header>

      <section className="c-hero">
        <div className="c-hero-in">
          <div className="c-hero-txt">
            <p className="c-kick">مركز تشينج مي · القاهرة الجديدة ومصر الجديدة</p>
            <h1>أفضل مركز تجميل في مصر</h1>
            <p className="c-hero-sub">
              حلول طبية تجميلية مخصصة تلبي احتياجات كل مريض، مع الالتزام بأعلى معايير الجودة والسلامة
              والخصوصية طوال فترة العلاج.
            </p>
            <a className="c-cta" href="tel:16732">احجز استشارتك · 16732</a>
          </div>
          <figure className="c-hero-fig">
            <img src={marble} alt="سطح رخام أخضر داكن" />
          </figure>
        </div>
        <ul className="c-claims">
          {CLAIMS.map((cl) => (
            <li key={cl}>{cl}</li>
          ))}
        </ul>
      </section>

      <section className="c-clinics" id="clinics">
        <div className="c-sec-head">
          <h2>العيادات</h2>
          <p>أربع عيادات تحت سقف واحد، بأطباء متخصصين في كل مجال.</p>
        </div>
        <ol className="c-clinic-list">
          {CLINICS.map((cl) => (
            <li className="c-reveal" key={cl.n}>
              <span className="c-clinic-n">{cl.n}</span>
              <h3>{cl.ar}</h3>
              <p>{cl.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="c-founder">
        <div className="c-founder-in">
          <span className="c-kick c-kick-gold">المؤسس</span>
          <h2>د. محمد عماد الدين</h2>
          <p className="c-founder-role">المؤسس والرئيس التنفيذي · استشاري جراحة التجميل وتنسيق القوام</p>
          <p className="c-founder-body">
            مؤسس عيادات Change Me وجراح تجميل بخبرة تزيد عن 20 عامًا في مجال جراحة التجميل والترميم.
          </p>
        </div>
      </section>

      <section className="c-team">
        <div className="c-sec-head">
          <h2>فريق الأطباء</h2>
          <p>نخبة من أفضل أطباء تجميل الوجه والجسم وزراعة الشعر وتجميل الأسنان.</p>
        </div>
        <ul className="c-team-list">
          {TEAM.map((t) => (
            <li className="c-reveal" key={t.name}>
              <h3>{t.name}</h3>
              <p>{t.role}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="c-book-band">
        <div className="c-book-in">
          <p className="c-book-k">الحجز والاستشارة</p>
          <a className="c-book-num" href="tel:16732" dir="ltr">16732</a>
          <p className="c-book-note">
            رقم الحجز الموحّد المنشور على الموقع الرسمي للمركز. حالات قبل وبعد لا تُعرض على هذه الصفحة.
          </p>
        </div>
      </section>

      <footer className="c-foot">
        <p>تصميم عرض غير رسمي. البيانات من موقع المركز القديم وموقعه الرسمي changemeclinic.net.</p>
      </footer>
    </div>
  );
}
