import React, { useEffect, useMemo, useRef, useState } from 'react';
import { FileCard, CopyButton } from '@instinct/files';

import heroClinic from './photos/hero-clinic.jpg';
import galleryReception from './photos/gallery-reception.jpg';
import galleryLounge from './photos/gallery-lounge.jpg';
import galleryCorridor from './photos/gallery-corridor.jpg';
import deptCosmetic from './photos/dept-cosmetic.jpg';
import deptDerma from './photos/dept-derma.jpg';
import deptHair from './photos/dept-hair.jpg';
import deptDental from './photos/dept-dental.jpg';
import teamFounder from './photos/team-founder.jpg';
import teamShadi from './photos/team-shadi.jpg';
import teamElsayed from './photos/team-elsayed.jpg';
import teamNour from './photos/team-nour.jpg';

const DEPT_PHOTOS: Record<string, { src: string; alt: string }> = {
    cosmetic: { src: deptCosmetic, alt: 'جلسة عناية بالبشرة' },
    derma: { src: deptDerma, alt: 'جلسة ميكرونيدلينج على البشرة' },
    hair: { src: deptHair, alt: 'تخطيط منطقة الزراعة قبل جلسة الشعر' },
    dental: { src: deptDental, alt: 'مدخل المركز' },
};

const TEAM_PHOTOS: Record<string, string> = {
    'د. محمد عماد الدين': teamFounder,
    'د. شادي الدماطي': teamShadi,
    'د. نور الدين مصطفى': teamNour,
    'د. محمد السيد': teamElsayed,
};

const GALLERY = [
    { src: galleryReception, alt: 'ريسبشن المركز', caption: 'الريسبشن' },
    { src: galleryLounge, alt: 'صالة الانتظار في المركز', caption: 'صالة الانتظار' },
    { src: galleryCorridor, alt: 'ممر العيادات في المركز', caption: 'ممر العيادات' },
];

const WA_NUMBER = '201225555230';
const TEL = '+201225555230';

type Dept = {
    id: string;
    num: string;
    name: string;
    desc: string;
    services: string[];
};

const DEPTS: Dept[] = [
    {
        id: 'cosmetic',
        num: '٠١',
        name: 'عيادة التجميل',
        desc: 'إجراءات تجميلية جراحية وغير جراحية، من تجميل الأنف وشد الوجه لشفط الدهون ونحت الجسم.',
        services: [
            'تجميل الأنف',
            'شد الوجه بالخيوط',
            'شد الرقبة بجهاز الهايفو',
            'شفط الدهون بالفيزر',
            'نحت الجسم وتنسيق القوام',
            'علاج التثدي عند الرجال',
            'البوتكس والفيلر',
        ],
    },
    {
        id: 'derma',
        num: '٠٢',
        name: 'عيادة الجلدية',
        desc: 'علاج مشاكل البشرة والشعر، وإجراءات العناية بالبشرة ومكافحة علامات التقدم في العمر.',
        services: [
            'علاج حب الشباب وآثاره',
            'الديرما بن والديرما رولر',
            'توحيد لون البشرة',
            'الفيلر للهالات',
            'العناية بالبشرة',
        ],
    },
    {
        id: 'hair',
        num: '٠٣',
        name: 'عيادة زراعة الشعر',
        desc: 'علاج تساقط الشعر والصلع الوراثي، بإشراف أطباء متخصصين في زراعة الشعر.',
        services: ['زراعة الشعر', 'زراعة اللحية', 'علاج تساقط الشعر', 'الصلع الوراثي'],
    },
    {
        id: 'dental',
        num: '٠٤',
        name: 'عيادة الأسنان',
        desc: 'تجميل وزراعة الأسنان، وجراحة الوجه والفكين.',
        services: ['زراعة الأسنان الفورية', 'تجميل الأسنان', 'جراحة الوجه والفكين'],
    },
];

type Member = { name: string; mono: string; role: string; flag?: string };

