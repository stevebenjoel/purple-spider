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
function ProjectGrid({ all = false }: { all?: boolean }) {
  return (
    <div className="project-grid">
      {projects.slice(0, all ? 4 : 2).map((p, i) => (
        <article className="project" key={p.href}>
          <div className={`project-art project-art-${i}`}>
            <Image
              src={
                i < 2 ? `/${i === 0 ? 'fleet' : 'estate'}.svg` : '/network.svg'
              }
              alt={
                i === 0
                  ? 'Original illustration of a commercial fleet at dusk'
                  : i === 1
                    ? 'Original illustration of residential homes at dusk'
                    : 'Original geometric network illustration'
              }
              width={800}
              height={420}
            />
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
      <section className={home ? 'hero' : 'page-hero'}>
        <div className="hero-copy">
          <p className="eyebrow">{page.eyebrow}</p>
          <h1>{page.title}</h1>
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
        {home && (
          <figure className="hero-media">
            <div className="paired-scene">
              <Image
                priority
                src="/fleet.svg"
                alt="Illustration of commercial vehicles on a Nigerian fleet route at dusk"
                width={800}
                height={420}
              />
              <Image
                priority
                src="/estate.svg"
                alt="Illustration of a modern Nigerian residential estate at dusk"
                width={800}
                height={420}
              />
            </div>
            <figcaption>
              Two applications. One connected energy story.{' '}
              <span>Original illustrations, not company facilities.</span>
            </figcaption>
          </figure>
        )}
      </section>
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
              {projects.slice(2).map((p) => (
                <article key={p.href}>
                  <p className="eyebrow">{p.division}</p>
                  <h3>
                    <Link href={p.href}>{p.title}</Link>
                  </h3>
                  <p>{p.summary}</p>
                  <Link href={p.href}>Discover the project</Link>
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
              id={page.path === '/businesses' ? sectors[i]?.slug : undefined}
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
        <section className="section faq">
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
        </section>
      )}
    </>
  );
}
