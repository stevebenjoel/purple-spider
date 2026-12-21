import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import {
  categories,
  pages,
  partnershipSectors,
  site,
  type Category,
} from '@/lib/content';
import { PageView } from '@/components/page-content';
type Props = {
  params: Promise<{ slug?: string[] }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};
function getPage(slug?: string[]) {
  return pages.find((p) => p.path === `/${slug?.join('/') ?? ''}`);
}
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const page = getPage((await params).slug);
  if (!page) return { title: 'Page not found' };
  const url = process.env.SITE_URL;
  return {
    title: page.seoTitle
      ? { absolute: page.seoTitle }
      : page.path === '/'
        ? { absolute: `${site.name} | ${page.title}` }
        : page.label,
    ...(url ? { metadataBase: new URL(url) } : {}),
    description: page.description,
    alternates: url ? { canonical: new URL(page.path, url).href } : undefined,
    twitter: {
      card: 'summary_large_image',
      title: page.seoTitle ?? page.title,
      description: page.description,
      images: ['/opengraph-image'],
    },
    openGraph: {
      title: page.seoTitle ?? page.title,
      description: page.description,
      type: 'website',
      locale: 'en_NG',
      siteName: site.name,
      ...(url ? { url: new URL(page.path, url).href } : {}),
      images: [
        {
          url: '/opengraph-image',
          width: 1200,
          height: 630,
          alt: site.headline,
        },
      ],
    },
  };
}
export default async function Page({ params, searchParams }: Props) {
  const page = getPage((await params).slug);
  if (!page) notFound();
  const query = await searchParams;
  const category =
    typeof query.type === 'string' &&
    categories.includes(query.type as Category)
      ? (query.type as Category)
      : undefined;
  const sector =
    typeof query.sector === 'string' &&
    partnershipSectors.some((slug) => slug === query.sector)
      ? query.sector
      : undefined;
  return (
    <PageView
      page={page}
      category={page.path === '/contact' ? category : undefined}
      sector={sector}
      focus={
        query.focus === 'fleet'
          ? 'Fleet'
          : query.focus === 'estate'
            ? 'Estate'
            : undefined
      }
    />
  );
}