const TEAM: Member[] = [
    {
        name: 'د. محمد عماد الدين',
        mono: 'م ع',
        role: 'المؤسس والرئيس التنفيذي — استشاري جراحة التجميل وتنسيق القوام',
        flag: 'المؤسس',
    },
    { name: 'د. شادي الدماطي', mono: 'ش د', role: 'استشاري جراحات التجميل وزراعة الشعر' },
    { name: 'د. أحمد شمس', mono: 'أ ش', role: 'جراح تجميل متخصص في زراعة الشعر وتجميل الوجه' },
    { name: 'د. نور الدين مصطفى', mono: 'ن م', role: 'استشاري تجميل وزراعة الأسنان' },
    { name: 'د. محمد السيد', mono: 'م س', role: 'استشاري زراعة الشعر' },
];

type Branch = { id: string; city: string; name: string; address: string; note: string };

const BRANCHES: Branch[] = [
    {
        id: 'newcairo',
        city: 'القاهرة الجديدة',
        name: 'فرع التجمع الخامس',
        address: '٣٨ شارع التسعين الشمالي، بجوار أويل ليبيا',
        note: 'العنوان منشور على موقع المركز.',
    },
    {
        id: 'heliopolis',
        city: 'مصر الجديدة',
        name: 'فرع أرض الجولف',
        address: '٧٦ شارع الثورة، أرض الجولف',
        note: 'العنوان منشور على موقع المركز وفي دليل ١٤٠ أونلاين.',
    },
];

const STEPS = [
    'الاستشارة الأولى',
    'خطة علاج مخصصة',
    'الإجراء في العيادة',
    'المتابعة بعد العلاج',
];

function Arrow() {
    return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
            <path d="M20 12H5" />
            <path d="M11 6l-6 6 6 6" />
        </svg>
    );
}

function PhoneIcon() {
    return (
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
            <path d="M7.2 3.8h2.4l1.3 3.4-1.8 1.3a11 11 0 0 0 5.4 5.4l1.3-1.8 3.4 1.3v2.4a2 2 0 0 1-2.2 2A16.4 16.4 0 0 1 5.2 6a2 2 0 0 1 2-2.2Z" />
        </svg>
    );
}

function WaIcon() {
    return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">
            <path d="M12.04 2.5a9.5 9.5 0 0 0-8.1 14.44L2.5 21.5l4.7-1.42a9.5 9.5 0 1 0 4.84-17.58Zm0 1.7a7.8 7.8 0 0 1 0 15.6 7.75 7.75 0 0 1-3.96-1.08l-.34-.2-2.66.8.8-2.6-.2-.34a7.8 7.8 0 0 1 6.36-12.18Zm-3.2 4.05c-.17 0-.45.06-.68.31-.24.25-.9.87-.9 2.13s.92 2.47 1.05 2.64c.13.17 1.78 2.85 4.36 3.87 2.14.85 2.58.68 3.05.64.47-.05 1.5-.62 1.72-1.21.21-.6.21-1.1.15-1.21-.06-.11-.23-.17-.48-.29-.25-.13-1.5-.74-1.73-.83-.23-.09-.4-.13-.57.13-.17.25-.65.83-.8 1-.15.17-.29.19-.54.06-.25-.13-1.06-.39-2.02-1.25-.75-.67-1.25-1.49-1.4-1.74-.15-.25-.02-.39.11-.51.11-.11.25-.29.38-.44.13-.15.17-.25.25-.42.09-.17.04-.31-.02-.44-.06-.13-.57-1.37-.78-1.87-.17-.4-.34-.4-.47-.4l-.17-.01Z" />
        </svg>
    );
}

