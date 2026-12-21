import Image from 'next/image';
import Link from 'next/link';
import Testimonials from '@/components/Testimonials';
import HomeHero from '@/components/HomeHero';
import PressBar from '@/components/PressBar';
import PostCover from '@/components/PostCover';
import { VENDORS } from '@/lib/vendors-content';
import { IMG } from '@/lib/content';
import { HEART_PARAS } from '@/lib/about-content';
import { POSTS, formatDate } from '@/lib/blog-content';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta({
  // Search-result title (Oct 2026, Arabella's wording).
  title: 'AWE | Weddings Designed to Leave You in Awe · Sedona & Scottsdale',
  brandSuffix: null,
  description:
    'AWE is a Sedona and Scottsdale wedding planner, with luxury planning, design, and coordination for Sedona, Scottsdale, and Las Vegas celebrations. 300+ events planned.',
  path: '/',
});

/*
 * Homepage, redesigned Oct 2026 as an editorial layout (it was a 1:1 copy of
 * the Wix page: a small boxed slideshow, a flat graphic with its text baked
 * in, and narrow, low-contrast paragraphs). Everything is now live text and
 * full-size photography:
 *   hero → divider → press banner → services → reviews →
 *   design photos → reviews → recent weddings → Dana + Arabella →
 *   meet Arabella → closing call to action.
 */

const REVEAL = [
  ['/blog/old-world-italian-inspired-wedding-tlaquepaque-sedona', 'sg-reveal-entrance-mermaid-gown', 1066, 1600, 'The bride in her lace mermaid gown and cross necklace and the groom in a shimmering plum jacket walking hand in hand into their reception'],
  ['/blog/old-world-italian-inspired-wedding-tlaquepaque-sedona', 'sg-reveal-entrance-courtyard-walk', 1600, 1066, 'The newlyweds holding hands and smiling as they walk into the reception past a tiled planter and stucco wall'],
  ['/blog/old-world-italian-inspired-wedding-tlaquepaque-sedona', 'sg-reveal-entrance-black-and-white', 1066, 1600, 'Black and white photo of the bride and groom entering their reception hand in hand, she mid-gasp with delight'],
  ['/blog/old-world-italian-inspired-wedding-tlaquepaque-sedona', 'sg-reveal-entrance-tilted-lantern', 1066, 1600, 'The bride and groom entering the reception beneath a glowing lantern, a red rose in the foreground'],
  ['/blog/spanish-inspired-wedding-tlaquepaque-sedona', 'ar-reveal-papel-picado-embrace', 1066, 1600, 'Two grooms in an olive suit and a marigold double-breasted jacket embracing beneath strings of papel picado in the Tlaquepaque courtyard'],
  ['/blog/spanish-inspired-wedding-tlaquepaque-sedona', 'ar-reveal-sweetheart-table-drapes', 1600, 1066, 'Two grooms stepping up to their draped sweetheart table, dahlias, roses and pillar candles at its base, a lantern chandelier overhead'],
  ['/blog/spanish-inspired-wedding-tlaquepaque-sedona', 'ar-reveal-groom-marigold-bolo', 1066, 1600, 'A groom in an olive suit with a bolo tie and marigold boutonniere laughing as he arrives at the reception'],
  ['/blog/garden-estate-wedding-lauberge-de-sedona', 'brides-walking-hand-in-hand-string-lights', 1290, 1720, 'Two brides in white gowns walking hand in hand beneath string lights, one holding a cocktail'],
  ['/blog/old-world-italian-inspired-wedding-tlaquepaque-sedona', 'sg-reveal-first-embrace-chandelier', 1067, 1600, 'The couple embracing beside the draped sweetheart table, a crystal chandelier with red amaranth glowing above'],
  ['/blog/old-world-italian-inspired-wedding-tlaquepaque-sedona', 'sg-reveal-bride-laughing-embrace', 1067, 1600, 'The bride laughing over the groom\'s shoulder as they hug, his shimmering plum jacket catching the light'],
  ['/blog/old-world-italian-inspired-wedding-tlaquepaque-sedona', 'sg-reveal-groom-bride-embrace-guest', 1600, 1066, 'The groom smiling at the camera in his shimmering plum jacket while the bride hugs a guest beside the red florals'],
  ['/blog/old-world-italian-inspired-wedding-tlaquepaque-sedona', 'sg-reveal-groom-pointing-smile', 1600, 1067, 'The groom in a black shirt and plum jacquard jacket pointing to his smile'],
  ['/gallery', 'reveal-couple-doorway-cream-sofa', 1017, 1600, 'The bride and groom, he in a black tuxedo holding a cocktail and she in a strapless gown with sheer gloves, smiling in a doorway as they enter the reception, a cream curved sofa in the foreground'],
  ['/gallery', 'reveal-couple-bw-courtyard-walk', 1600, 1067, 'Black and white photo of the couple walking hand in hand into the reception beneath a tree and string lights, his bow tie and her sheer cape sleeves and long veil in motion'],
  ['/blog/spanish-inspired-wedding-tlaquepaque-sedona', 'ar-reveal-groom-bw-dance-floor', 1066, 1600, 'Black and white photo of a groom in a double-breasted linen suit and bolo tie holding a cocktail on the dance floor, his husband walking behind him beneath papel picado'],
].map(([href, name, w, h, alt]) => ({ href, src: `/media/${name}.jpg`, w, h, alt }));

