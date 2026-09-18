import { useEffect, useMemo, useState } from 'react';
import {
  ArrowUpRight,
  ArrowRight,
  Search,
  Menu,
  X,
  Phone,
  Mail,
  MapPin,
  Clock3,
  Flame,
  SlidersHorizontal,
  Gauge,
  ScanLine,
  Settings2,
  Wrench,
  FileText,
  ChevronRight,
  Check,
  Building2,
} from 'lucide-react';
import type { Page, SearchItem } from './types';
import './style.css';

export const brands = [
  {
    name: 'Siemens',
    path: '/siemens.php',
    desc: 'Автоматика и компоненты',
    className: 'siemens',
  },
  {
    name: 'Honeywell',
    path: '/honeywell.php',
    desc: 'Управление и безопасность',
    className: 'honeywell',
  },
  {
    name: 'Danfoss',
    path: '/danfoss.php',
    desc: 'Тепловая автоматика',
    className: 'danfoss',
  },
  {
    name: 'SIT',
    path: '/sitgroup.php',
    desc: 'Газовая автоматика',
    className: 'sit',
  },
  {
    name: 'Satronic',
    path: '/satronic.php',
    desc: 'Автоматика горения',
    className: 'satronic',
  },
  {
    name: 'DUNGS',
    path: '/dungs.php',
    desc: 'Газовые компоненты',
    className: 'dungs',
  },
  {
    name: 'Kromschröder',
    path: '/kromschroder.php',
    desc: 'Контроль газоснабжения',
    className: 'krom',
  },
  {
    name: 'Jinzihao',
    path: '/zapchasti-jinzihao.php',
    desc: 'Запасные части горелок',
    className: 'jinzihao',
  },
  {
    name: 'MIZUDO',
    path: '/Mizudo.php',
    desc: 'Котлы и запасные части',
    className: 'mizudo',
  },
  {
    name: 'Baxi',
    path: '/baxi.php',
    desc: 'Котлы на компонентах Siemens',
    className: 'baxi',
  },
  {
    name: 'Rendamax',
    path: '/rendamax.php',
    desc: 'Отопительное оборудование',
    className: 'rendamax',
  },
  {
    name: 'MKC',
    path: '/mkc.php',
    desc: 'Информация об оборудовании',
    className: 'mkc',
  },
];
const categories = [
  {
    title: 'Автоматы горения',
    text: 'Управление и контроль работы горелок',
    href: '/automatic.php',
    icon: Flame,
  },
  {
    title: 'Контроллеры',
    text: 'Автоматизация котельных и отопления',
    href: '/kontrolleryi.php',
    icon: SlidersHorizontal,
  },
  {
    title: 'Датчики пламени',
    text: 'Контроль пламени на всех видах топлива',
    href: '/sensors.php',
    icon: ScanLine,
  },
  {
    title: 'Клапаны и приводы',
    text: 'Регулирование расхода и подачи',
    href: '/acvatix.php',
    icon: Settings2,
  },
  {
    title: 'Термостаты',
    text: 'Точное поддержание температуры',
    href: '/termostat.php',
    icon: Gauge,
  },
  {
    title: 'Датчики Symaro',
    text: 'Температура, давление, влажность',
    href: '/sensors-symaro.php',
    icon: SlidersHorizontal,
  },
];
const PHONE = '+7 (495) 792-83-87';
function Logo() {
  return (
    <a href="/" className="logo" aria-label="ТеплоГазАвтоматика — главная">
      <span className="logo-symbol">
        <Flame size={29} strokeWidth={1.7} />
      </span>
      <span>
        ТеплоГаз<span className="logo-light">Автоматика</span>
        <small>ИНЖЕНЕРНАЯ АВТОМАТИКА</small>
      </span>
    </a>
  );
}
function Header({ path }: { path: string }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <div className="topbar">
        <div className="container">
          <span>Компоненты котлов, горелок и систем отопления</span>
          <span>
            <MapPin size={13} /> Московская область <i /> Пн–Пт, 9:00–19:00
          </span>
        </div>
      </div>
      <header className="header">
        <div className="container header-inner">
          <Logo />
          <nav
            className={open ? 'main-nav open' : 'main-nav'}
            aria-label="Основная навигация"
          >
            <a
              className={path === '/katalog.php' ? 'active' : ''}
              href="/katalog.php"
            >
              Каталог
            </a>
            <a
              className={path === '/service.php' ? 'active' : ''}
              href="/service.php"
            >
              Сервис и монтаж
            </a>
            <a
              className={path === '/about-company.php' ? 'active' : ''}
              href="/about-company.php"
            >
              О компании
            </a>
            <a
              className={path === '/contact.php' ? 'active' : ''}
              href="/contact.php"
            >
              Контакты
            </a>
          </nav>
          <a href="tel:+74957928387" className="header-phone">
            {PHONE}
            <small>Отдел продаж</small>
          </a>
          <button
            className="menu-toggle"
            aria-label={open ? 'Закрыть меню' : 'Открыть меню'}
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </header>
    </>
  );
}
function Footer() {
  return (
    <footer>
      <div className="container footer-main">
        <div>
          <Logo />
          <p>
            Точные решения для надёжной
            <br />
            работы отопительного оборудования.
          </p>
        </div>
        <div>
          <h3>Оборудование</h3>
          <a href="/katalog.php">Каталог продукции</a>
          <a href="/siemens_inside.php">Siemens Inside</a>
          <a href="/price.php">Прайс-листы и брошюры</a>
          <a href="/out-production.php">Снятое с производства</a>
        </div>
        <div>
          <h3>Компания</h3>
          <a href="/about-company.php">О компании</a>
          <a href="/service.php">Ремонт горелок</a>
          <a href="/boiler.php">Монтаж котлов</a>
          <a href="/news.php">Новости</a>
        </div>
        <div>
          <h3>Связаться с нами</h3>
          <a className="footer-phone" href="tel:+74957928387">
            {PHONE}
          </a>
          <a href="mailto:teplogas1@mail.ru">teplogas1@mail.ru</a>
          <p>Пн–Пт, 9:00–19:00</p>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} ТеплоГазАвтоматика</span>
        <span>Автоматика. Компоненты. Инженерный подход.</span>
        <a href="/contact.php">
          Офис и склад <ArrowUpRight size={14} />
        </a>
      </div>
    </footer>
  );
}
function SearchBox({ large = false }: { large?: boolean }) {
  const [value, setValue] = useState('');
  return (
    <search>
      <form
        action="/katalog.php"
        className={large ? 'search-box large' : 'search-box'}
      >
        <Search size={21} />
        <input
          aria-label="Поиск по каталогу"
          name="q"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="Модель, артикул или название оборудования"
        />
        <button aria-label="Найти в каталоге" type="submit">
          <ArrowRight size={22} />
        </button>
      </form>
    </search>
  );
}
function ContactBand() {
  return (
    <section className="contact-band">
      <div className="container">
        <div>
          <span className="eyebrow">ПОМОЖЕМ С ПОДБОРОМ</span>
          <h2>Нужен конкретный компонент?</h2>
          <p>
            Сообщите модель котла, горелки или артикул детали.
            <br />
            Уточним совместимость, наличие и стоимость.
          </p>
        </div>
        <div className="contact-band-actions">
          <a href="tel:+74957928387">
            {PHONE} <ArrowUpRight size={26} />
          </a>
          <a className="button light" href="mailto:teplogas1@mail.ru">
            <Mail size={18} /> Написать специалисту
          </a>
        </div>
      </div>
    </section>
  );
}
function Home() {
  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <div className="eyebrow">
              <span className="status-dot" /> КОМПОНЕНТЫ, НА КОТОРЫЕ МОЖНО
              ПОЛОЖИТЬСЯ
            </div>
            <h1>
              Точная автоматика.
              <br />
              <span>Надёжное тепло.</span>
            </h1>
            <p>
              Оборудование и запасные части для котлов,
              <br className="desktop-break" /> горелок и тепловых пунктов. От
              подбора
              <br className="desktop-break" /> компонентов до монтажа и сервиса.
            </p>
            <div className="hero-actions">
              <a className="button accent" href="/katalog.php">
                Перейти в каталог <ArrowUpRight size={20} />
              </a>
              <a className="hero-secondary" href="/contact.php">
                Связаться с нами <ArrowRight size={18} />
              </a>
            </div>
            <div className="hero-proof">
              <span>
                <Check size={17} /> Техническая документация
              </span>
              <span>
                <Check size={17} /> Собственный склад
              </span>
            </div>
          </div>
          <a className="hero-product" href="/automatic.php">
            <div className="product-top">
              <span className="siemens">SIEMENS</span>
              <span className="micro">АВТОМАТИКА ГОРЕНИЯ</span>
            </div>
            <div className="hero-product-picture">
              <img
                src="/media/hero-lme.jpg"
                alt="Автомат горения Siemens LME11"
                width="428"
                height="317"
                fetchPriority="high"
              />
            </div>
            <div className="product-bottom">
              <div>
                <span className="micro">
                  КОНТРОЛЬ. БЕЗОПАСНОСТЬ. СТАБИЛЬНОСТЬ.
                </span>
                <h2>Автоматы горения</h2>
                <p>Siemens · Серия LME</p>
              </div>
              <span className="circle-link">
                <ArrowUpRight size={25} />
              </span>
            </div>
          </a>
        </div>
        <div className="hero-bottom container">
          <span>
            <b>С 2005 года</b> специализируемся на компонентах Siemens
          </span>
          <span>
            Для инженеров, монтажников и снабжения{' '}
            <span aria-hidden="true">↓</span>
          </span>
        </div>
      </section>
      <section className="brands-strip">
        <div className="container">
          <span className="micro">
            ПРОВЕРЕННЫЕ
            <br />
            ПРОИЗВОДИТЕЛИ
          </span>
          {brands.slice(0, 6).map((b) => (
            <a
              key={b.path}
              className={'brand-word ' + b.className}
              href={b.path}
            >
              {b.name}
            </a>
          ))}
          <a
            className="all-brands"
            href="/katalog.php#brands"
            aria-label="Все производители"
          >
            <ArrowRight size={22} />
          </a>
        </div>
      </section>
      <section className="section container">
        <div className="section-heading">
          <div>
            <span className="eyebrow">01 / КАТАЛОГ ОБОРУДОВАНИЯ</span>
            <h2>Всё для точной работы системы</h2>
          </div>
          <a className="text-link" href="/katalog.php">
            Весь каталог <ArrowUpRight size={19} />
          </a>
        </div>
        <SearchBox large />
        <div className="category-grid">
          {categories.map((c, i) => (
            <a href={c.href} className="category-card" key={c.href}>
              <div className="category-card-top">
                <c.icon size={29} strokeWidth={1.5} />
                <span>0{i + 1}</span>
              </div>
              <h3>{c.title}</h3>
              <p>{c.text}</p>
              <ArrowUpRight className="card-arrow" size={21} />
            </a>
          ))}
        </div>
      </section>
      <section className="solution-section">
        <div className="container solution-grid">
          <div className="solution-image">
            <span className="eyebrow">SIEMENS INSIDE</span>
            <img
              src="/media/albatros-panel.jpg"
              width="290"
              height="214"
              alt="Панель управления Siemens Albatros2 AVS37.294"
              loading="lazy"
            />
            <span className="solution-model">
              ALBATROS2 <span>AVS37.294</span>
            </span>
          </div>
          <div className="solution-copy">
            <span className="eyebrow">02 / КОМПЛЕКСНЫЕ РЕШЕНИЯ</span>
            <h2>
              Управление теплом.
              <br />
              На базе Siemens.
            </h2>
            <p>
              Автоматизация котельных на базе Albatros2. Контроллеры, панели
              оператора и датчики — компоненты для согласованной работы вашей
              системы.
            </p>
            <a href="/siemens_inside.php" className="button navy">
              Программа Siemens Inside <ArrowUpRight size={19} />
            </a>
            <a href="/siemens-components.php" className="text-link">
              Котлы на компонентах Siemens <ArrowRight size={17} />
            </a>
          </div>
        </div>
      </section>
      <section className="section container">
        <div className="section-heading">
          <div>
            <span className="eyebrow">03 / ИНЖЕНЕРНЫЙ СЕРВИС</span>
            <h2>Не только поставка оборудования</h2>
          </div>
          <span className="section-note">Москва и Московская область</span>
        </div>
        <div className="service-grid">
          <a className="service-card" href="/service.php">
            <Wrench size={30} strokeWidth={1.5} />
            <div>
              <span className="micro">ДИАГНОСТИКА И ОБСЛУЖИВАНИЕ</span>
              <h3>Ремонт горелок и котлов</h3>
              <p>
                Газовые, жидкотопливные и комбинированные горелки. Диагностика,
                замена компонентов и настройка газоанализатором.
              </p>
              <span className="text-link">
                Подробнее о ремонте <ArrowUpRight size={19} />
              </span>
            </div>
          </a>
          <a className="service-card" href="/boiler.php">
            <Building2 size={30} strokeWidth={1.5} />
            <div>
              <span className="micro">МОНТАЖ ОБОРУДОВАНИЯ</span>
              <h3>Тепло начинается с установки</h3>
              <p>
                Монтаж котлов Baxi, Rendamax, Elco и Mizudo. Работаем в том
                числе с оборудованием, которое вы уже приобрели.
              </p>
              <span className="text-link">
                Подробнее о монтаже <ArrowUpRight size={19} />
              </span>
            </div>
          </a>
        </div>
      </section>
      <ContactBand />
    </>
  );
}
function Catalog() {
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState('Все');
  const [items, setItems] = useState<SearchItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [limit, setLimit] = useState(36);
  useEffect(() => {
    const abort = new AbortController();
    fetch('/search-index.json', { signal: abort.signal })
      .then((r) => {
        if (!r.ok) throw Error();
        return r.json();
      })
      .then((data) => {
        setItems(data as SearchItem[]);
        const params = new URLSearchParams(window.location.search);
        setQuery(params.get('q') || params.get('search') || '');
      })
      .catch((e) => {
        if (e.name !== 'AbortError') setError(true);
      })
      .finally(() => setLoading(false));
    return () => abort.abort();
  }, []);
  const results = useMemo(() => {
    const words = query
      .toLocaleLowerCase('ru')
      .trim()
      .split(/\s+/)
      .filter(Boolean);
    return items
      .filter(
        (i) =>
          (filter === 'Все' || i.group === filter) &&
          words.every((w) =>
            (i.title + ' ' + i.text).toLocaleLowerCase('ru').includes(w),
          ),
      )
      .sort(
        (a, b) =>
          Number(b.title.toLowerCase().includes(query.toLowerCase())) -
          Number(a.title.toLowerCase().includes(query.toLowerCase())),
      );
  }, [items, query, filter]);
  return (
    <div className="container catalog-page">
      <Breadcrumb title="Каталог" />
      <div className="page-heading">
        <span className="eyebrow">ОБОРУДОВАНИЕ И ЗАПАСНЫЕ ЧАСТИ</span>
        <h1>Каталог продукции</h1>
        <p>Найдите компонент по производителю, названию или артикулу.</p>
      </div>
      <search>
        <form
          className="search-box large catalog-search"
          onSubmit={(e) => {
            e.preventDefault();
            const u = new URL(window.location.href);
            if (query) u.searchParams.set('q', query);
            else u.searchParams.delete('q');
            window.history.replaceState({}, '', u);
          }}
        >
          <Search size={22} />
          <input
            name="q"
            aria-label="Поиск оборудования"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setLimit(36);
            }}
            placeholder="Например, LME, RVS63 или датчик пламени"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Очистить поиск"
            >
              <X size={20} />
            </button>
          )}
          <button type="submit" className="search-submit">
            Найти <ArrowRight size={19} />
          </button>
        </form>
      </search>
      <div className="filter-row" aria-label="Фильтр по производителю">
        {['Все', ...brands.map((b) => b.name)].map((name) => (
          <button
            key={name}
            className={filter === name ? 'selected' : ''}
            onClick={() => {
              setFilter(name);
              setLimit(36);
            }}
            aria-pressed={filter === name}
          >
            {name}
          </button>
        ))}
      </div>
      {!query && filter === 'Все' ? (
        <>
          <section id="brands" className="catalog-brands">
            <div className="section-heading">
              <h2>По производителю</h2>
              <span className="section-note">
                Каталоги и техническая документация
              </span>
            </div>
            <div className="brand-grid">
              {brands.map((b) => (
                <a key={b.path} href={b.path}>
                  <span className={'brand-word ' + b.className}>{b.name}</span>
                  <p>{b.desc}</p>
                  <ArrowUpRight size={21} />
                </a>
              ))}
            </div>
          </section>
          <section className="catalog-categories">
            <h2>По типу оборудования</h2>
            <div className="category-grid">
              {categories.map((c) => (
                <a href={c.href} className="category-card compact" key={c.href}>
                  <c.icon size={25} />
                  <h3>{c.title}</h3>
                  <ArrowUpRight size={20} />
                </a>
              ))}
            </div>
          </section>
        </>
      ) : null}
      <section className="catalog-results">
        <div className="results-heading">
          <h2>
            {query
              ? 'Результаты поиска'
              : filter !== 'Все'
                ? filter
                : 'Все разделы и модели'}
          </h2>
          <output>
            {loading ? 'Загрузка…' : `${results.length} материалов`}
          </output>
        </div>
        {error ? (
          <div className="empty-state">
            <h3>Не удалось загрузить поиск</h3>
            <p>Обновите страницу или откройте каталог производителя выше.</p>
            <button
              className="button navy"
              onClick={() => window.location.reload()}
            >
              Обновить страницу
            </button>
          </div>
        ) : !loading && !results.length ? (
          <div className="empty-state">
            <Search size={30} />
            <h3>По вашему запросу ничего не найдено</h3>
            <p>
              Попробуйте часть артикула или название серии. Мы также поможем с
              подбором по телефону {PHONE}.
            </p>
            <button
              className="button navy"
              onClick={() => {
                setQuery('');
                setFilter('Все');
              }}
            >
              Сбросить поиск
            </button>
          </div>
        ) : (
          <div className="results-grid">
            {results.slice(0, limit).map((item) => (
              <a href={item.path} key={item.path} className="result-card">
                <span className="micro">{item.group || 'ТЕПЛОГАЗАВТОМАТИКА'}</span>
                <h3>{item.title}</h3>
                <p>
                  {item.text.slice(0, 130)}
                  {item.text.length > 130 ? '…' : ''}
                </p>
                <ArrowUpRight size={18} />
              </a>
            ))}
          </div>
        )}
        {results.length > limit && (
          <button
            className="button outline load-more"
            onClick={() => setLimit(limit + 36)}
          >
            Показать ещё ({results.length - limit}) <ArrowRight size={18} />
          </button>
        )}
      </section>
    </div>
  );
}
function Breadcrumb({ title, group }: { title: string; group?: string }) {
  const brand = brands.find((b) => b.name === group);
  return (
    <nav className="breadcrumb" aria-label="Хлебные крошки">
      <a href="/">Главная</a>
      <ChevronRight size={13} />
      {title !== 'Каталог' && (
        <>
          <a href="/katalog.php">Каталог</a>
          <ChevronRight size={13} />
        </>
      )}
      {brand && title !== brand.name && (
        <>
          <a href={brand.path}>{brand.name}</a>
          <ChevronRight size={13} />
        </>
      )}
      <span>{title}</span>
    </nav>
  );
}
function Sidebar({ page }: { page: Page }) {
  return (
    <aside className="catalog-sidebar">
      <a href="/katalog.php" className="sidebar-title">
        <Menu size={18} /> Каталог оборудования
      </a>
      <div className="sidebar-brands">
        {brands.map((b) => (
          <a
            href={b.path}
            className={page.group === b.name ? 'active' : ''}
            key={b.path}
          >
            {b.name}
            <ChevronRight size={15} />
          </a>
        ))}
      </div>
      <div className="sidebar-help">
        <FileText size={25} />
        <h3>Технические материалы</h3>
        <p>Прайс-листы, инструкции и брошюры по оборудованию.</p>
        <a href="/price.php">
          Открыть документы <ArrowUpRight size={16} />
        </a>
      </div>
      <div className="sidebar-help dark">
        <Phone size={23} />
        <h3>Поможем с подбором</h3>
        <a href="tel:+74957928387">{PHONE}</a>
        <span>Пн–Пт, 9:00–19:00</span>
      </div>
    </aside>
  );
}
function ContentPage({ page }: { page: Page }) {
  const company = [
    '/about-company.php',
    '/contact.php',
    '/service.php',
    '/boiler.php',
    '/news.php',
  ].includes(page.path);
  return (
    <>
      <div className="container">
        <Breadcrumb title={page.title} group={page.group} />
        <div
          className={
            company ? 'content-layout company-layout' : 'content-layout'
          }
        >
          {!company && <Sidebar page={page} />}
          <main id="main-content" className="document-main">
            <div className="page-heading">
              <span className="eyebrow">
                {company
                  ? 'ТЕПЛОГАЗАВТОМАТИКА / ' +
                    (page.path === '/service.php' || page.path === '/boiler.php'
                      ? 'ИНЖЕНЕРНЫЙ СЕРВИС'
                      : 'КОМПАНИЯ')
                  : page.group || 'КАТАЛОГ ОБОРУДОВАНИЯ'}
              </span>
              <h1>{page.title}</h1>
            </div>
            {page.path === '/contact.php' ? (
              <Contacts />
            ) : (
              <>
                <div
                  className="source-content"
                  dangerouslySetInnerHTML={{ __html: page.html }}
                />
                {page.children.length > 0 && (
                  <section className="child-section">
                    <h2>Разделы каталога</h2>
                    <div className="child-links">
                      {page.children.map((c, i) => (
                        <a href={c.href} key={c.href + i}>
                          {c.text}
                          <ArrowUpRight size={18} />
                        </a>
                      ))}
                    </div>
                  </section>
                )}
                {!company && (
                  <div className="availability">
                    <Phone size={20} />
                    <span>
                      Наличие, совместимость и актуальную стоимость уточняйте у
                      специалиста: <a href="tel:+74957928387">{PHONE}</a>.
                    </span>
                  </div>
                )}
              </>
            )}
            {page.path === '/service.php' && (
              <div className="engineer-contacts">
                <a className="button navy" href="tel:+79262800730">
                  Виталий: +7 926 280-07-30 <Phone size={17} />
                </a>
                <a className="button outline" href="tel:+79647041697">
                  Сергей: +7 964 704-16-97 <Phone size={17} />
                </a>
              </div>
            )}
            {company && page.path !== '/contact.php' && (
              <a href="/contact.php" className="button navy article-contact">
                Связаться с нами <ArrowUpRight size={18} />
              </a>
            )}
          </main>
        </div>
      </div>
      <ContactBand />
    </>
  );
}
function Contacts() {
  const map =
    'https://yandex.ru/maps/?text=' +
    encodeURIComponent(
      'Московская область, Королёв, Большая Комитетская улица, 6/25',
    );
  return (
    <div className="contacts-grid">
      <div className="contact-detail">
        <Phone />
        <span className="micro">ОТДЕЛ ПРОДАЖ</span>
        <a href="tel:+74957928387">{PHONE}</a>
        <p>Подбор оборудования, наличие и стоимость</p>
      </div>
      <div className="contact-detail">
        <Mail />
        <span className="micro">ЭЛЕКТРОННАЯ ПОЧТА</span>
        <a href="mailto:teplogas1@mail.ru">teplogas1@mail.ru</a>
        <p>Заявки и технические вопросы</p>
      </div>
      <div className="contact-detail address">
        <MapPin />
        <span className="micro">ОФИС, СКЛАД И БУХГАЛТЕРИЯ</span>
        <h2>
          Московская область,
          <br />
          г. Юбилейный, ул. Б. Комитетская, 6/25, 105
        </h2>
        <p>Почтовый индекс: 141092</p>
        <a
          className="text-link"
          href={map}
          target="_blank"
          rel="noopener noreferrer"
        >
          Открыть карту <ArrowUpRight size={18} />
        </a>
      </div>
      <div className="contact-detail">
        <Clock3 />
        <span className="micro">РЕЖИМ РАБОТЫ</span>
        <h2>Пн–Пт, 9:00–19:00</h2>
        <p>
          Ремонт котлов и горелок — без выходных.
          <br />
          <a className="text-link" href="/service.php">
            Контакты мастеров <ArrowRight size={17} />
          </a>
        </p>
      </div>
    </div>
  );
}
export default function App({ page }: { page: Page }) {
  return (
    <>
      <a className="skip-link" href="#main-content">
        Перейти к содержанию
      </a>
      <Header path={page.path} />
      {page.path === '/' ? (
        <main id="main-content">
          <Home />
        </main>
      ) : page.path === '/katalog.php' ? (
        <main id="main-content">
          <Catalog />
        </main>
      ) : page.path === '/404' ? (
        <main id="main-content" className="container not-found">
          <span className="eyebrow">404</span>
          <h1>Страница не найдена</h1>
          <p>Найдите нужное оборудование в каталоге или свяжитесь с нами.</p>
          <a className="button navy" href="/katalog.php">
            Открыть каталог <ArrowRight size={18} />
          </a>
        </main>
      ) : (
        <ContentPage page={page} />
      )}
      <Footer />
    </>
  );
}