function PaperStack() {
    const stack = useRef<HTMLDivElement>(null);
    const stage = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const el = stage.current;
        if (!el) return;
        const onMove = (event: PointerEvent) => {
            const box = el.getBoundingClientRect();
            const x = (event.clientX - box.left) / box.width - 0.5;
            const y = (event.clientY - box.top) / box.height - 0.5;
            if (!stack.current) return;
            stack.current.style.setProperty('--ry', String((x * 12).toFixed(2)));
            stack.current.style.setProperty('--rx', String((-y * 9).toFixed(2)));
        };
        const onLeave = () => {
            if (!stack.current) return;
            stack.current.style.setProperty('--ry', '0');
            stack.current.style.setProperty('--rx', '0');
        };
        el.addEventListener('pointermove', onMove);
        el.addEventListener('pointerleave', onLeave);
        return () => {
            el.removeEventListener('pointermove', onMove);
            el.removeEventListener('pointerleave', onLeave);
        };
    }, []);

    return (
        <div className="cm-stage" ref={stage}>
            <div className="cm-stage__grid" aria-hidden="true" />
            <div className="cm-stage__ring" aria-hidden="true" />
            <div className="cm-stack" ref={stack}>
                <div className="cm-card cm-card--back3" aria-hidden="true" />
                <div className="cm-card cm-card--back2" aria-hidden="true" />
                <div className="cm-card cm-card--front">
                    <div className="cm-card__top">
                        <span className="cm-card__label">مسار العلاج</span>
                        <span className="cm-card__tag">Change Me</span>
                    </div>
                    <ol className="cm-steps">
                        {STEPS.map((step, index) => (
                            <li key={step}>
                                <b>{['١', '٢', '٣', '٤'][index]}</b>
                                <span>{step}</span>
                            </li>
                        ))}
                    </ol>
                    <div className="cm-card__foot">
                        <span>٤ عيادات تخصصية</span>
                        <span>فرعان في القاهرة</span>
                    </div>
                </div>
            </div>
            <div className="cm-stamp" aria-hidden="true">
                مركز
                <br />
                تجميلي
                <br />
                متكامل
            </div>
        </div>
    );
}