const H2 = 'm-0 font-display text-[24px] font-normal uppercase tracking-[0.16em] sm:text-[30px] md:text-[36px]';
const SCRIPT = 'font-script text-[40px] leading-none md:text-[56px]';
const LINK =
  'inline-block border-b border-[#443221] pb-1 text-[12px] font-light uppercase tracking-[0.2em] text-[#443221] no-underline transition-colors hover:border-tan hover:text-tan';
const EYEBROW = 'm-0 text-[11px] font-light uppercase tracking-[0.24em] text-brown';


const SERVICES = [
  {
    eyebrow: 'Signature',
    name: 'Full Planning + Design',
    href: '/services#full-planning',
    img: { src: '/media/chandeliers-string-lights-calla-tables.jpg', alt: 'Crystal chandeliers and string lights above long wooden tables with white calla lilies', w: 1290, h: 1843 },
  },
  {
    eyebrow: 'Starting at $10,500',
    name: 'Planning + Film Photography',
    href: '/services#dana-and-arabella',
    img: { src: '/media/ja-kiss-at-gate-359bdc33.jpg', alt: 'A bride in a lace mantilla and gold satin gown kissing her groom at the Tlaquepaque gate', w: 1333, h: 2000 },
  },
  {
    eyebrow: 'All-inclusive',
    name: 'Micro Weddings at Tlaquepaque',
    href: '/services#micro-weddings',
    img: { src: '/media/crystal-chandelier-amaranth-1b294729.jpg', alt: 'A crystal chandelier draped with red amaranth beneath string lights at night', w: 1333, h: 2000 },
  },
  {
    eyebrow: 'Starting at $5,900',
    name: 'Partial Planning',
    href: '/services#partial-planning',
    img: { src: '/media/sweetheart-table-how-sweet-it-is-chandelier.jpg', alt: 'A sweetheart table in sage linen under a crystal chandelier, with a banner reading How sweet it is to be loved by you', w: 1290, h: 1849 },
  },
  {
    eyebrow: 'Add-ons',
    name: 'À la Carte Services',
    href: '/services#a-la-carte',
    img: { src: '/media/red-anthurium-floral-table-d523165a.jpg', alt: 'Tall red anthurium, orchid and amaranth arrangement beside a crushed-velvet sweetheart table', w: 1333, h: 2000 },
  },
  {
    eyebrow: 'Reserve online',
    name: 'Rentals',
    href: '/rentals',
    img: { src: '/media/tlaquepaque-long-tables-candelabras-b3ab62f7.jpg', alt: 'Long candlelit tables with gold candelabras and red roses in a Tlaquepaque courtyard at night', w: 1333, h: 2000 },
  },
];

const AP = '/blog/spanish-inspired-wedding-tlaquepaque-sedona';
const CP = '/blog/club-porter-wedding-enchantment-resort-sedona';
// Design details from two recent weddings, each linking to its story.
// One wide feature (the Club Porter bar), then close-up details in a grid.
const DESIGN_FEATURE = {
  href: CP,
  src: '/media/cp-bar-wide-gold-shelf.jpg',
  alt: 'The full Club Porter bar framed by gold wire barstools, with beaded lamps and moss-green velvet drapery',
  w: 2000,
  h: 1333,
};
const BM = '/blog/garden-estate-wedding-lauberge-de-sedona';
const DESIGN = [
  { href: '/gallery', src: '/media/crystal-chandelier-amaranth-1b294729.jpg', alt: 'A crystal chandelier draped with red amaranth beneath string lights at night', w: 1333, h: 2000 },
  { href: '/gallery', src: '/media/red-anthurium-floral-table-d523165a.jpg', alt: 'Tall red anthurium, orchid and amaranth arrangement beside a crushed-velvet sweetheart table', w: 1333, h: 2000 },
  { href: BM, src: '/media/chandeliers-string-lights-calla-tables.jpg', alt: 'Crystal chandeliers and string lights above long wooden tables with white calla lilies', w: 1290, h: 1843 },
  { href: AP, src: '/media/ar-banquet-tables-courtyard-hi.jpg', alt: 'Banquet tables with taupe runners and terracotta pottery beneath papel picado in the Tlaquepaque courtyard', w: 1333, h: 2000 },
  { href: BM, src: '/media/sweetheart-table-how-sweet-it-is-chandelier.jpg', alt: 'A sweetheart table in sage linen under a crystal chandelier, with a banner reading How sweet it is to be loved by you', w: 1290, h: 1849 },
  { href: CP, src: '/media/cp-film-dessert-velvet.jpg', alt: 'A dessert display on green velvet drapery at Club Porter', w: 1347, h: 2000 },
];

