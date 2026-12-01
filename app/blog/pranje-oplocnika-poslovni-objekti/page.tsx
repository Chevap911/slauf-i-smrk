import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft, Phone, ArrowRight } from 'lucide-react';
import styles from './article.module.css';
import ArticleQuote from '@/components/ArticleQuote/ArticleQuote';
import { OG_IMAGE } from '@/lib/seo';

const SLUG = 'pranje-oplocnika-poslovni-objekti';
const IMG = '/projekti/samobor';

export const metadata: Metadata = {
    title: 'Pranje opločnika za tvrtke u Zagrebu | Šlauf i Šmrk',
    description: 'Opločnik ispred trgovine, kolodvora ili zgrade peremo vrućom vodom do 130 °C, noću i uz probni dio. Kako radimo, što pranje ne može i kako do ponude.',
    alternates: { canonical: `/blog/${SLUG}` },
    openGraph: {
        title: 'Pranje opločnika ispred poslovnih i javnih objekata u Zagrebu',
        description: 'Vruća voda, rotacijski čistač i rad noću: kako smo oprali kolodvor u Samoboru i što to znači za vaš prostor.',
        url: `https://slaufismrk.com/blog/${SLUG}`,
        type: 'article',
        images: [OG_IMAGE],
    },
};

const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Početna', item: 'https://slaufismrk.com/' },
        { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://slaufismrk.com/blog' },
        { '@type': 'ListItem', position: 3, name: 'Pranje opločnika za tvrtke i javne prostore', item: `https://slaufismrk.com/blog/${SLUG}` },
    ],
};

// FAQ: isti tekst stoji vidljivo na dnu stranice (site-check provjerava da se podudaraju).
const FAQ = [
    {
        q: 'Morate li zatvoriti prostor dok peremo opločnik?',
        a: 'Ne. Radimo noću ili izvan radnog vremena, a mokri dio ogradimo trakom. Na autobusnom kolodvoru u Samoboru kolodvor je radio cijelo vrijeme dok smo prali.',
    },
    {
        q: 'Koliko košta pranje opločnika za tvrtku ili javni prostor?',
        a: 'Cijena je po ponudi nakon procjene i probnog dijela. Probni dio pokaže koliko se vaš pod može očistiti, pa ponuda vrijedi za rezultat koji ste vidjeli.',
    },
    {
        q: 'Skida li vruća voda žvakaće i masne mrlje?',
        a: 'Žvakaće i svježe masne mrlje vruća voda omekša i skine s betona. Stare mrlje od ulja koje su ušle duboko u pore posvijetle, ali ne obećavamo da će nestati bez traga.',
    },
    {
        q: 'Koliko često treba prati opločnik ispred poslovnog objekta?',
        a: 'Ovisi o prometu. Ulaz u trgovinu ili stajalište kroz koje prođe puno ljudi zaprlja se brže od dvorišta uprave. Nakon prvog pranja dogovorimo ritam prema tome kako se vaš pod ponaša.',
    },
];