function Booking() {
    const [dept, setDept] = useState(DEPTS[0].name);
    const [branch, setBranch] = useState(BRANCHES[0].name);
    const [name, setName] = useState('');
    const [error, setError] = useState('');

    const message = useMemo(() => {
        const lines = [
            'السلام عليكم، عايز أحجز في Change Me Clinic.',
            `العيادة: ${dept.replace('عيادة ', '')}`,
            `الفرع: ${branch.replace('فرع ', '')}`,
        ];
        if (name.trim()) lines.push(`الاسم: ${name.trim()}`);
        lines.push('ممكن أعرف أقرب ميعاد متاح؟');
        return lines.join('\n');
    }, [dept, branch, name]);

    const href = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(message)}`;

    const openWhatsApp = () => {
        if (!name.trim()) {
            setError('اكتب اسمك الأول عشان الرسالة تبقى واضحة للعيادة.');
            return;
        }
        setError('');
        window.open(href, '_blank', 'noopener,noreferrer');
    };

    return (
        <section className="cm-book" id="book">
            <div className="cm-wrap">
                <span className="cm-eyebrow">الحجز</span>
                <h2 className="cm-h2">احجز في دقيقة.</h2>
                <p className="cm-book__lead">
                    اختار العيادة والفرع، اكتب اسمك، والرسالة بتتجهز لوحدها. الزرار بيفتح واتساب المركز على
                    <bdi> 01225555230 </bdi>
                    — مفيش فورم ولا بيانات بتتخزن على الصفحة.
                </p>
                <div className="cm-book__grid">
                    <div className="cm-form">
                        <div className="cm-field">
                            <span className="cm-field__label">العيادة</span>
                            <div className="cm-chips">
                                {DEPTS.map((item) => (
                                    <button
                                        key={item.id}
                                        type="button"
                                        className="cm-chip"
                                        aria-pressed={dept === item.name}
                                        onClick={() => setDept(item.name)}
                                    >
                                        {item.name.replace('عيادة ', '')}
                                    </button>
                                ))}
                            </div>
                        </div>
                        <div className="cm-field">
                            <span className="cm-field__label">الفرع</span>
                            <div className="cm-chips">
                                {BRANCHES.map((item) => (
                                    <button
                                        key={item.id}
                                        type="button"
                                        className="cm-chip"
                                        aria-pressed={branch === item.name}
                                        onClick={() => setBranch(item.name)}
                                    >
                                        {item.city}
                                    </button>
                                ))}
                            </div>
                        </div>
                        <div className="cm-field">
                            <label className="cm-field__label" htmlFor="cm-name">
                                الاسم
                            </label>
                            <input
                                id="cm-name"
                                className="cm-input"
                                type="text"
                                value={name}
                                placeholder="اسمك"
                                autoComplete="name"
                                aria-invalid={error ? 'true' : 'false'}
                                aria-describedby={error ? 'cm-name-error' : undefined}
                                onChange={(event) => {
                                    setName(event.target.value);
                                    if (error) setError('');
                                }}
                            />
                            {error ? (
                                <span className="cm-error" id="cm-name-error" role="alert">
                                    {error}
                                </span>
                            ) : (
                                <span className="cm-hint">الاسم بس — مفيش موبايل ولا بيانات تانية مطلوبة هنا.</span>
                            )}
                        </div>
                    </div>

                    <div className="cm-preview">
                        <span className="cm-preview__label">الرسالة اللي هتتبعت</span>
                        <p className="cm-preview__body">{message}</p>
                        <div className="cm-preview__actions">
                            <button type="button" className="cm-btn" onClick={openWhatsApp}>
                                افتح واتساب وابعت
                                <Arrow />
                            </button>
                            <CopyButton text={message} label="انسخ الرسالة" variant="secondary" compact />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export function App() {
    useEffect(() => {
        const meta = document.createElement('meta');
        meta.name = 'robots';
        meta.content = 'noindex, nofollow';
        document.head.appendChild(meta);
        return () => {
            meta.remove();
        };
    }, []);

    return (
        <FileCard lang="ar" dir="rtl">
            <div className="cm-root">
                <header className="cm-top">
                    <div className="cm-wrap cm-top__in">
                        <a className="cm-brand" href={`https://wa.me/${WA_NUMBER}`} target="_blank" rel="noopener noreferrer">
                            <span className="cm-brand__mark">CM</span>
                            <span className="cm-brand__text">
                                <span className="cm-brand__name">Change Me Clinic</span>
                                <span className="cm-brand__sub">مركز طبي تجميلي · القاهرة</span>
                            </span>
                        </a>
                        <nav className="cm-top__nav" aria-label="أقسام الصفحة">
                            <a href="#clinics">العيادات</a>
                            <a href="#team">الفريق</a>
                            <a href="#branches">الفروع</a>
                        </nav>
                        <div className="cm-top__actions">
                            <a className="cm-top__tel" href={`tel:${TEL}`}>
                                <PhoneIcon />
                                <span>01225555230</span>
                            </a>
                            <a className="cm-btn cm-btn--sm cm-btn--copper" href="#book">
                                احجز
                                <Arrow />
                            </a>
                        </div>
                    </div>
                </header>

                <section className="cm-hero">
                    <div className="cm-wrap cm-hero__grid">
                        <div className="cm-hero__head">
                            <span className="cm-eyebrow">مركز طبي تجميلي متكامل — القاهرة</span>
                            <h1>
                                التغيير مش إجراء.
                                <br />
                                <em>التغيير خطة.</em>
                            </h1>
                            <p className="cm-hero__sub">
                                Change Me Clinic في مصر الجديدة والتجمع الخامس: أربع عيادات تخصصية وفريق استشاريين،
                                ومسار واحد من أول استشارة لحد المتابعة بعد العلاج.
                            </p>
                            <div className="cm-hero__actions">
                                <a className="cm-btn cm-btn--copper" href={`https://wa.me/${WA_NUMBER}`} target="_blank" rel="noopener noreferrer">
                                    <WaIcon />
                                    احجز على واتساب
                                </a>
                                <a className="cm-btn cm-btn--ghost" href="#clinics">
                                    شوف العيادات
                                    <Arrow />
                                </a>
                            </div>
                            <div className="cm-hero__stats">
                                <div className="cm-hero__stat">
                                    <b>٤</b>
                                    <span>عيادات تخصصية</span>
                                </div>
                                <div className="cm-hero__stat">
                                    <b>٢</b>
                                    <span>فرعين في القاهرة</span>
                                </div>
                                <div className="cm-hero__stat">
                                    <b>+٢٠</b>
                                    <span>سنة خبرة (كموقع المركز)</span>
                                </div>
                            </div>
                            <p className="cm-hero__note">
                                الخدمات والمسميات والأرقام على الصفحة منقولة من موقع المركز الرسمي وموقعه القديم،
                                واتأكدت في ٥ ديسمبر ٢٠٢٦.
                            </p>
                        </div>
                        <PaperStack />
                    </div>
                    <div className="cm-wrap">
                        <figure className="cm-shot">
                            <img src={heroClinic} alt="صالة المركز من الداخل" loading="lazy" />
                            <figcaption>من داخل المركز — صورة من موقع المركز الرسمي.</figcaption>
                        </figure>
                    </div>
                </section>

                <div className="cm-ticker" aria-hidden="true">
                    <div className="cm-ticker__track">
                        {[0, 1].map((run) => (
                            <div className="cm-ticker__run" key={run}>
                                {['CHANGE ME CLINIC', 'تجميل', 'جلدية', 'زراعة شعر', 'أسنان', 'مصر الجديدة', 'التجمع الخامس'].map(
                                    (word, index) => (
                                        <React.Fragment key={`${run}-${word}`}>
                                            <span>{word}</span>
                                            {index < 6 ? <i className="cm-ticker__dot" /> : null}
                                        </React.Fragment>
                                    ),
                                )}
                            </div>
                        ))}
                    </div>
                </div>

                <section className="cm-statement">
                    <div className="cm-wrap cm-statement__grid">
                        <span className="cm-statement__label">الفكرة</span>
                        <div>
                            <p>
                                أربع تخصصات في مكان واحد: <b>تجميل، جلدية، زراعة شعر، وأسنان</b> — وكل عيادة ليها
                                استشاريها. المسار بيبدأ باستشارة، وبيتحوّل لخطة علاج مخصصة، وبيكمل بمتابعة بعد
                                الإجراء.
                            </p>
                            <dl className="cm-statement__foot">
                                <div>
                                    <dt>التخصصات</dt>
                                    <dd>تجميل · جلدية · شعر · أسنان</dd>
                                </div>
                                <div>
                                    <dt>الفروع</dt>
                                    <dd>مصر الجديدة · التجمع الخامس</dd>
                                </div>
                                <div>
                                    <dt>التواصل</dt>
                                    <dd>واتساب وتليفون: 01225555230</dd>
                                </div>
                            </dl>
                        </div>
                    </div>
                </section>

                <section className="cm-sec" aria-label="من داخل المركز">
                    <div className="cm-wrap">
                        <div className="cm-sec__head">
                            <div>
                                <span className="cm-eyebrow">من داخل المركز</span>
                                <h2 className="cm-h2">الفرع من جوه.</h2>
                            </div>
                            <p className="cm-lead">
                                الصور دي من موقع المركز الرسمي، وبتستخدم هنا في عرض التصميم بس.
                            </p>
                        </div>
                        <div className="cm-gallery__grid">
                            {GALLERY.map((shot) => (
                                <figure className="cm-gallery__item" key={shot.src}>
                                    <img src={shot.src} alt={shot.alt} loading="lazy" />
                                    <figcaption>{shot.caption}</figcaption>
                                </figure>
                            ))}
                        </div>
                    </div>
                </section>

                <section className="cm-sec" id="clinics">
                    <div className="cm-wrap">
                        <div className="cm-sec__head">
                            <div>
                                <span className="cm-eyebrow">العيادات</span>
                                <h2 className="cm-h2">أربع عيادات، وكل واحدة بمسارها.</h2>
                            </div>
                            <p className="cm-lead">
                                الخدمات اللي تحت كل عيادة منقولة من موقع المركز. مفيش أسعار ولا مدة جلسات على
                                الصفحة لأنها مش معلنة — السؤال عنها على واتساب.
                            </p>
                        </div>
                        <div className="cm-depts">
                            {DEPTS.map((deptItem) => (
                                <article className="cm-dept" key={deptItem.id}>
                                    <img
                                        className="cm-dept__photo"
                                        src={DEPT_PHOTOS[deptItem.id].src}
                                        alt={DEPT_PHOTOS[deptItem.id].alt}
                                        loading="lazy"
                                    />
                                    <span className="cm-dept__num">{deptItem.num}</span>
                                    <h3>{deptItem.name}</h3>
                                    <p className="cm-dept__desc">{deptItem.desc}</p>
                                    <ul className="cm-dept__list">
                                        {deptItem.services.map((service) => (
                                            <li key={service}>{service}</li>
                                        ))}
                                    </ul>
                                    <a
                                        className="cm-dept__cta"
                                        href={`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(
                                            `السلام عليكم، عايز أسأل على ${deptItem.name} في Change Me Clinic.`,
                                        )}`}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                    >
                                        اسأل على {deptItem.name.replace('عيادة ', '')}
                                        <Arrow />
                                    </a>
                                </article>
                            ))}
                        </div>
                    </div>
                </section>

                <section className="cm-sec" id="team">
                    <div className="cm-wrap">
                        <div className="cm-sec__head">
                            <div>
                                <span className="cm-eyebrow">الفريق</span>
                                <h2 className="cm-h2">الأطباء والمسميات زي ما هي معلنة.</h2>
                            </div>
                            <p className="cm-lead">
                                صور أربعة من الفريق من موقع المركز، واللي مفيش له صورة بيظهر باسمه ومسماه بس.
                                الأسماء والمسميات منقولة كما هي من صفحة الفريق على موقع المركز.
                            </p>
                        </div>
                        <div className="cm-team">
                            {TEAM.map((member) => (
                                <div className="cm-team__row" key={member.name}>
                                    {TEAM_PHOTOS[member.name] ? (
                                        <img className="cm-team__photo" src={TEAM_PHOTOS[member.name]} alt={member.name} loading="lazy" />
                                    ) : (
                                        <span className="cm-team__mono" aria-hidden="true">
                                            {member.mono}
                                        </span>
                                    )}
                                    <span className="cm-team__name">{member.name}</span>
                                    <span className="cm-team__role">{member.role}</span>
                                    {member.flag ? <span className="cm-team__flag">{member.flag}</span> : <span />}
                                </div>
                            ))}
                        </div>
                        <p className="cm-team__note">
                            المركز بيذكر على موقعه فريقًا أكبر من ده؛ اللي فوق هو اللي منشور بالأسماء والمسميات في
                            صفحة الفريق وقت المراجعة.
                        </p>
                    </div>
                </section>

                <section className="cm-sec" id="branches">
                    <div className="cm-wrap">
                        <div className="cm-sec__head">
                            <div>
                                <span className="cm-eyebrow">الفروع</span>
                                <h2 className="cm-h2">فرعين، ونفس رقم الحجز.</h2>
                            </div>
                            <p className="cm-lead">
                                المواعيد مش منشورة على الموقع، فبنطلبها على واتساب. العناوين من موقع المركز ومن
                                دليل ١٤٠ أونلاين.
                            </p>
                        </div>
                        <div className="cm-branches">
                            {BRANCHES.map((branchItem) => (
                                <article className="cm-branch" key={branchItem.id}>
                                    <span className="cm-branch__city">{branchItem.city}</span>
                                    <h3>{branchItem.name}</h3>
                                    <p className="cm-branch__addr">{branchItem.address}</p>
                                    <div className="cm-branch__meta">
                                        <span>المواعيد: على واتساب</span>
                                        <span dir="ltr">01225555230</span>
                                    </div>
                                    <div className="cm-branch__actions">
                                        <a
                                            className="cm-btn cm-btn--sm"
                                            href={`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(
                                                `السلام عليكم، عايز أحجز في ${branchItem.name} — ${branchItem.address}.`,
                                            )}`}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                        >
                                            <WaIcon />
                                            احجز في الفرع ده
                                        </a>
                                        <a className="cm-btn cm-btn--sm cm-btn--ghost" href={`tel:${TEL}`}>
                                            <PhoneIcon />
                                            اتصل
                                        </a>
                                    </div>
                                    <p className="cm-hint" style={{ color: 'var(--ink-soft)' }}>
                                        {branchItem.note}
                                    </p>
                                </article>
                            ))}
                        </div>
                    </div>
                </section>

                <Booking />

                <footer className="cm-foot">
                    <div className="cm-wrap">
                        <div className="cm-foot__grid">
                            <div>
                                <p className="cm-foot__brand">Change Me Clinic</p>
                                <p>
                                    مركز طبي تجميلي — مصر الجديدة والتجمع الخامس، القاهرة.
                                    <br />
                                    واتساب وتليفون: <bdi dir="ltr">01225555230</bdi>
                                </p>
                            </div>
                            <div>
                                <h4>المصادر</h4>
                                <ul>
                                    <li>
                                        الموقع الرسمي —{' '}
                                        <a href="https://changemeclinic.net/" target="_blank" rel="noopener noreferrer">
                                            <bdi dir="ltr">changemeclinic.net</bdi>
                                        </a>
                                    </li>
                                    <li>
                                        الموقع القديم —{' '}
                                        <a
                                            href="https://doo7a87.wixsite.com/changemeclinic"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                        >
                                            <bdi dir="ltr">doo7a87.wixsite.com</bdi>
                                        </a>
                                    </li>
                                    <li>دليل ١٤٠ أونلاين (العنوان والتليفون)</li>
                                </ul>
                            </div>
                            <div>
                                <h4>اللي مش على الصفحة</h4>
                                <ul>
                                    <li>مفيش أسعار ولا مدة جلسات — مش معلنة.</li>
                                    <li>مفيش صور قبل/بعد ولا صور مرضى.</li>
                                    <li>مفيش مؤهلات أو شهادات مكتوبة من عندنا.</li>
                                </ul>
                            </div>
                        </div>
                        <p className="cm-foot__note">
                            <b>نموذج تصميم غير رسمي.</b> الصفحة دي اتعملت كعرض تصميم للمركز، ومش الصفحة الرسمية
                            بتاعته. كل البيانات (الخدمات، الأطباء، العناوين، التليفون) منقولة من موقع المركز الرسمي
                            وموقعه القديم ومن دليل ١٤٠ أونلاين، واتأكدت في ٥ ديسمبر ٢٠٢٦. مفيش أي تواصل رسمي مع
                            المركز بخصوص الصفحة دي، ومفيش بيانات بتتجمع من الزوار — زرار الحجز بيفتح واتساب بس.
                            <br />
                            <b>الصور:</b> كل الصور في الصفحة دي من موقع المركز الرسمي
                            (<bdi dir="ltr">changemeclinic.net</bdi>) وحقوقها للمركز. بتستخدم هنا في عرض التصميم
                            بس، ومش مسموح نشرها أو استخدامها علنًا من غير موافقة المركز.
                        </p>
                    </div>
                </footer>
            </div>
        </FileCard>
    );
}
