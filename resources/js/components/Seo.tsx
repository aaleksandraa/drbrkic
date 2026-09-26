import { Head } from '@inertiajs/react';
import type { SeoData } from '@/types';

function jsonLd(schema: Record<string, unknown>): string {
    return JSON.stringify(schema).replace(/</g, '\\u003c');
}

export default function Seo({ seo }: { seo: SeoData }) {
    const origin = new URL(seo.canonical).origin;

    return (
        <Head title={seo.title}>
            <meta head-key="description" name="description" content={seo.description} />
            <meta head-key="robots" name="robots" content={seo.robots} />
            <link head-key="canonical" rel="canonical" href={seo.canonical} />
            <link head-key="hreflang-bs" rel="alternate" hrefLang="bs" href={seo.canonical} />
            <link head-key="hreflang-default" rel="alternate" hrefLang="x-default" href={seo.canonical} />
            <meta head-key="og:title" property="og:title" content={seo.ogTitle} />
            <meta head-key="og:description" property="og:description" content={seo.ogDescription} />
            <meta head-key="og:type" property="og:type" content={seo.ogType} />
            <meta head-key="og:url" property="og:url" content={seo.canonical} />
            <meta head-key="og:image" property="og:image" content={seo.ogImage} />
            <meta head-key="og:locale" property="og:locale" content="bs_BA" />
            <meta head-key="og:site_name" property="og:site_name" content={seo.siteName} />
            <meta head-key="twitter:card" name="twitter:card" content="summary_large_image" />
            <meta head-key="twitter:title" name="twitter:title" content={seo.ogTitle} />
            <meta head-key="twitter:description" name="twitter:description" content={seo.ogDescription} />
            <meta head-key="twitter:image" name="twitter:image" content={seo.ogImage} />
            <meta head-key="geo.region" name="geo.region" content="BA-SRP" />
            <meta head-key="geo.placename" name="geo.placename" content="Doboj" />
            <link head-key="llms" rel="alternate" type="text/plain" href={`${origin}/llms.txt`} title="llms.txt" />
            <link head-key="llms-full" rel="alternate" type="text/plain" href={`${origin}/llms-full.txt`} title="llms-full.txt" />
            <link head-key="sitemap" rel="sitemap" type="application/xml" title="Sitemap" href={`${origin}/sitemap.xml`} />
            {seo.jsonLd.map((schema, i) => (
                <script
                    key={i}
                    head-key={`jsonld-${i}`}
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: jsonLd(schema) }}
                />
            ))}
        </Head>
    );
}
