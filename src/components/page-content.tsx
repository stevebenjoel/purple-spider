import Link from 'next/link';
import Image from 'next/image';
import {
  energyActions,
  projects,
  sectors,
  site,
  type Action,
  type Category,
  type PageContent,
} from '@/lib/content';
import { EnquiryForm } from './enquiry-form';
export function Actions({
  items,
  className = '',
}: {
  items: Action[];
  className?: string;
}) {
  return (
    <div className={`actions ${className}`}>
      {items.map((a) => (
        <Link className="button" href={a.href} key={a.href + a.label}>
          {a.label}
        </Link>
      ))}
    </div>
  );
}
const photographs = {
  fleet: {
    src: '/images/cng-tube-trailer.png',
    alt: 'AI-generated illustration of a CNG virtual-pipeline truck carrying stacked long cylinder tubes in an open-frame trailer',
  },
  estate: {
    src: '/images/estate.jpg',
    alt: 'A contemporary home illuminated at dusk',
  },
  community: {
    src: '/images/estate-community.jpg',
    alt: 'Aerial view of a landscaped residential community',
  },
  aviation: {
    src: '/images/aviation.jpg',
    alt: 'A private aircraft on the ground at sunset',
  },
  rice: {
    src: '/images/rice.jpg',
    alt: 'A hand holding mature golden rice grains before harvest',
  },
  partnership: {
    src: '/images/partnership.jpg',
    alt: 'Engineers discussing construction plans in Abuja',
  },
  lagos: {
    src: '/images/lagos.jpg',
    alt: 'The Lagos waterfront skyline at sunset',
  },
};
type PhotoName = keyof typeof photographs;
function Photo({
  name,
  priority = false,
}: {
  name: PhotoName;
  priority?: boolean;
}) {
  return (
    <Image
      src={photographs[name].src}
      alt={photographs[name].alt}
      width={1200}
      height={900}
      priority={priority}
      sizes="(max-width: 600px) 100vw, (max-width: 900px) 90vw, 50vw"
      className={`stock-photo photo-${name}`}
    />
  );
}
const projectPhotos: PhotoName[] = ['fleet', 'community', 'aviation', 'rice'];
const pagePhotos: Record<string, PhotoName> = {
  '/projects': 'partnership',
  '/energy': 'community',
  '/energy/fleets': 'fleet',
  '/energy/estates': 'estate',
  '/aviation-concierge': 'aviation',
  '/rice-mill': 'rice',
  '/businesses': 'lagos',
  '/about': 'lagos',
  '/partnerships': 'partnership',
};
function sectionId(page: PageContent, index: number) {
  return page.path === '/businesses'
    ? sectors[index].slug
    : `section-${index + 1}`;
}
function ProjectGrid({ all = false }: { all?: boolean }) {
  return (
    <div className="project-grid">
      {projects.slice(0, all ? 4 : 2).map((p, i) => (
        <article className="project" key={p.href}>
          <div className={`project-art project-art-${i}`}>
            <Photo name={projectPhotos[i]} />
          </div>
          <div className="project-body">
            <p className="eyebrow">{p.division}</p>
            <h3>
              <Link href={p.href}>{p.title}</Link>
            </h3>
            <p>{p.summary}</p>
            <p className="audience">{p.audience}</p>
            <div className="text-actions">
              <Link href={p.href}>
                Explore{' '}
                {i === 0
                  ? 'fleet CNG'
                  : i === 1
                    ? 'estate energy'
                    : 'the project'}
              </Link>
              <Link href={`/contact?type=${p.type}`}>Start an enquiry</Link>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
export function PageView({
  page,
  category,
  sector,
  focus,
}: {
  page: PageContent;
  category?: Category;
  sector?: string;
  focus?: string;
}) {
  const home = page.path === '/';
  const showProjects = ['/', '/projects', '/energy', '/businesses'].includes(
    page.path,
  );
  return (
    <>
      <section
        className={
          home
            ? 'hero'
            : `page-hero ${pagePhotos[page.path] ? 'photo-hero' : 'text-hero'}`
        }
      >
        {!home && (
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{page.label}</span>
          </nav>
        )}
        <div className="hero-copy">
          <p className="eyebrow">{page.eyebrow}</p>
          <h1>
            {home ? (
              <>
                Powering fleets. <br />
                <span>Energising estates.</span>
              </>
            ) : (
              page.title
            )}
          </h1>
          <p className="lead">{page.intro}</p>
          {home || page.path === '/energy' ? (
            <Actions items={energyActions} />
          ) : page.form && page.path !== '/contact' ? (
            <Actions
              items={[
                {
                  label:
                    page.form === 'fleet'
                      ? 'Discuss fleet refuelling'
                      : page.form === 'estate'
                        ? 'Discuss estate energy'
                        : page.form === 'aviation'
                          ? 'Send a charter enquiry'
                          : 'Start a partnership enquiry',
                  href: '#enquiry',
                },
              ]}
            />
          ) : null}
          {home && (
            <div className="hero-links">
              <Link href="/energy/fleets">Learn about fleet CNG</Link>
              <Link href="/energy/estates">Learn about estate energy</Link>
            </div>
          )}
        </div>
        {home ? (
          <figure className="hero-media">
            <div className="paired-scene">
              <Link href="/energy/fleets" className="scene">
                <Photo name="fleet" priority />
                <span>
                  On the move<small>Fleet CNG</small>
                </span>
              </Link>
              <Link href="/energy/estates" className="scene">
                <Photo name="estate" priority />
                <span>
                  At home<small>Estate energy</small>
                </span>
              </Link>
            </div>
            <figcaption>
              Two applications. One connected energy story.
            </figcaption>
          </figure>
        ) : pagePhotos[page.path] ? (
          <figure className="page-photo">
            <Photo name={pagePhotos[page.path]} priority />
            <figcaption>
              {pagePhotos[page.path] === 'fleet'
                ? 'AI-generated CNG truck illustration'
                : 'Illustrative stock photography'}
            </figcaption>
          </figure>
        ) : null}
      </section>
      {!home && page.sections.length > 0 && (
        <nav className="page-index" aria-label="On this page">
          <span>On this page</span>
          {page.sections.map((section, i) => (
            <Link key={section.title} href={`#${sectionId(page, i)}`}>
              {section.title.replace(/\.$/, '')}
            </Link>
          ))}
          {page.faqs && <Link href="#questions">Questions</Link>}
          {page.form && <Link href="#enquiry">Enquire</Link>}
        </nav>
      )}
      {showProjects && (
        <section className="section">
          <div className="section-heading">
            <p className="eyebrow">
              {page.path === '/energy' ? 'Two distinct needs' : site.phase}
            </p>
            <h2>
              {page.path === '/energy'
                ? 'Your route. Your community.'
                : 'Practical needs. Connected projects.'}
            </h2>
          </div>
          <ProjectGrid
            all={page.path === '/projects' || page.path === '/businesses'}
          />
          <p className="caption">
            Illustrative scenes; no specific facility or operating location is
            represented.
          </p>
        </section>
      )}
      {home && (
        <>
          <section className="beyond section">
            <div>
              <p className="eyebrow">Beyond energy</p>
              <h2>
                Connecting journeys.
                <br />
                Connecting supply.
              </h2>
              <p>
                Our work also connects travellers with compatible journeys and
                brings rice growers, processors and buyers into the same supply
                chain.
              </p>
            </div>
            <div className="beyond-links">
              {projects.slice(2).map((p, i) => (
                <article key={p.href}>
                  <Link
                    className="beyond-photo"
                    href={p.href}
                    tabIndex={-1}
                    aria-hidden="true"
                  >
                    <Photo name={i === 0 ? 'aviation' : 'rice'} />
                  </Link>
                  <div className="beyond-copy">
                    <p className="eyebrow">{p.division}</p>
                    <h3>
                      <Link href={p.href}>{p.title}</Link>
                    </h3>
                    <p>{p.summary}</p>
                    <Link href={p.href}>Discover the project</Link>
                  </div>
                </article>
              ))}
            </div>
          </section>
          <section className="section">
            <p className="eyebrow">Our businesses</p>
            <h2>
              A wider perspective.
              <br />A shared purpose.
            </h2>
            <div className="sector-list">
              {sectors.map((s) => (
                <Link href={`/businesses#${s.slug}`} key={s.slug}>
                  {s.title}
                  <span aria-hidden="true">+</span>
                </Link>
              ))}
            </div>
            <Actions
              items={[
                { label: 'View our current projects', href: '/projects' },
                { label: 'Explore all businesses', href: '/businesses' },
              ]}
            />
          </section>
        </>
      )}
      {page.sections.length > 0 && (
        <div
          className={`editorial-sections ${page.path === '/privacy' ? 'privacy-content' : ''}`}
        >
          {page.sections.map((s, i) => (
            <section
              className="editorial section"
              key={s.title}
              id={sectionId(page, i)}
            >
              <h2>{s.title}</h2>
              <div>
                <p>{s.text}</p>
                {s.items && (
                  <div className="editorial-items">
                    {s.items.map((item) => (
                      <article key={item.title}>
                        <h3>{item.title}</h3>
                        <p>{item.text}</p>
                      </article>
                    ))}
                  </div>
                )}
                {s.actions && <Actions items={s.actions} />}
              </div>
            </section>
          ))}
        </div>
      )}
      {page.faqs && (
        <section className="section faq" id="questions">
          <div>
            <p className="eyebrow">A useful starting point</p>
            <h2>{page.form === 'fleet' ? 'Fleet' : 'Estate'} questions</h2>
          </div>
          <div>
            {page.faqs.map((f) => (
              <details key={f.question}>
                <summary>{f.question}</summary>
                <p>{f.answer}</p>
              </details>
            ))}
          </div>
        </section>
      )}
      {page.form && (
        <EnquiryForm
          initialCategory={category ?? page.form}
          initialSector={sector}
          initialFocus={focus}
          sourcePath={page.path}
          selector={page.path === '/contact'}
        />
      )}
      {home && (
        <section className="partnership-banner">
          <figure>
            <Photo name="partnership" />
            <figcaption>
              Illustrative stock photograph, not Purple Spider staff.
            </figcaption>
          </figure>
          <div>
            <p className="eyebrow">Build the connection</p>
            <h2>
              Where does your
              <br />
              expertise fit?
            </h2>
            <p>
              For site owners, suppliers, engineers, developers and commercial
              partners. Bring your perspective to the conversation.
            </p>
            <Actions
              items={[{ label: 'Partner with us', href: '/partnerships' }]}
            />
          </div>
        </section>
      )}
    </>
  );
}