const figure = { margin: 0 } as const;
const img = { width: '100%', height: 'auto', borderRadius: '0.75rem' } as const;
const cap = { fontSize: '0.85rem', color: '#666', marginTop: '0.35rem' } as const;
const pair = { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem', margin: '1.25rem 0 2rem' } as const;
const single = { margin: '1.25rem 0 2rem', maxWidth: '420px' } as const;

export default function BlogArticle() {
    const articleSchema = {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: 'Pranje opločnika ispred poslovnih i javnih objekata u Zagrebu',
        description: 'Kako peremo opločnik ispred trgovina, kolodvora i poslovnih zgrada: vruća voda, rotacijski čistač, rad noću, probni dio i što pranje ne može.',
        author: { '@type': 'Organization', name: 'Šlauf i Šmrk' },
        publisher: { '@type': 'Organization', name: 'Šlauf i Šmrk' },
        datePublished: '2026-12-01',
        dateModified: '2026-12-01',
    };

    const faqSchema = {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: FAQ.map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
    };

    return (
        <div className={styles.page}>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

            <article className={styles.article}>
                <div className="container">
                    <Link href="/blog" className={styles.back}>
                        <ArrowLeft size={16} /> Natrag na blog
                    </Link>

                    <header className={styles.header}>
                        <span className={styles.category}>Naš posao</span>
                        <h1>Pranje opločnika ispred poslovnih i javnih objekata u Zagrebu</h1>
                        <p className={styles.meta}>Objavljeno 1. prosinca 2026. · Šlauf i Šmrk</p>
                    </header>

                    <div className={styles.content}>
                        <p>
                            Opločnik ispred trgovine, kolodvora ili poslovne zgrade peremo <strong>vrućom vodom do 130 °C</strong> i
                            strojem do 500 bara, s rotacijskim čistačem koji ne prska po izlozima i prolaznicima. Radimo noću ili
                            izvan radnog vremena, pa prostor ostaje otvoren. Cijena je po ponudi nakon procjene i probnog dijela.
                        </p>

                        <h2>Zašto vruća voda na opločniku ispred poslovnog prostora</h2>
                        <p>
                            Hladna voda skine prašinu i lišće. Žvakaće, masne tragove od hrane i ulje s parkirnih mjesta samo
                            razmaže. Vruća voda ih omekša i odvoji od betona, pa ih mlaz odnese umjesto da ih razvuče po
                            ploči. Na opločniku uz ulaze, klupe i stajališta to je razlika između poda koji je mokar i poda koji
                            je čist.
                        </p>
                        <p>
                            Kako vruća voda radi na žvakaćima i ulju, s primjerima, opisali smo u tekstu{' '}
                            <Link href="/blog/pranje-vrucom-vodom-ulje-zvakace" className={styles.inlineLink}>
                                ulje i žvakaće s betona: pranje vrućom vodom
                            </Link>
                            .
                        </p>

                        <h2>Primjer: autobusni kolodvor u Samoboru</h2>
                        <p>
                            U rujnu smo na kolodvoru oprali probni dio poda uz jednu klupu. Glavni posao napravili smo u
                            listopadu, kroz nekoliko noći. Veliku površinu prali smo rotacijskim čistačem, a uz stupove i klupe
                            ručnom mlaznicom, jer tamo okrugla glava čistača ne dolazi do ruba.
                        </p>
                        <p>
                            Mokri dio smo ogradili trakom. Kolodvor je radio cijelo vrijeme, a putnici su
                            prolazili oko ograđenog dijela.
                        </p>

                        <div style={pair}>
                            <figure style={figure}>
                                <Image src={`${IMG}/kolodvor-samobor-klupa-prije.webp`} alt="Siv i tamno zamrljan opločnik ispred klupe na kolodvoru u Samoboru prije pranja" width={1200} height={1600} style={img} sizes="(max-width: 768px) 50vw, 400px" />
                                <figcaption style={cap}>Prije: pod uz klupu, tamne mrlje i žvakaće</figcaption>
                            </figure>
                            <figure style={figure}>
                                <Image src={`${IMG}/kolodvor-samobor-klupa-poslije.webp`} alt="Isti opločnik ispred klupe na kolodvoru u Samoboru nakon pranja vrućom vodom, svijetle i ujednačene ploče" width={1200} height={1600} style={img} sizes="(max-width: 768px) 50vw, 400px" />
                                <figcaption style={cap}>Poslije: iste ploče, ujednačena boja</figcaption>
                            </figure>
                        </div>

                        <h2>Kome peremo opločnik u Zagrebu i okolici</h2>
                        <p>
                            Komunalnim poduzećima, gradovima i općinama za kolodvore, trgove i tržnice, upraviteljima trgovačkih centara i garaža te lokalima s ulazom na opločnik. Zajedničko im je da kroz prostor svaki dan prođe puno ljudi, a zatvoriti ga se ne može.
                        </p>
                        <p>
                            Javnim naručiteljima šaljemo jednu ponudu s opsegom i terminima, nakon obilaska i probnog dijela.
                            Ako prostor ima i fasadu ili zidove koje treba oprati, to ide u istu ponudu, pa ne dolazimo dvaput.
                        </p>

                        <h2>Što je uključeno kad peremo opločnik za tvrtku</h2>
                        <p>
                            Prije ponude dođemo na lokaciju i operemo probni dio. Vi na svom podu vidite što pranje može, a mi
                            vidimo koliko je pod zaprljan i koliko će posao trajati. Tek onda šaljemo ponudu.
                        </p>
                        <p>
                            Termin dogovaramo prema vašem radnom vremenu, najčešće noću. Mokri dio ogradimo, a nakon posla
                            dobivate fotografije prije i poslije i račun. Sve o radu za tvrtke i
                            ustanove piše na stranici{' '}
                            <Link href="/usluge/poslovni-objekti" className={styles.inlineLink}>
                                pranje poslovnih i javnih objekata
                            </Link>
                            .
                        </p>

                        <figure style={single}>
                            <Image src={`${IMG}/kolodvor-samobor-rotacijski-cistac-para.webp`} alt="Pranje opločnika rotacijskim čistačem i vrućom vodom noću pod nadstrešnicom kolodvora u Samoboru, oko čistača se diže para" width={1200} height={1600} style={img} sizes="(max-width: 768px) 100vw, 420px" />
                            <figcaption style={cap}>Rotacijski čistač i vruća voda, noću pod nadstrešnicom kolodvora</figcaption>
                        </figure>

                        <ArticleQuote
                            location="blog-oplocnik-b2b"
                            service="b2b_commercial"
                            title="Trebate pranje opločnika ispred svog prostora?"
                            whatsappText="Pozdrav, zanima me pranje opločnika ispred poslovnog prostora. Šaljem slike za procjenu."
                        />

                        <h2>Koliko košta pranje opločnika za tvrtke</h2>
                        <p>
                            Za poslovne i javne prostore nemamo cijenu po m² na webu. Cijena je po ponudi nakon procjene i
                            probnog dijela, jer ovisi o površini i o tome što je na podu. Ulaz kolodvora i dvorište uprave iste
                            veličine nisu isti posao.
                        </p>
                        <p>
                            Ako perete dvorište, prilaz ili tlakavce uz kuću, cijene po m² su na stranici{' '}
                            <Link href="/usluge/pranje-tlakavaca" className={styles.inlineLink}>
                                pranje tlakavaca
                            </Link>
                            .
                        </p>

                        <figure style={single}>
                            <Image src={`${IMG}/kolodvor-samobor-granica-oprano-neoprano.webp`} alt="Granica između opranog svijetlog i neopranog tamnog dijela opločnika na kolodvoru u Samoboru" width={1050} height={1400} style={img} sizes="(max-width: 768px) 100vw, 420px" />
                            <figcaption style={cap}>Desno oprano, lijevo još ne: ista ploča, ista noć</figcaption>
                        </figure>

                        <h2>Što pranje opločnika ne može</h2>
                        <p>
                            Stare, duboko upijene mrlje od ulja posvijetle, ali ne obećavamo da će nestati bez traga. Napukle
                            ploče i ploče koje se klimaju ostaju takve, jer pranje skida prljavštinu, a ne popravlja pod. Na
                            čistom podu oštećenja se vide jasnije, pa vam to kažemo na probnom dijelu, prije ponude.
                        </p>
                        <p>
                            Grafiti na zidovima i stupovima uz opločnik su zaseban posao. Kako ih skidamo, piše u tekstu{' '}
                            <Link href="/blog/uklanjanje-grafita-zagreb" className={styles.inlineLink}>
                                uklanjanje grafita u Zagrebu
                            </Link>
                            .
                        </p>

                        <h2>Često postavljana pitanja</h2>
                        <div className={styles.faq}>
                            {FAQ.map(({ q, a }) => (
                                <div className={styles.faqItem} key={q}>
                                    <h3>{q}</h3>
                                    <p>{a}</p>
                                </div>
                            ))}
                        </div>

                        <div className={styles.closing}>
                            <p>
                                Pošaljite fotografiju opločnika i recite gdje je. Dogovorimo probni dio, a ponudu šaljemo
                                kad oboje vidimo rezultat.
                            </p>
                        </div>

                        <div className={styles.ctaBox}>
                            <h3>Zatražite procjenu za pranje opločnika</h3>
                            <p>Pošaljite fotografije i adresu prostora. Procjena je besplatna i bez obveze.</p>
                            <div className={styles.ctaButtons}>
                                <a href="https://wa.me/385958442806?text=Pozdrav%2C%20zanima%20me%20pranje%20oplo%C4%8Dnika%20ispred%20poslovnog%20prostora.%20%C5%A0aljem%20slike%20za%20procjenu." target="_blank" rel="noopener noreferrer" className={styles.ctaBtn}>
                                    WhatsApp upit
                                </a>
                                <a href="tel:+385958442806" className={styles.ctaBtnSecondary}>
                                    <Phone size={16} /> +385 95 844 2806
                                </a>
                            </div>
                        </div>

                        <div className={styles.relatedPosts}>
                            <h3>Povezano</h3>
                            <ul>
                                <li>
                                    <Link href="/usluge/poslovni-objekti">
                                        <ArrowRight size={14} /> Pranje poslovnih i javnih objekata
                                    </Link>
                                </li>
                                <li>
                                    <Link href="/blog/pranje-vrucom-vodom-ulje-zvakace">
                                        <ArrowRight size={14} /> Ulje i žvakaće s betona: pranje vrućom vodom
                                    </Link>
                                </li>
                                <li>
                                    <Link href="/blog/uklanjanje-grafita-zagreb">
                                        <ArrowRight size={14} /> Uklanjanje grafita u Zagrebu
                                    </Link>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </article>
        </div>
    );
}