export default function Home() {
  const recent = POSTS.slice(0, 3);
  return (
    <main className="text-[#443221]">
      <HomeHero />

      {/* The gold AWE mark with a small script line beneath (Oct 2026; the rules
          and diamonds either side were removed at Arabella's request) */}
      <div className="mx-auto flex max-w-[900px] flex-col items-center px-6 py-12 md:py-14">
        <Image src="/media/awe-logo-gold-d9f2a20d.png" alt="" width={648} height={242} className="h-auto w-[130px] md:w-[160px]" />
        <p className="m-0 mt-3 font-script text-[30px] leading-none text-[#9a8158] md:text-[36px]">with love, from arizona</p>
      </div>

      {/* Press (Style Me Pretty was baked into a graphic on live) */}
      <PressBar />

      {/* Services: three photo cards (heading reworded Oct 2026, was "The Offerings") */}
      <section className="mx-auto max-w-[1120px] px-6 py-12 text-center md:px-10 md:py-16">
        <div className={SCRIPT}>ways to</div>
        <h2 className={`${H2} mt-2`}>Work With Us</h2>
        <div className="mt-10 grid gap-14 md:grid-cols-3 md:gap-x-8 md:gap-y-16">
          {SERVICES.map((s) => (
            <Link key={s.name} href={s.href} className="group flex flex-col items-center no-underline text-inherit">
              <div className="w-full overflow-hidden">
                <Image
                  src={s.img.src}
                  alt={s.img.alt}
                  width={s.img.w}
                  height={s.img.h}
                  sizes="(min-width: 1120px) 340px, (min-width: 768px) 30vw, 92vw"
                  className="aspect-[4/5] h-auto w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
              </div>
              <p className={`${EYEBROW} mt-6`}>{s.eyebrow}</p>
              <h3 className="m-0 mt-2 font-display text-[19px] font-normal uppercase tracking-[0.12em] md:text-[21px]">{s.name}</h3>
              <span className={`${LINK} mt-5`}>Learn more</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Design photos from recent weddings */}
      <section className="mx-auto max-w-[1120px] px-6 pb-12 text-center md:px-10 md:pb-16">
        <div className={SCRIPT}>a peek at our</div>
        <h2 className={`${H2} mt-2`}>Design</h2>
        <Link href={DESIGN_FEATURE.href} className="group mt-10 block overflow-hidden">
          <Image
            src={DESIGN_FEATURE.src}
            alt={DESIGN_FEATURE.alt}
            width={DESIGN_FEATURE.w}
            height={DESIGN_FEATURE.h}
            sizes="(min-width: 1120px) 1040px, 92vw"
            className="h-auto w-full transition-transform duration-700 group-hover:scale-[1.02]"
          />
        </Link>
        <div className="mt-3 grid grid-cols-2 gap-3 md:mt-4 md:grid-cols-3 md:gap-4">
          {DESIGN.map((d) => (
            <Link key={d.src} href={d.href} className="group block overflow-hidden">
              <Image
                src={d.src}
                alt={d.alt}
                width={d.w}
                height={d.h}
                sizes="(min-width: 1120px) 345px, (min-width: 768px) 30vw, 46vw"
                className="aspect-[4/5] h-auto w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
              />
            </Link>
          ))}
        </div>
        <div className="mt-10">
          <Link href="/gallery" className={LINK}>See the gallery</Link>
        </div>
      </section>

      {/* Reception reveal: couples' grand entrances (Dec 2026) */}
      <section className="mx-auto max-w-[1120px] px-6 pb-12 text-center md:px-10 md:pb-16">
        <div className={SCRIPT}>the grand</div>
        <h2 className={`${H2} mt-2`}>Reception Reveal</h2>
        <div className="mt-10 columns-2 gap-3 md:columns-4 md:gap-4">
          {REVEAL.map((r) => (
            <Link
              key={r.src}
              href={r.href}
              className="group mb-3 block break-inside-avoid overflow-hidden md:mb-4"
            >
              <Image
                src={r.src}
                alt={r.alt}
                width={r.w}
                height={r.h}
                sizes="(min-width: 1120px) 255px, (min-width: 768px) 23vw, 46vw"
                className="h-auto w-full transition-transform duration-700 group-hover:scale-[1.04]"
              />
            </Link>
          ))}
        </div>
        <div className="mt-3 grid gap-3 md:mt-4 md:grid-cols-[81fr_256fr] md:items-start md:gap-4">
          <video
            src="/media/reveal-video-vertical.mp4"
            poster="/media/reveal-video-vertical-poster.jpg"
            controls
            playsInline
            preload="none"
            aria-label="Two brides in white gowns walking hand in hand into their reception beneath string lights"
            className="mx-auto block aspect-[9/16] w-full max-w-[340px] bg-black object-cover md:max-w-none"
          />
          <video
            src="/media/reveal-video-landscape.mp4"
            poster="/media/reveal-video-landscape-poster.jpg"
            controls
            playsInline
            preload="none"
            aria-label="A groom in a cream suit and a bride in a sheer cape holding hands and smiling as they are announced into their reception at Tlaquepaque"
            className="block aspect-video w-full bg-black object-cover"
          />
        </div>
      </section>

      {/* Feature: the brides walking (Dec 2026) */}
      <section className="border-y border-[#e6ddd2] bg-white px-6 py-12 md:py-16">
        <div className="mx-auto grid max-w-[900px] items-center gap-10 md:grid-cols-2 md:gap-14">
          <Image
            src="/media/brides-walking-hand-in-hand-string-lights.jpg"
            alt="Two brides in white gowns walking hand in hand beneath string lights, one holding a cocktail"
            width={1290}
            height={1720}
            sizes="(min-width: 768px) 420px, 92vw"
            className="mx-auto h-auto w-full max-w-[420px]"
          />
          <div className="text-center md:text-left">
            <div className={SCRIPT}>weddings</div>
            <h2 className={`${H2} mt-2`}>Designed to leave you in awe</h2>
            <div className="mt-8">
              <Link href="/contact" className={LINK}>Inquire now</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section className="border-y border-[#e6ddd2] bg-white px-6 pt-12 md:pt-16">
        <h2 className="m-0">
          {/* "THE AWE experience", built from the crisp logo file and live type
              (Oct 2026: replaced a soft, low-resolution baked graphic) */}
          <span className="sr-only">The AWE Experience</span>
          <span aria-hidden="true" className="mx-auto flex w-fit flex-col items-center">
            <span className="self-start font-display text-[15px] uppercase tracking-[0.3em] md:text-[17px]">The</span>
            <Image src="/media/Arabella-s-2--6f7587cd.png" alt="" width={648} height={242} className="-mt-1 h-auto w-[220px] md:w-[260px]" />
            <span className="-mt-3 self-end font-script text-[38px] leading-none md:text-[46px]">experience</span>
          </span>
        </h2>
        <Testimonials />
      </section>

      {/* Recent wedding stories from the blog (was "Real Weddings") */}
      <section className="mx-auto max-w-[1120px] px-6 py-12 text-center md:px-10 md:py-16">
        <div className={SCRIPT}>read the</div>
        <h2 className={`${H2} mt-2`}>Blog</h2>
        <div className="mt-10 grid gap-14 md:grid-cols-3 md:gap-8">
          {recent.map((p) => (
            <Link key={p.slug} href={`/blog/${p.slug}`} className="group flex flex-col no-underline text-inherit">
              <div className="w-full overflow-hidden">
                <PostCover
                  post={p}
                  sizes="(min-width: 1120px) 340px, (min-width: 768px) 30vw, 92vw"
                  className="aspect-[4/5] h-auto w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
              </div>
              <p className={`${EYEBROW} mt-6`}>{p.couple} &middot; {formatDate(p.date)}</p>
              <h3 className="m-0 mt-2 font-display text-[18px] font-normal uppercase leading-[1.4] tracking-[0.1em]">{p.title}</h3>
            </Link>
          ))}
        </div>
        <div className="mt-10">
          <Link href="/blog" className={LINK}>See all stories</Link>
        </div>
      </section>

      {/* Dana + Arabella collaboration (full details on /services) */}
      <section className="border-t border-[#e6ddd2] px-6 py-12 md:py-16">
        <div className="mx-auto grid max-w-[1000px] items-center gap-12 md:grid-cols-2 md:gap-16">
          <Image
            src="/media/dana-x-awe-photobooth-46ae5db1.png"
            alt="Dana and Arabella laughing in a vintage photo-booth strip, captioned Dana Maruna Photo x AWE"
            width={580}
            height={657}
            sizes="(min-width: 768px) 440px, 90vw"
            className="mx-auto h-auto w-full max-w-[440px]"
          />
          <div className="text-center md:text-left">
            <div className={SCRIPT}>Dana + Arabella</div>
            <h2 className={`${H2} mt-2`}>Planning &amp; photography</h2>
            <p className="m-0 mt-6 font-display text-[19px] italic leading-[1.6] text-[#5a4634] md:text-[21px]">
              Full planning and film photography, together.
            </p>
            <p className="m-0 mt-4 font-display text-[18px] uppercase tracking-[0.12em]">Starting at $10,500</p>
            <div className="mt-8">
              <Link href="/services#dana-and-arabella" className={LINK}>See the package</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Meet Arabella (copy from lib/about-content.js, full story on /arabella) */}
      <section className="border-t border-[#e6ddd2] px-6 py-12 md:py-16">
        <div className="mx-auto grid max-w-[1040px] items-center gap-10 md:grid-cols-[1.15fr_1fr] md:gap-14">
          <Image
            src="/media/ar-arabella-sweetheart-table.jpg"
            alt="Arabella smiling behind the sweetheart table she designed, with ivory draping, candles and terracotta florals"
            width={2000}
            height={1333}
            sizes="(min-width: 768px) 560px, 92vw"
            className="h-auto w-full"
          />
          <div className="text-center md:text-left">
            <div className={SCRIPT}>meet</div>
            <h2 className={`${H2} mt-2`}>Arabella</h2>
            <p className="m-0 mt-6 font-display text-[19px] italic leading-[1.6] text-[#5a4634] md:text-[21px]">{HEART_PARAS[0]}</p>
            <p className="m-0 mt-4 text-[15.5px] font-light leading-[1.95] tracking-[0.02em] text-[#4a3a2c]">{HEART_PARAS[5]}</p>
            <div className="mt-8">
              <Link href="/arabella" className={LINK}>Read her story</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Closing call to action */}
      <section className="relative isolate flex min-h-[380px] items-center justify-center overflow-hidden px-6 py-16 text-center text-white">
        <Image
          src="/media/hm-creekside-kiss-635bd27c.jpg"
          alt=""
          fill
          sizes="100vw"
          className="-z-10 object-cover"
          style={{ objectPosition: 'center 40%' }}
        />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-black/45" />
        <div>
          <div className="font-script text-[48px] leading-none md:text-[68px]">Let&rsquo;s begin</div>
          <Link
            href="/contact"
            className="mt-9 inline-block border border-white bg-white px-8 py-3 text-[12px] font-light uppercase tracking-[0.2em] text-[#443221] no-underline transition-colors hover:bg-transparent hover:text-white"
          >
            Inquire now
          </Link>
        </div>
      </section>

      {/* Featured photographers (role "Photography" in lib/vendors-content.js),
          logos linking out; the full list is on /vendors (Our Partners) */}
      <section className="px-6 py-10 text-center md:py-12">
        <p className={EYEBROW}>Featured photographers &amp; videographers</p>
        <ul className="mx-auto mb-0 mt-6 flex max-w-[960px] list-none flex-wrap items-center justify-center gap-x-12 gap-y-8 p-0">
          {VENDORS.filter((v) => v.role === 'Photography' || v.role === 'Videography').map((v) => {
            // A logo, when there is one, stands in for the name (and is the link).
            const mark = v.logo ? (
              <Image src={v.logo.src} alt={v.name} width={v.logo.w} height={v.logo.h} className="block h-auto max-h-[36px] w-auto max-w-[180px]" />
            ) : (
              <span className="font-display text-[15px] uppercase tracking-[0.16em] md:text-[17px]">{v.name}</span>
            );
            return (
              <li key={v.name}>
                {v.url ? (
                  <a href={v.url} target="_blank" rel="noreferrer" className="text-[#443221] no-underline transition-opacity hover:opacity-70">
                    {mark}
                  </a>
                ) : (
                  mark
                )}
              </li>
            );
          })}
        </ul>
        <div className="mt-8">
          <Link href="/vendors" className={LINK}>Our partners</Link>
        </div>
      </section>
    </main>
  );
}
