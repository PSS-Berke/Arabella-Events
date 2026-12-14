// Blog posts for /blog. Newest first.
//
// To add a post, copy one block and edit it:
// - `slug` becomes the web address: /blog/<slug> (lowercase, words joined by -)
// - `date` is YYYY-MM-DD
// - `cover` is a photo in /public/media; `photos` are extras shown in a grid
//   at the end of the post
// - `body` is written in simple Markdown: "## Heading", **bold**, *italic*,
//   a blank line between paragraphs, and "---" for a divider line.
// - Photos inside the story: a line like
//     ![What the photo shows](/media/file.jpg 1067x1600)
//   (the numbers are the photo's width x height). Put two such lines together,
//   with no blank line between, to show them side by side.
// - Videos inside the story: a line like
//     !video[What happens in it](/media/clip.mp4 /media/poster.jpg 1280x676)
//   (an .mp4, a still .jpg shown before it plays, and its width x height).
// - `press` (optional): [{ name, note?, href }] shown as "As featured in" under
//   the title. Keep in step with components/PressBar.js.
// - `photographer` (optional): { name, url }, shown as "Photographed by"
//   on the post and its blog card.
// - `description` (optional) is the text Google shows under the title;
//   `excerpt` is used if it's missing.

export const POSTS = [
  {
    slug: 'pressed-flower-wedding-don-hoels-cabins-sedona',
    title: 'Monique & Ian | A Summer Camp Love Story',
    couple: 'Monique & Ian',
    date: '2026-05-01',
    location: 'Don Hoel’s Cabins, Sedona, Arizona',
    excerpt:
      'Tucked away beneath the towering trees of Oak Creek Canyon, Monique and Ian wanted their wedding to feel like a nostalgic summer camp getaway with all of their favorite people: colorful, whimsical, a little unconventional, and nothing too serious.',
    description:
      'Monique and Ian’s summer camp-inspired wedding at Don Hoel’s Cabins in Sedona: handwritten details, playful spring florals, vintage-inspired crystal, handmade pressed-flower name pieces, and an abundance of candlelight.',
    cover: {
      src: '/media/mi-vows-ivy-arch.jpg',
      alt: 'Monique smiling up at Ian as they hold hands during their ceremony beside the rusted iron arch',
      width: 1333,
      height: 2000,
    },
    vendors: [
      { role: 'Planning, Design & Coordination', name: 'Arabella’s Weddings & Events' },
      { role: 'Venue', name: 'Don Hoel’s Cabins, Sedona' },
    ],
    photos: [],
    body: `*May 1, 2026 | Don Hoel’s Cabins, Sedona, Arizona*

Tucked away beneath the towering trees of Oak Creek Canyon, Monique and Ian wanted their wedding to feel like a nostalgic summer camp getaway with all of their favorite people. Colorful, whimsical, a little unconventional, and nothing too serious.

![Monique smiling up at Ian as they hold hands during their ceremony beside the rusted iron arch](/media/mi-vows-ivy-arch.jpg 1333x2000)

Their vision embraced the beauty of imperfection: handwritten details, playful spring florals, vintage-inspired crystal, soft fabrics, and an abundance of candlelight. Rather than creating an overly polished atmosphere, we leaned into the natural charm of Don Hoel’s Cabins, allowing the surrounding forest to become part of the design.

![The ceremony lawn at Don Hoel’s Cabins with round white-linen tables beneath tall trees, guests seated before an iron gazebo and chandelier](/media/mi-ceremony-lawn-round-tables-gazebo.jpg 1333x2000)

![Monique walking down the aisle in her embroidered floral gown, holding a bouquet of orange poppies, roses and blue delphinium](/media/mi-father-walks-monique-bouquet.jpg 1341x2000)
![Monique walking down a white aisle runner past smiling guests](/media/mi-aisle-walk-white-runner.jpg 1333x2000)

Even Monique’s beautifully embroidered floral wedding gown complemented the whimsical garden-inspired details throughout the celebration.

![Monique laughing, her embroidered floral gown and veil flowing](/media/mi-father-daughter-laughing.jpg 1435x2000)
![Monique laughing arm in arm in front of the iron gazebo and chandelier](/media/mi-father-daughter-gazebo.jpg 1333x2000)

One of my favorite personal touches was handcrafting their table numbers and personalized name pieces using real pressed flowers and delicate gold edging. I made these as a wedding gift to Monique and Ian, creating something sentimental that they could cherish long after their wedding day.

![Scalloped white plates on hammered gold chargers with pressed-flower name pieces for Monique and Ian](/media/mi-pressed-flower-plates-monique-ian.jpg 2000x1333)
![Two pressed-flower name pieces reading Monique and Ian beside bud vases and orange cocktails with lime](/media/mi-pressed-flower-place-cards-cocktails.jpg 1333x2000)
![Monique’s pressed-flower name piece on a scalloped plate beside a bouquet and a charcuterie board](/media/mi-monique-place-setting-bouquet.jpg 1333x2000)

![The sweetheart table beneath ivory draping hung between trees, a wooden box of wildflowers and candles along a chiffon runner](/media/mi-sweetheart-table-draped-trees.jpg 2000x1333)
![Close-up of sweetheart table florals, tulip votives, pillar candles and bud vases on a chiffon runner](/media/mi-sweetheart-florals-candles.jpg 2000x1202)

![An overhead view of a charcuterie board and plated dinner beside tumbling florals and pressed-flower name pieces](/media/mi-charcuterie-brisket-table.jpg 2000x1333)

As the sun disappeared behind the canyon, the glow of string lights and candles transformed the forest into something reminiscent of a childhood summer evening: nostalgic, carefree, and full of warmth.

![Monique and Ian wrapped in an embrace beneath glowing string lights, guests seated at tables in the background](/media/mi-first-dance-glow-string-lights.jpg 1333x2000)

Monique and Ian’s wedding was a beautiful reminder that weddings don't always have to be grand or serious to be remarkable. Sometimes, the magic is in the handwritten details, the handmade keepsakes, and the simplicity of celebrating love beneath the trees.

*Arabella's Weddings & Events | Full-Service Wedding Planning & Design in Scottsdale, Arizona*`,
  },
  {
    slug: 'club-porter-wedding-enchantment-resort-sedona',
    title: 'The Making of Club Porter',
    couple: 'Ashlynn & Bryce',
    photographer: { name: 'MW Photography' },
    date: '2026-11-07',
    location: 'Enchantment Resort, Sedona',
    excerpt:
      'Less than a week before the wedding, one tulip-shaped lamp sparked an entire after-party: Club Porter, a moss-green velvet nightclub with a custom dance floor and an illuminated bar, tucked into the red rocks of Sedona.',
    cover: {
      src: '/media/cp-first-dance-under-trees.jpg',
      alt: 'Ashlynn and Bryce sharing their first dance beneath autumn leaves and a glowing fire heater',
      width: 1333,
      height: 2000,
    },
    vendors: [
      { role: 'Planning, Design & Coordination', name: 'Arabella’s Weddings & Events' },
      { role: 'Venue', name: 'Enchantment Resort, Sedona' },
    ],
    photos: [],
    body: `Set against the breathtaking red rocks of Enchantment Resort, Ashlynn and Bryce’s wedding was a beautiful balance of timeless romance, modern luxury, and an unforgettable nightlife experience.

![Ashlynn and Bryce sharing their first dance beneath autumn leaves and a glowing fire heater](/media/cp-first-dance-under-trees.jpg 1333x2000)

## The Spark

Less than a week before the wedding, Ashlynn and Bryce decided to allocate an additional budget toward transforming the ballroom into an after-party experience.

I sent Ashlynn a handful of décor pieces that were still available, and one in particular caught her eye: a tulip-shaped suede fringe lamp. Although we never ended up renting that lamp, that single piece of décor ignited a little spark of inspiration that quickly turned into an entire firework show.

And so, Club Porter was born.

![The Club Porter bar with a gold circular shelf, pink feathers and a green velvet runner reading Cheers to The Porters](/media/cp-bar-cheers-porters.jpg 1333x2000)
![A glowing brass lamp on a black-draped cocktail table beside green velvet lounge chairs](/media/cp-lounge-lamp-velvet.jpg 1333x2000)

## Club Porter

Drawing inspiration from Park MGM and the glamour of the 1920s, I conceptualized, designed, and sourced an entirely new ballroom experience in under a week. Dramatic moss-green draping, moody lighting, black linens, a custom dance floor, and an illuminated bar transformed the space into a sophisticated, immersive nightclub tucked away in the red rocks of Sedona.

![The full Club Porter bar framed by gold wire barstools, with beaded lamps and moss-green velvet drapery](/media/cp-bar-wide-gold-shelf.jpg 2000x1333)

![Blueberry cream cupcakes on a silver tray against moss-green velvet](/media/cp-dessert-blueberry-cups.jpg 1333x2000)
![A dessert display of cupcakes and chocolate mousse cups on layered green velvet, on film](/media/cp-film-dessert-velvet.jpg 1333x2000)

![Ashlynn twirling in her gown with a cocktail in hand as Bryce watches](/media/cp-bride-dancing-gown.jpg 1333x2000)
![Ashlynn dancing with her arms raised on the custom Club Porter dance floor](/media/cp-bride-arms-up-club-porter.jpg 1333x2000)

![Ashlynn and Bryce making it rain with money guns on the dance floor](/media/cp-money-rain-dance.jpg 1333x2000)
![Ashlynn seated on a gold wire barstool in a lace fringe mini dress and white cowboy boots](/media/cp-bride-gold-chair-money.jpg 1333x2000)

What I love most about this wedding is how organically the design came together. Sometimes, all it takes is one unexpected piece of inspiration and a couple who trusts your creative vision to create something remarkable.

![Bryce leading Ashlynn into a dip on the Club Porter dance floor, her bouquet in hand](/media/cp-dip-bouquet-dance-floor.jpg 1333x2000)

## Dinner Beneath the Stars

From an elegant dinner beneath the stars on the Agave Terrace to dancing the night away at Club Porter, Ashlynn and Bryce’s wedding was truly an experience.

![Bryce giving a toast as Ashlynn laughs, beside a glowing adobe fireplace](/media/cp-toast-terracotta-fireplace.jpg 1333x2000)
![Ashlynn and Bryce raising their cocktails at the head table beside a fire heater](/media/cp-couple-toast-fire-heater.jpg 1333x2000)

![Bryce with the microphone and Ashlynn raising a shot glass behind a head table of white florals, on film](/media/cp-film-toast-head-table.jpg 2000x1347)

![Bryce and Ashlynn raising their glasses at the head table beside the adobe fireplace, in black and white](/media/cp-bw-toast-fireplace.jpg 1333x2000)

![Ashlynn reclining on a gold wire chair with money in her hands, on film](/media/cp-film-bride-gold-chair.jpg 1333x2000)

![Ashlynn and Bryce sharing their first dance beneath string lights and trees, on film](/media/cp-film-first-dance-trees.jpg 2000x1347)

![Ashlynn and Bryce embracing during their first dance, shot from behind on film](/media/cp-film-first-dance-back.jpg 1347x2000)

And to think, it all started with a lamp we never rented.`,
  },
  {
    slug: 'red-rock-wedding-amara-resort-sedona',
    title: 'A Sedona Wedding Beneath the Red Rocks',
    couple: 'Jenna & Derek',
    photographer: { name: 'Bloomfield Photos', url: 'https://www.bloomfieldphotos.com/' },
    date: '2025-10-18',
    location: 'Amara Resort & Spa, Sedona',
    excerpt:
      'Two-month coordination at Amara Resort & Spa: a circular floral arch beneath the red rocks, candlelit tables under string lights, and a couple free to simply enjoy their day.',
    cover: {
      src: '/media/jd-ceremony-hands-da5ce4bc.jpg',
      alt: 'Jenna and Derek holding hands before a circular floral arch with the Sedona red rocks behind them',
      width: 1333,
      height: 2000,
    },
    vendors: [
      { role: 'Planning & Coordination', name: 'Arabella’s Weddings & Events, Two-Month Coordination' },
      { role: 'Venue, Catering & Rentals', name: 'Amara Resort & Spa', url: 'https://www.amararesort.com/' },
      { role: 'Photography', name: 'Bloomfield Photos', url: 'https://www.bloomfieldphotos.com/' },
      { role: 'DJ', name: 'Custom Fit DJ', url: 'https://customfitdj.com/' },
    ],
    photos: [],
    body: `There is something so special about a wedding that lets Sedona do what Sedona does best.

Jenna and Derek celebrated their wedding at the beautiful Amara Resort & Spa, surrounded by towering red rocks, lush greenery, and the most incredible views. They brought us on for two-month coordination, allowing us to step in during the final stages of planning, bring all of their details together, and make sure everything they had envisioned came to life.

![The Amara lawn set for the ceremony, white chairs facing a circular wooden arch beneath the red rocks, on film](/media/jd-amara-lawn-red-rocks-film-eb85a5b5.jpg 1410x2000)

## A Quiet Moment Before the Ceremony

One of my favorite moments was their first look along the creek. Tucked away beneath the trees, away from their guests and the excitement of the day, Jenna and Derek were able to share a quiet moment together before their ceremony. Jenna's floral veil was such a beautiful detail, especially with the sunlight peeking through the trees.

![Jenna in her floral veil as her father reads a letter beneath the trees, on film](/media/jd-father-letter-film-75a4d543.jpg 1410x2000)

## Beneath the Red Rocks

Their ceremony took place on Amara's lawn, with a circular wooden arch dressed in vibrant florals. The arrangement was filled with oranges, soft pinks, yellows, and touches of greenery, bringing so much warmth and color to the natural surroundings. With Sedona's red rocks standing tall behind them, there really wasn't much else the space needed.

![The aisle leading to the circular floral arch with the red rocks above](/media/jd-aisle-arch-red-rocks-17e95c18.jpg 1333x2000)
![Jenna and Derek before the officiant beneath the arch](/media/jd-ceremony-officiant-4e575cfb.jpg 1333x2000)

![Jenna and Derek walking back up the aisle, laughing, after the ceremony](/media/jd-recessional-arch-9b6c2a95.jpg 1333x2000)

## A Candlelit Reception

For their reception, we added candlelight throughout the tables to bring another layer of warmth and romance to the design. Gold taper holders, delicate votives, and their personalized Mr. & Mrs. signage complemented the colorful florals beautifully. As the sun went down, the entire space transitioned into the coziest outdoor dinner beneath the string lights.

![The sweetheart table with gold Mr. and Mrs. signs, taper candles and a bank of colorful florals, on film](/media/jd-sweetheart-table-film-1b70343c.jpg 1410x2000)
![The reception beneath string lights at dusk, the red rocks glowing beyond a fire pit](/media/jd-reception-fire-red-rocks-3df43d9f.jpg 1333x2000)

One thing I love about Amara is how much the atmosphere changes throughout the day. You get those incredible red rock views during the ceremony, the soft golden light during cocktail hour, and then an intimate, candlelit reception once the sun sets.

![The red rocks lit gold at sunset above the string lights](/media/jd-red-rock-golden-hour-ee8075ad.jpg 1333x2000)
![Taper candles glowing on the bar at dusk](/media/jd-bar-candlelight-8759f559.jpg 1333x2000)

![Jenna and Derek at the sweetheart table beneath glowing string lights](/media/jd-couple-string-lights-2f2c2f4a.jpg 2000x1333)

And while Jenna and Derek had already put so much thought into their wedding before bringing us on, our job was to make sure they could actually enjoy it. We spent those final two months coordinating the moving pieces, finalizing the details, and ensuring the day flowed the way it was supposed to.

![Derek giving a toast at the candlelit sweetheart table](/media/jd-toast-sweetheart-table-f2f8fa98.jpg 2000x1333)

![A single-tier cake with a Just Married banner by candlelight](/media/jd-cake-just-married-6614c363.jpg 2000x1333)

![Jenna dancing with guests at the end of the night, on film](/media/jd-dance-floor-film-3723cacd.jpg 1410x2000)
![Jenna sipping a drink at the sweetheart table by candlelight](/media/jd-bride-sweetheart-table-night-04d7c970.jpg 1333x2000)

From the emotional moments before the ceremony to the last candles being lit at dinner, this was such a beautiful reminder that thoughtful coordination can make all the difference.

**With love,**
Arabella
*Arabella's Weddings & Events | Wedding Planning & Design in Sedona, Arizona*`,
  },
  {
    slug: 'intimate-wildflower-wedding-creekside-inn-sedona',
    title: 'An Intimate Wildflower Wedding Along Oak Creek',
    couple: 'Patricia & Drew',
    photographer: { name: 'HoneyRun Photography' },
    // Date to confirm with Arabella (Oct 2026).
    date: '2026-05-16',
    location: 'Creekside Inn, Sedona',
    excerpt:
      'A quiet ceremony beneath the trees along Oak Creek, hand-arranged wildflowers in petite glass vases, and a little vintage lace: proof that small celebrations can feel incredibly special.',
    cover: {
      src: '/media/pd-tall-grass-walk-2a1811f5.jpg',
      alt: 'Patricia leading Drew by the hand through tall grass beneath the trees along Oak Creek',
      width: 1333,
      height: 2000,
    },
    vendors: [
      { role: 'Venue', name: 'Creekside Inn, Sedona', url: 'https://creeksideinn.net/' },
      { role: 'Planning, Design & Wildflower Arrangements', name: 'Arabella’s Weddings & Events' },
      { role: 'DJ', name: 'Direct Sounds', url: 'https://www.directsoundsdj.com/' },
      { role: 'Bar', name: 'Last Call Mobile Bar', url: 'https://lastcallarizona.com/home' },
    ],
    photos: [],
    body: `Some weddings don't need elaborate installations, hundreds of guests, or an enormous production to feel incredibly special. Patricia and Drew's intimate wedding at Creekside Inn was such a beautiful reminder of that.

Nestled among the trees along Oak Creek, their ceremony was everything I love about smaller celebrations. Quiet, personal, surrounded by nature, and centered entirely around the two people getting married.

![Patricia smiling at Drew as they hold hands for their vows in the sunlit trees](/media/pd-vows-forest-259b7480.jpg 1333x2000)

## A Ceremony Beneath the Trees

Their ceremony took place beneath the shade of the trees, with wooden garden chairs arranged on the grass and a simple wooden arbor dressed in soft ivory fabric and delicate florals. The natural greenery surrounding the space was already so beautiful that we really didn't need to compete with it.

## Wildflowers & Lace

For their reception, I wanted to embrace the relaxed, garden-inspired atmosphere of the property. I personally created their wildflower arrangements, using a playful assortment of colorful blooms in petite glass vases. We incorporated soft pinks, yellows, purples, and whites to give the tables a freshly gathered, almost whimsical feeling.

![Long wooden garden tables with lace runners and wildflowers in petite glass vases beneath string lights](/media/pd-reception-string-lights-00ce5206.jpg 2000x1333)

![Wildflowers in petite glass vases on a lace runner, with blush napkins and pink glass votives](/media/pd-tablescape-wildflowers-8c3a182b.jpg 1333x2000)
![A single stem of white blooms and chamomile in a glass bud vase on lace](/media/pd-wildflower-vases-lace-runner-2b10aeec.jpg 1333x2000)

I also brought in a delicate lace table runner to dress up the wooden garden tables without covering up their natural character. Paired with the colorful wildflowers, soft neutral napkins, and warm wooden tones, the tablescapes felt romantic, nostalgic, and effortlessly charming.

![The sweetheart table dressed in vintage lace beneath sunlit sycamores](/media/pd-sweetheart-table-lace-4afe8295.jpg 1000x1500)
![A gathered bunch of daisies, chrysanthemums and waxflower beside a lace overlay](/media/pd-wildflower-bunch-lace-03c9a223.jpg 1333x2000)

And that was really the beauty of this wedding. Nothing felt overly styled or out of place. Everything complemented the surroundings and the intimate experience Patricia and Drew wanted to create.

One of my favorite details was how relaxed and personal the entire celebration felt. From their ceremony beneath the trees to their sweet cake-cutting moment surrounded by cupcakes, their wedding was a beautiful example of how meaningful a smaller celebration can be.

![A heart-shaped buttercream cake topped with a 'just married' script](/media/pd-heart-cake-just-married-aabe5164.jpg 2000x1333)

![Heart-topped concha cupcakes on a wooden stand](/media/pd-heart-cupcakes-85240cd9.jpg 1333x2000)
![Patricia and Drew lying together in the meadow grass, her veil spread around them](/media/pd-meadow-embrace-bac72cdb.jpg 2000x1333)

As a planner and designer, I love the opportunity to get hands-on with these intimate weddings. Sometimes that means personally arranging the flowers, sourcing a vintage-inspired linen, or finding those little details that make a space feel special without overwhelming it.

Patricia and Drew's wedding was full of those little moments, and I couldn't have loved the simplicity of it more.

![A joyful three-way hug with Patricia and Drew, in black and white](/media/pd-group-hug-bw-9753242e.jpg 2000x1333)

Proof that you don't need a grand production to create something beautiful. Sometimes all you need is a creekside setting, a handful of wildflowers, a little lace, and the people you love. 🤍

**With love,**
Arabella
*Arabella's Weddings & Events | Wedding Planning & Design in Sedona, Arizona*`,
  },
  {
    slug: 'sedona-destination-wedding-red-rocks',
    title: 'A Sedona Destination Wedding with a Little Last-Minute Magic',
    couple: 'Kassie & Nathan',
    photographer: { name: 'Dana Maruna Photo', url: 'https://danamarunaphoto.com/' },
    date: '2026-09-04',
    location: 'Sedona, Arizona',
    excerpt:
      'An out-of-state couple, Sedona’s red rocks, and a last-minute photographer save: how month-of coordination kept Kassie and Nathan’s destination wedding on course.',
    cover: {
      src: '/media/kn-red-rock-dip-kiss-fe51d92f.jpg',
      alt: 'Nathan dipping Kassie into a kiss on the red rocks of Sedona, her lace train spilling across the sandstone',
      width: 1333,
      height: 2000,
    },
    vendors: [
      { role: 'Month-of Planning & Coordination', name: 'Arabella’s Weddings & Events' },
      { role: 'Photography', name: 'Dana Maruna Photo', url: 'https://danamarunaphoto.com/' },
      { role: 'Catering', name: 'Southwestern Weddings', url: 'https://southwesternweddings.com/catering' },
      { role: 'Dinner Reception', name: 'Agave of Sedona', url: 'https://agaveofsedona.com/' },
    ],
    photos: [],
    body: `There is something so special about couples who travel from out of state to celebrate their love in Sedona. Kassie and Nathan chose our beautiful red rocks as the backdrop for their wedding, and their day was filled with breathtaking scenery, intimate moments, and a few unexpected challenges behind the scenes!

Kassie and Nathan brought us on for Month-of Coordination after planning much of their wedding from out of state. With destination weddings, having reliable vendors and clear communication is especially important, since couples are trusting a team of professionals to bring everything together from hundreds of miles away.

![Kassie resting her head on Nathan's shoulder before a red rock butte](/media/kn-red-rock-portrait-a1bd985a.jpg 1333x2000)

## A Last-Minute Change

As we stepped into the final stages of planning, we encountered some difficulties communicating with their originally booked photographer. After multiple attempts to confirm the necessary details and ensure everything was in place, I made the decision to bring in one of my trusted photography partners, Dana Maruna, to make sure their wedding memories would be captured beautifully.

This is one of those behind-the-scenes moments that couples don't always see, but it's exactly why having an experienced planner matters. Sometimes our job isn't just coordinating the details that have already been planned. It's recognizing potential issues before they become wedding-day emergencies and finding solutions.

And thankfully, Dana was able to step in!

## Red Rock Portraits

Kassie and Nathan's portraits against Sedona's gorgeous red rock formations were absolutely breathtaking. Between the soft blue skies, warm desert tones, and the way these two looked at each other, the photographs captured everything that makes a Sedona destination wedding so special.

![Nathan dipping Kassie into a kiss on the sweeping red rocks](/media/kn-red-rock-dip-kiss-fe51d92f.jpg 1333x2000)
![Kassie and Nathan laughing together above the Sedona valley](/media/kn-laughing-red-rocks-2a9294d5.jpg 1333x2000)

Following their celebration, the couple enjoyed dinner at Agave of Sedona, bringing their wedding day to a close surrounded by the beauty of Sedona.

This wedding was a reminder that even when plans change, the right team can make all the difference. I'm so grateful we were able to step in, navigate those last-minute details, and help Kassie and Nathan enjoy the celebration they traveled all this way for. 🤍

**With love,**
Arabella
*Arabella's Weddings & Events | Wedding Planning & Design in Sedona, Arizona*`,
  },
  {
    slug: 'moody-candlelit-wedding-tlaquepaque-sedona',
    title: 'A Moody, Candlelit Wedding at Tlaquepaque',
    couple: 'Abby & Connor',
    photographer: { name: 'Dana Maruna Photo', url: 'https://danamarunaphoto.com/' },
    date: '2026-10-03',
    location: 'Tlaquepaque, Sedona',
    excerpt:
      'Month-of coordination with a fresh perspective: a candlelit chapel ceremony, dinner moved into the Calle, a checkered dance floor, and the sweetest cat cake toppers.',
    cover: {
      src: '/media/ac-calle-dip-kiss-585d1be2.jpg',
      alt: 'Connor dipping Abby into a kiss on the checkered dance floor beneath string lights in the Tlaquepaque Calle',
      width: 1067,
      height: 1600,
    },
    vendors: [
      { role: 'Venue', name: 'Tlaquepaque Weddings', url: 'https://tlaq.com/weddings/' },
      { role: 'Photography', name: 'Dana Maruna Photo', url: 'https://danamarunaphoto.com/' },
      { role: 'Month-of Coordination & Design', name: 'Arabella’s Weddings & Events' },
      { role: 'Lead Day-of Coordinator', name: 'Lauren, AWE' },
      { role: 'Rentals & Event Production', name: 'Verve Events & Tents', url: 'https://www.verveeventsandtents.com/' },
      { role: 'Custom Cake Figurines', name: 'Etsy' },
    ],
    photos: [],
    body: `Abby and Connor brought us on for our Month-of Coordination package, and in just under a month, we made some pretty significant changes to their wedding plans!

![Abby and Connor holding hands before the blue-tiled niche at Tlaquepaque, her cathedral veil pooling at her feet](/media/ac-tile-wall-portrait-2e86aa1f.jpg 1067x1600)
![Connor kissing Abby's hand beneath the blue-tiled arch](/media/ac-tile-wall-hand-kiss-091cbd7d.jpg 1067x1600)

## A New Home for Dinner

One of the biggest changes we made was relocating their dinner and dancing into Tlaquepaque's beautiful Calle. Guest comfort was a huge priority, and we wanted to create a space that felt welcoming, intimate, and cohesive while taking full advantage of the venue's gorgeous Spanish-inspired architecture.

![The Calle from above: long candlelit tables with greenery and wood chargers on either side of a checkered dance floor beneath string lights](/media/ac-calle-reception-overhead-65e72f42.jpg 1067x1600)

From there, we got to work adding some of our own design touches! We sourced a rustic wood and white checkered dance floor, and while Abby already had beautiful greenery planned, we recommended bringing in more candles to fill the reception tables with warmth and romance. Together with rich brown table runners, custom dinner menus, and thoughtful little details, everything came together beautifully.

![Connor dipping Abby into a kiss on the checkered dance floor, candlelit tables in the foreground](/media/ac-calle-dip-kiss-585d1be2.jpg 1067x1600)

## A Candlelit Chapel

Their ceremony inside Tlaquepaque's chapel was a true highlight. Rather than relying on the overhead lighting, Abby and Connor opted to turn the lights off and allow the natural light to filter through the chapel, complemented by the soft glow of candles. The result was this incredibly moody, intimate atmosphere that felt so romantic without needing an abundance of decor. Sometimes the architecture and lighting really do all the work!

![The first kiss at the altar of the Tlaquepaque chapel, guests standing between candlelit pews](/media/ac-chapel-first-kiss-332fd636.jpg 1600x1067)

![Abby and Connor at the chapel altar beneath the painted arch, white florals on either side](/media/ac-chapel-altar-portrait-33feee62.jpg 1067x1600)
![Wrapped together beneath the veil before the chapel altar, in black and white](/media/ac-veil-embrace-bw-2eb5576f.jpg 1067x1600)

![A long embrace before the altar, in black and white](/media/ac-altar-hug-bw-4448d8f7.jpg 1067x1600)
![Abby and Connor walking out of the chapel with arms raised, in black and white](/media/ac-chapel-exit-bw-28c4c83b.jpg 1067x1600)

## A Few Personal Touches

And of course, we had to incorporate a few personal touches!

One of our absolute favorite details was Abby and Connor's adorable custom cat figurines from Etsy, which they incorporated into their wedding cake. We love when couples find creative ways to include their pets in their celebration, especially when they can't physically be there. It was such a sweet and playful little detail that made their wedding feel even more like them.

![A white buttercream cake topped with two cat figurines and white roses](/media/ac-cat-cake-1a1b5f82.jpg 1067x1600)
![Abby seated in a sea of satin and tulle in a Tlaquepaque courtyard](/media/ac-bride-seated-courtyard-01643ea5.jpg 1067x1600)

![Abby and Connor running hand in hand across a terrace, in black and white](/media/ac-running-bw-1cedef27.jpg 1067x1600)

Between the candlelit chapel, greenery-filled reception, checkered dance floor, and dinner beneath the charm of the Calle, their wedding was a beautiful reminder of how much thoughtful planning and a few intentional design changes can transform an entire celebration.

And to think, we pulled all of these details together in less than a month!

We're always so grateful when couples trust us to make recommendations, adjust their original plans, and bring a fresh perspective to their wedding day. Abby and Connor's celebration was such a beautiful example of what can happen when thoughtful logistics and intentional design come together. 🤍

**With love,**
Arabella
*Arabella's Weddings & Events | Wedding Planning & Design in Sedona, Arizona*`,
  },
  {
    slug: 'intimate-estate-wedding-hozho-alameda-ranch-scottsdale',
    title: 'An Intimate Estate Wedding: A Romantic Weekend at Hozho Alameda Ranch',
    couple: 'Sophia & Zachary',
    photographer: { name: 'Bella Wang Photo', url: 'https://bellawangphoto.com/' },
    date: '2026-10-03',
    location: 'Scottsdale, Arizona',
    excerpt:
      'A whole wedding weekend at a ranch that had never hosted a wedding: a sequin-and-gold welcome reception, an intimate ceremony by the stables, and a candlelit dinner with 50 hand-arranged calla lilies.',
    cover: {
      src: '/media/sz-sunset-flare-portrait-4e58e2f3.jpg',
      alt: 'Sophia and Zachary in golden sunset light at Hozho Alameda Ranch, her lace gown and veil glowing',
      width: 1334,
      height: 2000,
    },
    photos: [],
    body: `When Sophia first reached out to me, she had a very specific idea of what she wanted her wedding weekend to look like.

She didn't want a traditional wedding venue where everyone showed up for a few hours and went their separate ways. She wanted to spend an entire weekend surrounded by her closest family and friends, with everyone staying together in one beautiful place.

And she had found the perfect property.

**Hozho Alameda Ranch.**

The only catch? The property had never hosted a wedding before.

Naturally, I was intrigued.

Sophia had rented out the property and its guest accommodations so her loved ones could stay together throughout the celebration. Rather than planning just a wedding day, we were creating an entire weekend experience.

From the welcome reception to the ceremony and intimate dinner, everything would take place on the property.

And we were going to figure out how to make it happen.

![Sophia with her bridesmaids in soft yellow, champagne and sage on a white canopy bed](/media/sz-bridesmaids-canopy-bed-feaf1971.jpg 1333x2000)
![Sophia looking down from a white balustrade staircase beneath dark wood beams](/media/sz-bride-staircase-8a288ab1.jpg 1326x2000)

## A Wedding Venue That Wasn't Actually a Wedding Venue

One thing I've learned throughout my career is that some of the most beautiful weddings happen in places that weren't necessarily designed to host them.

But they also require a LOT more planning.

Hozho Alameda Ranch is a beautiful property with stunning architecture, stables, open lawn spaces, and so much natural character. Sophia immediately saw the potential, and I did too.

We had to get creative with how we would use the different areas of the property, where guests would gather, how the ceremony would flow, and how we could transform the spaces throughout the weekend.

Sophia envisioned a romantic, intimate celebration with an almost European estate feeling.

Her color palette was soft and timeless: whites, ivories, delicate lace embellishments, and touches of gold.

Nothing overly trendy. Just something elegant, personal, and romantic.

![A bridesmaid lifting Sophia's veil beside a towering saguaro, her bouquet of orchids, calla lilies and amaranthus in hand](/media/sz-veil-bridesmaid-saguaro-17493bc3.jpg 1326x2000)

## A Welcome Reception Worth Celebrating

Before the wedding day even began, we hosted a welcome reception for Sophia, Zachary, and their guests.

And I absolutely loved the direction we went with this one.

We incorporated sequins, ivory tones, and gold accents to create something celebratory while still feeling cohesive with the wedding design.

The idea was to give their guests an opportunity to relax, spend time together, and enjoy the property before the big day.

We also brought in **Pink Coyote** for a beautiful charcuterie spread, which was such a fun addition to the evening.

It felt less like a formal wedding event and more like an intimate gathering of everyone they loved.

Which was exactly what Sophia wanted.

## An Intimate Ceremony at the Ranch

For the ceremony, we chose a location right outside the property's beautiful gate, along the roundabout between the stables and the lawn.

I loved this particular spot because it allowed us to embrace the architecture and character of the ranch rather than trying to cover it up with an elaborate ceremony installation.

![Sophia and her father laughing beside the wrought-iron gate before the ceremony](/media/sz-father-gate-18ccf330.jpg 1333x2000)
![Sophia's father giving her away as Zachary waits by urns of white florals](/media/sz-father-giving-away-e907baa8.jpg 1333x2000)

We sourced beautiful bistro chairs from **Premium Party Rentals** to complement the estate-inspired design.

And we brought in **Scott Stevenson of Officiant of the Desert** to lead the ceremony.

With approximately 50 of their closest loved ones gathered together, the ceremony felt incredibly intimate.

![Sophia and Zachary's first kiss before the open iron gates and terracotta roofline](/media/sz-ceremony-first-kiss-de534d5d.jpg 1500x2000)
![A kiss beneath the mesquite branches as guests look on, her orchid and anthurium bouquet raised](/media/sz-ceremony-kiss-bouquet-ea498f85.jpg 1326x2000)

Sometimes you don't need an enormous floral arch or a complicated installation to create something beautiful.

Sometimes the setting itself is enough.

## Fifty Calla Lilies and a Whole Lot of Candlelight

One of my favorite design elements from Sophia's wedding was the dinner reception.

We had approximately **one hour to completely transform the dinner space** before guests arrived.

And I had a very specific vision for the tables.

I wanted them to feel romantic, refined, and almost like a candlelit dinner in an old European estate.

![Long ivory dinner tables lined with wrought-iron chairs, calla lilies and taper candles at dusk](/media/sz-dinner-tables-dusk-5a02f731.jpg 2000x1333)

We incorporated taper candles in vintage glass holders, soft ivory details, and handmade floral centerpieces that I personally created.

For the arrangements, I used **50 stems of calla lilies**, varying their heights to create movement and dimension throughout the tables.

Calla lilies are one of my favorite flowers to work with because of how naturally sculptural they are. Rather than creating traditional round centerpieces, I wanted each arrangement to have its own shape and personality.

We also incorporated amaranthus to bring a softer, cascading element into the design.

The contrast between the structured calla lilies, delicate amaranthus, and flickering candlelight was so beautiful.

And yes, I personally made every centerpiece.

That's one thing about me. When I have a very specific design in my head, sometimes I just want to get my hands on it and create it myself.

![Champagne flutes on an ivory satin table gathered into soft knots](/media/sz-champagne-table-7cc25e5f.jpg 1333x2000)
![Sophia seated before dramatic ivory draping and urns of white florals](/media/sz-bride-ivory-draping-d87ccc9f.jpg 1333x2000)

## A Bride After My Own Heart

Something that made Sophia's wedding particularly personal was how involved she was in the creative details.

Sophia handmade all of her own menus and signage, incorporating the lace-inspired, ivory aesthetic she had envisioned from the beginning.

And I loved that.

As someone who personally creates so much of the stationery and custom detailing for my own weddings, I have such an appreciation for brides who genuinely enjoy that part of the process.

Not every couple wants to handmake things for their wedding, and that's completely fine. But when someone does, I love finding ways to incorporate their work into the overall design.

It made the celebration feel even more personal.

The handmade details, delicate textures, and soft color palette all worked together beautifully.

## A Wedding Weekend, Not Just a Wedding Day

What made Sophia and Zachary's wedding so different was that the entire experience was centered around spending time together.

They weren't interested in having hundreds of guests or creating an enormous production.

They wanted their closest loved ones in one place, sharing meals, celebrating, and making memories throughout the weekend.

And I think there's something really special about that.

![Sophia and Zachary in warm film light before the courtyard fountain and saguaros](/media/sz-fountain-portrait-film-79db550e.jpg 2000x1975)

From the sequin-filled welcome reception to the intimate ceremony by the stables and the candlelit dinner we transformed in just an hour, every part of the celebration had its own personality while still feeling connected.

It was also such a unique planning experience for me, taking a property that had never hosted a wedding and figuring out how to bring an entire celebration to life there.

These are the kinds of projects that challenge me creatively and logistically, and I genuinely love that aspect of wedding planning.

![Sophia leaning into Zachary, champagne in hand, during the toasts](/media/sz-toasts-night-37adcfef.jpg 1333x2000)
![An embrace on the lawn in a haze of golden-hour light](/media/sz-golden-hour-embrace-af6ed940.jpg 1326x2000)

## Designed to Leave You in AWE

Sophia and Zachary's wedding was a beautiful example of how a wedding doesn't have to follow a traditional format to feel special.

Sometimes the most meaningful celebrations are the ones where everyone gets to slow down, stay together, and enjoy the experience beyond just a few hours.

I'm so grateful Sophia trusted me to help bring her vision to life at a property where we were essentially creating the wedding experience from scratch.

From sourcing the perfect chairs to arranging 50 calla lilies by hand, there were so many little pieces that went into making this weekend happen.

And seeing all of those details come together is exactly why I love what I do.

**With love,**
Arabella

---

### The Creative Team

**Full-Service Planning, Design & Floral Centerpieces:** Arabella's Weddings & Events
**Venue:** Hozho Alameda Ranch | Scottsdale, Arizona
**Photography:** Bella Wang Photo
**Officiant:** Scott Stevenson | Officiant of the Desert
**Rentals:** Premium Party Rentals
**Welcome Reception Charcuterie:** Pink Coyote
**Custom Menus & Signage:** Handmade by Sophia

*Arabella's Weddings & Events | Full-Service Wedding Planning & Design in Scottsdale, Arizona*`,
  },
  {
    slug: 'whimsical-wild-west-wedding-don-hoels-cabins-sedona',
    title: 'Whimsical Wild West: An Enchanted Forest Wedding at Hoel Reserve',
    couple: 'Jennifer & Hunter',
    photographer: { name: 'Chataccad Photography', url: 'https://chataccadphotography.com/' },
    vendors: [
      { role: 'Photography', name: 'Chataccad Photography', url: 'https://chataccadphotography.com/' },
      { role: 'Catering', name: "Big Nate's Family BBQ", url: 'https://bnfbbq.com/' },
      { role: 'Bar', name: 'Snake Oil Station', url: 'https://www.snakeoilstation.com/' },
      { role: 'DJ', name: 'Giovanny, Direct Sounds', url: 'https://www.directsoundsdj.com/giovanny' },
    ],
    date: '2026-09-26',
    location: 'Hoel Reserve (formerly Don Hoel’s Cabins), Sedona',
    excerpt:
      "Rustic meets romantic in the forest at Hoel Reserve: crystals, vintage candelabras, wildflowers, soft draping, a petal-strewn sweetheart table, and hand-pressed chamomile on the candlesticks.",
    cover: {
      src: '/media/jh-twirl-cabins-165892d8.jpg',
      alt: 'The groom twirling the bride beneath tall pines beside the cabins at Hoel Reserve',
      width: 1000,
      height: 1500,
    },
    photos: [],
    body: `There's something about weddings at Hoel Reserve that makes me want to get a little more creative.

Maybe it's the towering trees, the cabins tucked into the forest, or the fact that the venue already has so much character on its own. Whatever it is, I absolutely love designing weddings here, especially when my couples are open to something a little unconventional.

For Jennifer's wedding, we took inspiration from the Wild West, but with a whimsical, almost fairytale-like twist.

Think rustic meets romantic. Crystals, vintage candelabras, wildflowers, soft draping, and little details that looked like they belonged in an enchanted forest.

I wanted the design to feel like wildflowers gathered from a western meadow: free, romantic, and true to Jennifer's heart.

![The groom kissing the bride's hand among the trees, her tulle cape trailing across the grass](/media/jh-hand-kiss-forest-d3528897.jpg 1333x2000)
![Bridesmaids in soft blue lace holding wildflower bouquets in the sunlit forest](/media/jh-bridesmaids-wildflowers-2aee6442.jpg 1333x2000)

## A Little Wild West, A Little Fairytale

One of my favorite things about designing at Hoel Reserve is finding ways to complement the natural surroundings without trying to compete with them.

For Jennifer's wedding, we leaned into the rustic charm of the property while incorporating more delicate, romantic details.

Crystal accents brought a little sparkle into the forest, while vintage-inspired candelabras added height, warmth, and an unexpected elegance to the setting.

I love mixing elements that wouldn't traditionally be paired together. There's something so beautiful about taking an object that feels formal, like a candelabra, and placing it in the middle of the woods.

It makes the entire design feel a little more magical.

![A vintage horse-trailer bar with a leather signature drinks sign, crystals and pampas grass](/media/jh-bar-trailer-signature-drinks-8f5a6ff5.jpg 1333x2000)

## The Sweetheart Table Surprise

If there's one thing I love doing, it's surprising my couples with details they weren't expecting.

For Jennifer, I wanted her sweetheart table to feel like something straight out of a storybook.

We created a softly draped sweetheart table and then surprised the couple by scattering loose flowers and petals all across the fabric. Rather than arranging everything perfectly, I wanted the flowers to look as though they had naturally fallen there.

It was whimsical, romantic, and just the right amount of wild.

But my favorite little detail?

**Hand-pressed chamomile on their candlesticks.**

I incorporated real pressed chamomile into the candle details as a subtle nod to the surrounding forest and the carefree, whimsical feeling we were trying to create.

They're the kind of tiny detail you might not even notice at first glance, but once you do, you realize how much thought went into the design.

And those are always my favorite details.

## Finding Beauty in the Unexpected

I think one of the reasons I loved this wedding so much was that it didn't follow a traditional design formula.

We weren't trying to create a perfectly polished ballroom wedding in the middle of the forest.

We wanted something that felt organic, romantic, a little eclectic, and completely true to Jennifer's vision.

The combination of crystals, candelabras, wildflowers, and delicate handmade touches created something that felt both playful and elegant.

![Cutting the cake beneath a crystal chandelier in the forest, surrounded by stacked donuts and selenite](/media/jh-cake-cutting-donuts-2a4acf06.jpg 1333x2000)

And that's something I really believe in as a designer. Luxury doesn't always have to mean extravagant floral installations or perfectly symmetrical tablescapes.

Sometimes luxury is simply having someone care enough to hand-press chamomile flowers because they know it will make your wedding feel that much more special.

## Designed to Leave You in AWE

Jennifer's wedding was such a fun opportunity to embrace a completely different design style.

From the whimsical sweetheart table to the unexpected combination of rustic and romantic details, everything came together in a way that felt so natural to Hoel Reserve.

I love when my couples give me the creative freedom to add those extra little touches, especially the ones they don't know are coming.

Because at the end of the day, my favorite part of wedding design isn't just creating something beautiful.

It's creating something that feels like **you**, with a few little surprises from me along the way.

**With love,**
Arabella
*Arabella's Weddings & Events | Wedding Planning & Design in Sedona, Arizona*`,
  },
  {
    slug: 'spanish-inspired-wedding-tlaquepaque-sedona',
    title: 'A Spanish-Inspired Wedding at Tlaquepaque',
    couple: 'Andrew & Rafael',
    photographer: { name: 'Maya Papaya Pictures', url: 'https://mayapapayapictures.com/' },
    date: '2026-09-25',
    location: 'Sedona, Arizona',
    excerpt:
      'Eucalyptus and a touch of orange became a warm, Spanish-inspired celebration of terracotta, autumn florals, papel picado and candlelight in the Tlaquepaque courtyard.',
    cover: {
      src: '/media/ar-photo-booth-grooms-entrance.jpg',
      alt: 'Andrew and Rafael sharing a smile inside the vintage photo booth, the red curtain beside them',
      width: 1333,
      height: 2000,
    },
    photos: [],
    body: `When Andrew and Rafael booked us in November 2025, they were planning their destination wedding all the way from Washington. They had fallen in love with Tlaquepaque in Sedona and came to us with an initial vision of eucalyptus greenery and touches of orange.

Little did they know just how far we were going to take that inspiration!

We took their original ideas and transformed them into a warm, Spanish-inspired celebration filled with terracotta, rich autumn florals, beautiful textures, and so many thoughtful details.

One of my favorite things about working with Andrew and Rafael was how much they trusted us. Every recommendation we made, they welcomed with open arms. They really allowed us to take the lead creatively, and I think the final result speaks for itself.

## Bringing the Vision to Life

I knew from the beginning that I wanted to incorporate terracotta into this design. Not just the color, but actual pottery that would complement Tlaquepaque's beautiful Spanish architecture.

That's when we found **Casa Barro**, a terracotta vendor based in Phoenix. We reached out about renting their pottery for the wedding, and this actually became their very first event rental collaboration!

We sourced a variety of terracotta vessels in different shapes and sizes to create something that felt organic and a little unexpected. I didn't want traditional floral centerpieces on every table. I wanted the pottery itself to be part of the design.

We partnered with **Lily Luxe Floral** to bring our floral vision to life, incorporating burnt-orange amaranthus, chrysanthemums, mums, and marigolds throughout the reception.

Some arrangements were tucked into the vessels, while others spilled out of them. The cascading amaranthus was one of my absolute favorite details. It added so much movement and texture without needing an overwhelming amount of flowers.

The combination of the pottery, rich orange florals, and natural wooden tables was exactly what I had envisioned.

![Patterned dinnerware, taper candles and a terracotta vessel of red and orange chrysanthemums on a wooden table](/media/ar-terracotta-place-settings-hi.jpg 1333x2000)
![A low arrangement of burnt-red chrysanthemums on a taupe runner between glassware](/media/ar-chrysanthemum-centerpiece-hi.jpg 1333x2000)

![Orange and red mums spilling from a terracotta vessel beside a hand-lettered terracotta place card](/media/ar-mums-terracotta-place-card.jpg 1333x2000)
![A place setting with a patterned plate, bronze flatware and a chalkboard-style menu beside a vessel of mums](/media/ar-place-setting-menu.jpg 1333x2000)

## All in the Details

If you know me, you know I LOVE the little details.

We decided to incorporate traditional Mexican papel picado throughout the courtyard to really lean into the Spanish-inspired atmosphere. With Tlaquepaque's architecture and the existing string lights overhead, it completely transformed the space.

![Long wooden banquet tables with terracotta vessels beneath rows of white papel picado and string lights](/media/ar-long-tables-papel-picado-hi.jpg 1333x2000)
![Banquet tables with taupe runners and terracotta pottery beneath papel picado in the Tlaquepaque courtyard](/media/ar-banquet-tables-courtyard-hi.jpg 1333x2000)

We kept the wooden banquet tables exposed and layered them with soft taupe runners that draped over the edges. We brought in patterned dinnerware that complemented the papel picado, terracotta candleholders, taper candles, and plenty of votives.

I wanted the tables to feel warm and inviting, but still have enough interesting details that you noticed something new every time you looked at them.

We also incorporated a beautiful warm-toned checkerboard dance floor right in the center of the courtyard, with the long banquet tables lining either side.

![A warm-toned checkerboard dance floor in the center of the courtyard with banquet tables on either side](/media/ar-checkerboard-dance-floor-hi.jpg 2000x1333)

Everything tied together without feeling overly matched.

## A Little Surprise for the Grooms

One of my favorite areas to design was Andrew and Rafael's sweetheart table.

We surprised them with beautiful wooden sweetheart chairs and really went all out with the draping. I wanted fabric spilling over the table and gathering naturally, rather than your typical fitted linen.

We carried the florals down to the ground, added clusters of pillar candles, and framed the space with oversized terracotta vessels and burnt-orange amaranthus.

The ivory draping behind them softened the entire space, and the lantern hanging overhead was the perfect finishing touch.

![The grooms' sweetheart table with wooden chairs, satin draping, pillar candles and florals beneath papel picado and a lantern](/media/ar-sweetheart-table-hi.jpg 2000x1333)

It was romantic, a little dramatic, and so beautiful once all the candles were lit.

And of course, we couldn't forget the cake!

**Sedona Bakery** created an especially tall burnt-orange wedding cake that fit right into our color palette. I love when even the cake becomes part of the overall design rather than feeling like a completely separate element.

![The tall burnt-orange cake with cream sugar florals, on a gold stand beneath papel picado](/media/ar-cake-grooms-papel-picado.jpg 2000x1333)

![A dessert table of tiered cupcake stands and florals on satin draping](/media/ar-dessert-table-69a5d756.jpg 709x468)

## An Entrance We Won't Forget

One of my favorite moments of the entire evening was Andrew and Rafael's grand entrance!

They rented a vintage photo booth from **Film & Frame**, and rather than making a traditional entrance, they decided to surprise their guests by starting their grand entrance from *inside the photo booth!*

It was such a fun, unexpected way to kick off the reception and brought so much personality to the evening.

I always love when couples find ways to make their wedding feel like THEM, and this was definitely one of those moments we'll remember!

![Andrew and Rafael sharing a smile inside the vintage photo booth, the red curtain beside them](/media/ar-photo-booth-grooms-entrance.jpg 1333x2000)
![Andrew and Rafael hand in hand with their officiant beneath the ivy-covered arch](/media/ar-grooms-ceremony-arch.jpg 1333x2000)

![Two mariachi musicians playing from the stone stairway above the courtyard](/media/ar-mariachi-stairs.jpg 2000x1333)

## Ending the Night on a Delicious Note

As much as I love designing beautiful weddings, I care just as much about the guest experience.

We worked with **Sedona Catering Company** to incorporate custom nacho boxes as a late-night snack for guests.

After an evening of celebrating, dancing, and enjoying the courtyard, it was such a fun way to end the night.

It's those little touches that make a wedding feel personal and memorable.

![A candlelit banquet table with terracotta vessels against a Tlaquepaque wall at night](/media/ar-table-zona-wall-hi.jpg 1333x2000)
![A candlelit table under a Tlaquepaque archway with bougainvillea and terracotta vessels](/media/ar-table-bougainvillea-wall.jpg 1333x2000)

![A carved wooden bar with lion legs, a gold arched shelf and a bouquet of red and peach mums](/media/ar-carved-wood-bar.jpg 1333x2000)
![The signature cocktail sign in a gold frame, with red and peach mums beside it](/media/ar-bar-menu-sign-mums.jpg 1333x2000)

![Guest seating charts printed on satin and draped over terracotta urns](/media/ar-seating-chart-satin-pots.jpg 1333x2000)
![One of the grooms laughing in an olive suit with a marigold boutonniere and a bolo tie](/media/ar-groom-laughing-marigold.jpg 1333x2000)

## A Wedding We'll Always Remember

What made this wedding so special to me was the trust Andrew and Rafael had in our team.

Planning a wedding from another state isn't easy, especially when you're relying on someone else to bring your ideas to life.

They came to us with a general direction, and from there, they really let us run with it. From finding new vendors and sourcing specialty rentals to selecting the florals, linens, tabletop details, and finishing touches, they trusted our recommendations every step of the way.

And that's where I feel like we do our best work.

I love being able to take a couple's initial inspiration and show them possibilities they might not have even considered.

What started as eucalyptus and touches of orange became a completely custom Spanish-inspired celebration, and I couldn't be happier with how everything came together.

Andrew and Rafael, thank you for trusting us with such a special day. It was truly an honor to bring this one to life. 🤍

![Arabella with Andrew and Rafael beneath the ivy at Tlaquepaque](/media/ar-arabella-with-andrew-rafael.jpg 2000x1333)

**With love,**
Arabella
*Arabella's Weddings & Events*

---

### The Creative Team

**Planning & Design:** Arabella's Weddings & Events
**Venue:** Tlaquepaque Arts & Shopping Village
**Photography:** Maya Papaya Pictures
**Floral Design:** Lily Luxe Floral
**Terracotta Rentals:** Casa Barro
**Catering & Late-Night Bites:** Sedona Catering Company
**Wedding Cake:** Sedona Bakery
**Vintage Photo Booth:** Film & Frame`,
  },
  {
    slug: 'old-world-italian-inspired-wedding-tlaquepaque-sedona',
    title: 'An Old World Romance: A Dramatic Italian-Inspired Wedding at Tlaquepaque',
    couple: 'Sarah & Grant',
    photographer: { name: 'Maya Papaya Pictures', url: 'https://mayapapayapictures.com/' },
    date: '2026-09-19',
    location: 'Sedona, Arizona',
    excerpt:
      'A gothic vision turned old-world Italian romance: dramatic ivory draping, crystal chandeliers dripping with red amaranthus, gold candelabras, and burgundy velvet, all set up in Tlaquepaque in about an hour and a half.',
    cover: {
      src: '/media/sg-couple-arched-door-30302b19.jpg',
      alt: 'Sarah and Grant before a carved arched doorway at Tlaquepaque, her cathedral train spread across the stone',
      width: 1333,
      height: 2000,
    },
    photos: [],
    body: `When Sarah and Grant first came to me, they had a vision that was a little different from the weddings we typically see in Sedona. They wanted something dark, romantic, gothic, and dramatic. Deep reds, candlelight, rich textures, and most importantly, DRAPING.

And if you know me, you know I love an opportunity to do something that hasn't been done before.

What started as a gothic-inspired wedding eventually evolved into something much more romantic. After spending time in Italy just a month before their wedding, Sarah and Grant fell in love with the old-world architecture, European charm, and effortless romance of it all. We started shifting their original vision toward an Italian-inspired celebration, while keeping the darker, moodier elements they had loved from the beginning.

The result was a beautiful marriage of gothic romance and old-world Italian elegance.

## Draping Tlaquepaque Like Never Before

One of the biggest design elements Sarah and Grant requested was draping. And I don't mean a little fabric behind a sweetheart table.

I mean we DRAPED Tlaquepaque.

For those unfamiliar with the venue, Tlaquepaque is a public shopping village, which means we have an incredibly limited window to transform the space before guests arrive. For this particular wedding, we had approximately **an hour and a half** to bring the entire reception design to life.

We incorporated dramatic ivory draping throughout the reception, creating a softer, more intimate atmosphere against Tlaquepaque's beautiful Spanish architecture. The fabric was intentionally gathered and styled to feel romantic and almost theatrical, rather than like traditional wedding pipe and drape.

![Long banquet tables with burgundy runners and gold candelabras before ivory draping and a crystal chandelier](/media/sg-draping-chandelier-tables-5a49363d.jpg 2000x1333)

I wanted the space to feel like you had stepped into a candlelit courtyard somewhere in Italy.

We paired the draping with crystal chandeliers, long banquet tables, gold candelabras, and hundreds of little details that made the entire space feel cohesive.

![Rows of long banquet tables beneath string lights in the Tlaquepaque courtyard at dusk](/media/sg-long-tables-string-lights-ccfeb649.jpg 2000x1333)

## The Details Were Personal. Literally.

Something I take a lot of pride in with AWE is how much of our design work is actually created in-house.

For Sarah and Grant, I personally handmade their signage and customized their linens to complement the overall design. We incorporated rich burgundy velvet, ivory fabric, gothic-inspired typography, and personalized details that tied everything together.

![Vow books beside dried burgundy florals and red amaranthus](/media/sg-vow-books-amaranthus-f939876a.jpg 2000x1333)

The long banquet tables were one of my favorite parts of the entire reception. Rather than traditional round tables, we created an intimate, European-style dining experience with rows of candlelight, red roses, textured linens, and dramatic gold candelabras.

![A gold candelabra with tapers in glass hurricanes above ivory linens, red roses and burgundy velvet napkins](/media/sg-gold-candelabra-table-34b54dc6.jpg 1333x2000)
![Red roses and cascading amaranthus above a burgundy velvet sign with gothic lettering](/media/sg-red-rose-florals-signage-5993d349.jpg 1333x2000)

I love designing weddings where every detail feels like it belongs to the same story, right down to the menus sitting at each place setting.

![An ivory place setting with a burgundy velvet napkin, menu and red rose](/media/sg-burgundy-place-setting-87d1dbea.jpg 2000x1333)

## A Little Surprise From AWE

One thing about me is that I will absolutely find a way to surprise my couples with something they didn't know they needed.

For Sarah and Grant, it was **draped red amaranthus**.

I incorporated cascading amaranthus into the floral arrangements and crystal chandeliers to bring another layer of drama into the space. The deep red strands against the sparkling crystal and warm candlelight were exactly what the design needed.

![A crystal chandelier dripping with red amaranthus beneath string lights](/media/sg-chandelier-amaranthus-night-226721a4.jpg 1333x2000)
![Candlelit banquet tables at night with red amaranthus hanging overhead](/media/sg-tables-night-amaranthus-4e7b4ba8.jpg 1333x2000)

It was romantic, a little unconventional, and perfectly suited to their personalities.

Sometimes it's those unexpected details that end up being my favorite part of a wedding.

## A Night to Remember

By the time the sun went down, the entire courtyard had transformed.

The chandeliers were glowing, the candles were lit, and the deep burgundy accents looked incredible against the warm stone walls of Tlaquepaque. The black-and-white dance floor brought a modern contrast to all of the old-world details, and watching Sarah and Grant share their first dance surrounded by their favorite people made every bit of that ambitious setup worth it.

![Sarah and Grant's first dance on the black-and-white dance floor under string lights](/media/sg-first-dance-3f7ab7fe.jpg 2000x1333)

This wedding was such a good reminder of why I love the design side of what I do.

I don't want every wedding to look the same. I want to take what my couples love, even when their ideas change along the way, and create something that feels completely personal to them.

![Sarah and Grant greeting their guests in the courtyard](/media/sg-bride-greeting-guests-70238091.jpg 2000x1333)

Sarah and Grant trusted me to take their original gothic vision and turn it into something romantic, dramatic, and unlike anything we'd created at Tlaquepaque before.

And I couldn't have loved the outcome more.

**With love,**
Arabella
*Arabella's Weddings & Events | Wedding Planning & Design in Sedona, Arizona*

---

### The Creative Team

**Planning, Design & Custom Details:** Arabella's Weddings & Events
**Photography:** Maya Papaya Pictures
**DJ & Entertainment:** DTB Pro
**Rentals:** Verve Events
**Catering:** Sedona Catering Co.
**Venue:** Tlaquepaque Arts & Shopping Village | Sedona, Arizona`,
  },
  {
    slug: 'enchanted-forest-wedding-don-hoels-cabins-sedona',
    title: 'An Enchanted Forest: A Whimsical Wedding at Hoel Reserve',
    couple: 'Hannah & Michael',
    photographer: { name: 'Danielle Holman' },
    date: '2026-09-05',
    location: 'Hoel Reserve (formerly Don Hoel’s Cabins), Sedona',
    excerpt:
      "Step inside Hannah and Michael's eclectic forest wedding at Hoel Reserve in Sedona, Arizona. From towering candelabras and cascading amaranthus to vintage silver, delicate lace, and unexpected surprises—including a wandering hot dog man and beer bong—this whimsical celebration brought an enchanted woodland vision to life.",
    description:
      "Explore Hannah and Michael's whimsical forest wedding at Hoel Reserve in Sedona, featuring cascading amaranthus, vintage candelabras, and eclectic design.",
    cover: {
      src: '/media/hm-creekside-portrait-efa1940c.jpg',
      alt: 'Bride in a long veil and caped lace gown with the groom beside Oak Creek in the forest',
      width: 1500,
      height: 1000,
    },
    photos: [],
    body: `*An eclectic celebration of love, layered textures, unexpected details, and a little bit of magic tucked away in the Sedona forest.*

There are weddings that follow a particular aesthetic, and then there are weddings where you get to throw the rulebook out the window and create something entirely your own.

Hannah and Michael's wedding at Hoel Reserve was absolutely the latter.

Nestled beneath the towering trees of Oak Creek Canyon, Hoel Reserve already has a kind of magic to it. The forest, the cabins, the sound of the creek, and the feeling of being completely tucked away from the rest of the world made it the perfect setting for a wedding that was anything but traditional.

![The bride's caped lace gown hanging from the porch of a forest cabin at Hoel Reserve](/media/hm-gown-cabin-porch-21ef8821.jpg 1500x1000)

Hannah and Michael wanted something eclectic, whimsical, romantic, and a little unexpected. Nothing overly polished or perfectly matched. They wanted their celebration to feel collected, full of personality, and almost as though it had grown organically from the forest itself.

And for someone who absolutely loves mixing textures, playing with unconventional design elements, and creating things you don't see at every wedding, this was a dream.

## Vows on a Patchwork of Rugs

Their ceremony took place beneath ivy-covered trees on a patchwork of vintage rugs layered over the grass, with a little stone fountain behind and ground arrangements of roses, zinnias, and carnations in pink, apricot, and golden yellow.

![Layered vintage rugs and flower arrangements set before a small stone fountain, the ceremony space framed by wooden chairs](/media/hm-rugs-fountain-aisle.jpg 1333x2000)
![The ceremony space seen through ivy-covered trees, vintage rugs and pink and apricot floral arrangements before a stone fountain](/media/hm-rugs-fountain-ivy-frame.jpg 1333x2000)

![Hannah in her caped lace gown walking down the grass aisle toward Michael and the officiant as guests look on](/media/hm-aisle-walk-rugs-guests.jpg 2000x1333)

![Hannah and Michael holding hands as they face each other on layered vintage rugs, her long veil and caped lace gown trailing across the grass](/media/hm-vows-rugs-ivy-wide.jpg 2000x1333)

![Hannah and Michael exchanging rings before their officiant on layered vintage rugs beneath an ivy-covered tree, ground arrangements of roses and zinnias on either side](/media/hm-vows-rings-ivy-trees.jpg 1332x2000)

![A ground floral arrangement of pink roses, yellow zinnias, peach carnations and sedum beside a vintage rug](/media/hm-ground-florals-roses-zinnias.jpg 2000x1333)

## A Forest Floor Filled With Romance

Our design was built around the idea of bringing an enchanted, almost storybook-like atmosphere into the woods.

We incorporated towering 22-inch candelabras, vintage-inspired silver pieces, delicate lace overlays, and an abundance of candlelight to create a setting that felt romantic, moody, and beautifully eclectic.

One of my favorite design elements was the use of draping amaranthus. Its cascading shape brought movement and an almost overgrown quality to the arrangements, softening the more structured elements of the tablescape.

We paired these with thoughtfully curated florals, vintage crystal, and layers of fabric that added depth without feeling too formal.

We decided to incorporate draped, styled Vanilla Lamour linens with lace overlays, and hung three vintage candelabra-style chandeliers above the tables to match the atmospheric candelabras below.

The vanilla linens provided a soft foundation, while lace, silver, and candlelight introduced the character and texture that made the design so unique.

I wanted the tables to feel like something you might stumble upon deep in an enchanted forest. A little mysterious, a little whimsical, and completely romantic.

![A brass crystal-draped chandelier hanging from a black wrapped arch among string lights and tall trees](/media/hm-brass-chandelier-string-lights-arch.jpg 2000x1333)

![The sweetheart table with lace and satin linens, gold goblets, tall candles, ground arrangements of roses and zinnias on vintage rugs, and Just Married lace bibs hanging from the tree](/media/hm-sweetheart-table-floral-lace-chandelier.jpg 1333x2000)
![A white buttercream cake topped with celosia, mums and hydrangea on a gold cake stand](/media/hm-cake-celosia-hydrangea-gold-stand.jpg 1333x2000)

## The Art of Mixing the Unexpected

One of the things I loved most about this wedding was that nothing needed to match perfectly.

We brought together thrifted silver platters, vintage-inspired candelabras, crystal details, Moroccan rugs, and layered textiles to create a design that felt collected rather than purchased as a set.

![Velvet heels, pearls, vows and a bouquet of dahlias, roses and hanging amaranthus on layered vintage rugs](/media/hm-bouquet-shoes-rugs-cb7dcf9b.jpg 1500x1000)

It's easy to make a wedding look cohesive when everything matches. The real creative challenge is taking pieces that wouldn't traditionally belong together and finding a way to make them feel intentional.

For Hannah and Michael, we embraced that challenge wholeheartedly.

Their celebration wasn't about following a trend. It was about creating an atmosphere that reflected their personalities: playful, romantic, and unapologetically themselves.

## A Celebration Full of Personality (and a Few Surprises)

As much as I love creating beautiful spaces, I love finding ways to make a wedding genuinely fun.

Hannah and Michael's celebration was filled with personality, and I wanted to make sure their wedding wasn't just something beautiful to look at, but an experience their guests would remember.

So naturally, we had a few surprises up our sleeves.

We surprised the couple with their very own wandering hot dog man, bringing a little unexpected humor and late-night fun into the forest. And because this wedding was anything but ordinary, we also surprised them with a beer bong.

Yes, a beer bong. At a wedding filled with vintage candelabras, delicate lace, and cascading florals.

And somehow, it was perfect.

That's what I loved so much about this celebration. We could create an incredibly romantic, whimsical setting without losing the playful personalities of the people we were celebrating.

From their checkered dance floor to their *Lord of the Rings*-inspired ceremony music and joyful recessional to "I'm a Believer," there was never a dull moment.

Michael even handcrafted their menus and signage, adding another personal touch to a wedding already filled with so much character.

![A buffet table draped in cream linen with salads, a chafing dish and cornbread set before a dark wall](/media/hm-buffet-table-draped-linen.jpg 2000x1333)

![A framed handmade menu draped with amaranthus beside a salad topped with edible flowers on a draped buffet table](/media/hm-buffet-edible-flower-salad-menu.jpg 2000x1333)

![Hannah and Michael’s first dance on the checkerboard floor, guests smiling and filming from their chairs beneath string lights](/media/hm-first-dance-guests-watching.jpg 1333x2000)
![The bride twirling in her caped lace gown on the checkerboard dance floor, guests watching beneath the trees](/media/hm-first-dance-twirl-cape-gown.jpg 1333x2000)

![A guest giving a toast with a microphone while the couple laugh at their sweetheart table beneath a blue spruce, chandelier and string lights, a checkerboard dance floor in the foreground](/media/hm-toast-sweetheart-table-night.jpg 2000x1333)

![A guest giving a toast with a microphone while the couple look on from their satin-draped sweetheart table, Just Married lace bibs hanging in the blue spruce above](/media/hm-night-toast-sweetheart-table.jpg 2000x1333)

![The groom giving a toast at the sweetheart table while the bride laughs beside him, floral arrangements at the base of the table and a chandelier overhead](/media/hm-groom-toast-bride-laughing.jpg 1333x2000)

![The couple feeding each other cake by candlelight at a satin-draped dessert table, with brass candelabras, a floral-topped cake, cookies and roses](/media/hm-cake-feeding-candelabras.jpg 2000x1333)

![The bride laughing and twirling in her lace gown on the checkerboard dance floor as guests dance and cheer](/media/hm-bride-dancing-twirl-checkerboard.jpg 2000x1333)

**I don't believe elegance and fun have to be mutually exclusive.** You can have the most beautiful tablescape in the world and still surprise your guests with something completely ridiculous.

In fact, those unexpected moments are often the ones everyone remembers.

![A guest in a hot dog costume holding a jeweled funnel as the bride drinks from it on the checkerboard dance floor, the groom and cheering guests behind them](/media/hm-hot-dog-guy-funnel-bride.jpg 2000x1333)

![Guests cheering with arms raised as the bride takes her turn at the funnel beneath a chandelier and string lights](/media/hm-funnel-crowd-cheering.jpg 2000x1333)

![The bride and groom with their arms raised, cheering on the dance floor beneath the chandelier](/media/hm-bride-groom-cheering-dance-floor.jpg 2000x1333)

And for Hannah and Michael, a little whimsy, a little romance, and a whole lot of personality made for the perfect celebration.

![Hannah and Michael holding hands at their first look beside the creek](/media/hm-first-look-creek-366e0748.jpg 1500x1000)

## Designing Beyond the Traditional

I think one of the biggest misconceptions about luxury wedding design is that everything needs to be pristine, symmetrical, and perfectly coordinated.

Hannah and Michael's wedding was a reminder that luxury can also be playful.

It can be a vintage silver platter discovered while thrifting. It can be vintage candelabra chandeliers glowing above the tables. It can be lace layered over draped vanilla linens, candlelight dancing beneath the trees, or a dance floor that feels wonderfully out of place in the middle of a forest.

**To me, thoughtful design isn't about making everything match. It's about making everything belong.**

And that was exactly what we set out to accomplish.

## A Little Magic in the Woods

Looking back on September 5, what I remember most is how much personality we were able to bring into a single celebration.

Every texture, every floral arrangement, every vintage detail, and every unexpected moment contributed to an atmosphere that felt whimsical, intimate, and completely unforgettable.

Hannah and Michael gave us the creative freedom to build something wonderfully unconventional, and watching it all come together beneath the trees at Hoel Reserve was incredibly rewarding.

![Hannah and Michael sharing a kiss on the rocks along Oak Creek](/media/hm-creekside-kiss-635bd27c.jpg 1500x1000)

Their wedding was proof that some of the most beautiful celebrations are the ones that don't try to fit into a particular category.

Sometimes, a little bit of magic happens when you let a wedding be exactly what it's meant to be.

**An enchanted forest, a love story, and a celebration unlike any other.**

*With love,*
**Arabella**
*Arabella's Weddings & Events*`,
  },
  {
    slug: 'seven-week-timeless-wedding-tlaquepaque-sedona',
    title: 'Seven Weeks, One Vision: A Timeless Sedona Wedding',
    couple: 'Hannah & Hunter',
    photographer: { name: 'Dana Maruna Photo', url: 'https://danamarunaphoto.com/' },
    press: [{ name: 'Together Journal', href: 'https://togetherjournal.com/lindsey-hunter-by-dana-maruna/' }],
    date: '2026-07-10',
    location: 'Sedona, Arizona',
    excerpt:
      "With just seven weeks to plan, Hannah and Hunter entrusted Arabella's Weddings & Events to transform a simple terracotta and sage green palette into a timeless Sedona celebration. From custom stationery and a personalized wedding monogram to thoughtful tablescapes and elegant details, every element was designed to reflect the couple's understated sophistication.",
    description:
      "Discover Hannah and Hunter's timeless Tlaquepaque wedding in Sedona, planned in seven weeks with custom monograms, elegant tablescapes, and bespoke details.",
    cover: {
      src: '/media/hh-first-dance-photo-booth-cb5b6c6e.jpg',
      alt: 'Hunter lifting Hannah in a joyful first dance in front of a vintage photo booth',
      width: 1067,
      height: 1600,
    },
    photos: [],
    body: `*An intimate reflection of timeless elegance, thoughtful design, and the beauty of creating something entirely personal.*

When Hannah and Hunter entrusted us with their wedding, we had just seven weeks to bring their celebration to life.

While the timeline was certainly ambitious, what excited me most was the opportunity to create something that felt entirely true to them.

Hannah and Hunter are the kind of couple whose elegance comes naturally. Sophisticated, modest, and deeply rooted in their faith, they envisioned a wedding that was classic, romantic, and understated, with just enough color to bring warmth and personality into the space.

Their initial inspiration was simple: terracotta, sage green, eucalyptus, and soft cheesecloth textures. But as we began exploring their vision, one thing became clear. They loved color, yet wanted the overall design to feel predominantly white.

**Our challenge was to take a familiar color palette and reimagine it through a more refined, timeless lens.**

And I absolutely loved every minute of it.

![Reception tables set beneath the towering sycamores of the Tlaquepaque courtyard](/media/hh-sycamore-courtyard-overview-25a451fc.jpg 1067x1600)
![White-linen tables with string lights beside the balconies of Tlaquepaque](/media/hh-tables-balconies-string-lights-f4068ce2.jpg 1067x1600)

## An Exercise in Elegance

One of my favorite parts of wedding design is finding ways to make the simplest details feel extraordinary.

For Hannah and Hunter, that meant creating a tablescape where white was the focal point and color was introduced with intention.

We moved away from the expected rustic interpretation of terracotta and sage, choosing instead to build a softer, more sophisticated foundation. Crisp white linens, thoughtfully selected textures, and carefully considered accents allowed the design to feel romantic without becoming overly embellished.

Rather than allowing the color palette to dictate the entire design, we used it to complement the couple's natural elegance.

The result was a celebration that felt warm, inviting, and beautifully understated.

![Long white table with taper candles in tall glass hurricanes and gradient menus at every place](/media/hh-long-table-tapers-menus-111372ff.jpg 1067x1600)
![Tables beneath arched windows with the white wedding cake in the background](/media/hh-tables-cake-arched-windows-30751e31.jpg 1067x1600)

## The Beauty Is in the Details

I've always believed that the smallest details have the ability to completely transform a space.

For their reception, I personally handcrafted custom menus featuring a gradient of deep reds, burnt oranges, and golden yellows. Against the white tablescape, these little touches of color became one of my favorite design elements.

We carried that same thoughtful approach into their welcome signage. I custom-designed a sign displayed in a vintage wooden frame, placed on a gold easel to introduce a touch of old-world charm.

But one of my absolute favorite details was something I created specifically for Hannah and Hunter: **their very own wedding monogram.**

I wanted to create something that represented their elegance and could be carried throughout the celebration. A small, recognizable detail that would tie everything together without taking away from the simplicity of the design.

And once I created it, I wanted it everywhere.

![Custom gradient menu with the couple's H&H monogram on a white place setting with gold flatware](/media/hh-monogram-menu-place-setting-dabe7000.jpg 1067x1600)
![Gold-framed signature drinks sign with the H&H monogram beneath hanging amaranthus](/media/hh-signature-drinks-sign-ef28c4a1.jpg 1067x1600)

We incorporated their monogram throughout the wedding details, giving the entire celebration a cohesive, personalized identity. It was one of those little design decisions that made everything feel that much more intentional.

In fact, on the morning of their wedding, I had one more idea.

I reached out to Britney at **Sedona Bakery** and asked if there was any chance they could stamp the couple's custom monogram onto their wedding cake.

And of course, they made it happen.

It was such a small, last-minute addition, but those are genuinely some of my favorite moments in this industry. When you have creative partners who care just as much about the finer details as you do, even an idea on the morning of a wedding can become part of the finished design.

To me, that's what makes a celebration feel truly custom. Not simply choosing beautiful things, but creating details that belong to that couple and no one else.

**Luxury, to me, isn't about how much you add to a space. It's knowing exactly what belongs there.**

## Seven Weeks Behind the Scenes

While we were thoughtfully curating the design, an entire wedding was being planned behind the scenes.

Within seven weeks, we sourced and coordinated vendors, selected rentals, developed the wedding timeline, worked through venue logistics, created custom stationery, and brought together the countless details that make a celebration feel effortless.

It required quick decisions, trusted vendor relationships, and a tremendous amount of collaboration.

But most importantly, it required trust.

Hannah and Hunter allowed me the creative freedom to take their original ideas and develop them into something beyond what they initially imagined.

That trust is something I never take lightly.

![Guests gathered along the candlelit banquet table at dusk](/media/hh-dusk-long-table-guests-6a2464bf.jpg 1067x1600)

## A Celebration That Felt Like Them

When July 10 finally arrived, the seven-week planning window was no longer the story.

What mattered was seeing Hannah and Hunter surrounded by the people they loved, celebrating their marriage in a setting that reflected their personalities, values, and the life they were beginning together.

![Hunter lifting Hannah in a joyful first dance in front of a vintage photo booth](/media/hh-first-dance-photo-booth-cb5b6c6e.jpg 1067x1600)

Their wedding was a beautiful reminder that sophistication doesn't require extravagance, and thoughtful design doesn't have to compete for attention.

Sometimes, the most memorable celebrations are the ones where every element feels like it belongs.

Hannah and Hunter, thank you for trusting me with your vision, allowing me to be creative, and reminding me why I love what I do.

**Seven weeks of planning. A lifetime of memories.**

*With love,*
**Arabella**
*Arabella's Weddings & Events*

---

### The Creative Team

**Planning & Design:** Arabella's Weddings & Events
**Venue:** Tlaquepaque Arts & Shopping Village
**Photography:** Dana Maruna Photo
**Catering:** Sedona Catering Co.
**Rentals:** Verve Rentals
**Signage & Printed Pieces:** Arabella's Weddings & Events
**DTB Pro – Flavafrae**`,
  },
  {
    slug: 'garden-estate-wedding-lauberge-de-sedona',
    title: "A Garden Estate Along Oak Creek: A Romantic Wedding at L'Auberge de Sedona",
    couple: 'Brynn & Megan',
    date: '2026-06-27',
    location: "L'Auberge de Sedona",
    photographer: { name: 'Andrea Neff Photography', url: 'https://www.andrea-neff.com/' },
    excerpt:
      "A full-circle return to L'Auberge de Sedona: calla lilies, chiffon runners, and chandeliers above dinner along Oak Creek, a transformed ballroom, and a live tattoo artist, all planned in seven months.",
    cover: {
      src: '/media/brides-walking-hand-in-hand-string-lights.jpg',
      alt: 'Brynn and Megan in white gowns walking hand in hand beneath string lights, one holding a cocktail',
      width: 1290,
      height: 1720,
    },
    photos: [],
    body: `L'Auberge de Sedona will always have a special place in my heart.

Before starting Arabella's Weddings & Events, I actually worked at L'Auberge as a Senior Sales Manager, so I know the property incredibly well. When Brynn and Megan reached out about planning their wedding there, it felt like such a full-circle moment.

We got on the phone, talked through their vision, and they immediately hired me for full planning and design.

And I was SO excited.

We had just seven months to plan their entire wedding from start to finish, and these two had no shortage of ideas.

Megan is a creative through and through. A thrifter, a crafter, and someone who genuinely appreciates all the little details that make a wedding personal. And Brynn brought so much heart and excitement to every conversation, always making sure the day felt true to both of them.

Together, they already had such a specific vision in mind, and my job was to take all of those ideas, bring them together, and figure out how to make everything actually happen.

Which, if you know me, is my favorite kind of challenge.

![Getting ready by the window in a long-sleeved crepe gown, fastening an earring](/media/bm-getting-ready-earrings-f3bb6756.jpg 1333x2000)

## Garden Estate Meets Sedona Red Rocks

Brynn and Megan wanted their wedding to feel like a romantic garden estate, but we also wanted to embrace the natural beauty of Sedona.

Think lush greenery, elegant calla lilies, soft ivory fabrics, and a beautiful contrast between refined garden-inspired details and the surrounding red rocks.

![A tender moment during the vows on the deck before the red rocks](/media/bm-vows-red-rocks-4e66c530.jpg 1333x2000)
![Reading vows from a small green book as the wedding party looks on](/media/bm-reading-vows-87c9b37f.jpg 1333x2000)
![Brynn and Megan raising their calla lily bouquets in celebration before the Sedona red rocks](/media/bm-recessional-red-rocks-e77c86c6.jpg 1333x2000)
![Laughing together during the ceremony with their officiant](/media/bm-ceremony-laughing-a33f21b8.jpg 1333x2000)

I worked very closely with **Izra's Florals** to develop their tablescape designs. We focused on incorporating calla lilies, layered greenery, and arrangements that felt organic while still having that elevated, estate-inspired look.

I love calla lilies because they're naturally sculptural. They can make such a statement without needing an overwhelming amount of flowers, and they were absolutely perfect for the direction we were going.

We paired the florals with soft chiffon table runners that draped effortlessly across the tables, adding movement and texture without taking away from the arrangements themselves.

The entire design was romantic, garden-inspired, and very intentionally curated.

![Calla lilies in tall glass vases and a calla laid across each plate on a long wooden table with chiffon runners](/media/bm-calla-tablescape-397b443c.jpg 1282x868)

## Dinner Along Oak Creek

One of the most beautiful parts of L'Auberge is the Cottage Side Lawn, tucked right alongside Oak Creek.

For Brynn and Megan, we wanted dinner to feel like an intimate garden party, surrounded by the trees and the sound of the creek.

We incorporated chandeliers to bring a little unexpected elegance into the outdoor setting. There's something I absolutely love about seeing a beautiful chandelier suspended in nature.

It creates such an interesting contrast.

![The sweetheart table along Oak Creek beneath a crystal chandelier, with a "How sweet it is to be loved by you" runner](/media/bm-sweetheart-table-a455bafb.jpg 1282x771)

!video[Brynn and Megan's grand entrance, walking hand in hand between the calla-lily tables under string lights](/media/bm-entrance-d6bf0f5c.mp4 /media/bm-entrance-poster-0ba54fe5.jpg 1280x676)

Between the flowing chiffon runners, lush greenery, calla lilies, and chandeliers, the reception felt like a garden estate that just happened to be nestled into the red rocks of Sedona.

And that was exactly what we were hoping to accomplish.

## From a Hotel Ballroom to a Whole New Space

One of the bigger design challenges was transforming the hotel's ballroom for the celebration.

Ballrooms can be tricky because they're designed to accommodate so many different types of events. I never want my couples to feel like their wedding is just another event happening in a hotel meeting space.

So we got creative.

We incorporated plush lounge furnishings, intentional uplighting, and custom signage throughout the space to make it feel more like a continuation of their wedding design rather than a completely separate room.

The lighting helped change the atmosphere, while the lounge pieces made everything feel more inviting and comfortable.

And of course, I had to incorporate personalized signage.

From the outdoor dinner to the indoor celebration, I wanted everything to feel cohesive, even though we were working with two very different environments.

## A Tattoo Artist at the Wedding

And because this wedding was so completely *them*, we brought in a live tattoo artist.

Guests could leave with a little permanent memory of the night, and Brynn and Megan made sure to take a turn at the station themselves. It was playful, unexpected, and exactly the kind of personal touch I love seeing at a wedding.

![Brynn and Megan sharing a kiss while sitting together at the tattoo station](/media/bm-tattoo-station-kiss-62961469.jpg 1333x2000)

## Seven Months, So Many Ideas, and One Beautiful Wedding

Planning an entire wedding in seven months is no small task, especially when you're working with a couple who has such a detailed creative vision.

But that's also what made this wedding so much fun.

Brynn and Megan brought so many wonderful ideas to the table, and I loved being able to collaborate with a couple who appreciated the design process as much as I do.

There were a lot of moving pieces, a lot of decisions, and a whole lot of creativity involved in bringing everything together.

My role wasn't to change what they wanted. It was to take their vision, refine the details, source the right partners, and make sure everything felt cohesive from beginning to end.

I think that's one of the most important parts of full-service wedding planning. It's not always about starting with a blank canvas. Sometimes it's about helping someone who already knows exactly what they love turn all those ideas into something tangible.

## A Full-Circle Moment

Being back at L'Auberge, this time as the owner and lead designer of my own wedding planning company, made this celebration particularly special to me.

I went from working at the property and helping couples book their weddings to returning with my own clients, my own creative direction, and a team of vendors bringing our designs to life.

And getting to do that for two people as creative and trusting as Brynn and Megan made it even better.

![Celebrating at the end of the ceremony, hands raised before the red rocks](/media/bm-ceremony-celebration-285d02dc.jpg 2000x1333)

Their wedding was romantic, personal, a little playful, and full of thoughtful details.

Exactly what a wedding should be.

**With love,**
Arabella

---

### The Creative Team

**Planning, Design & Custom Details:** Arabella's Weddings & Events
**Photography:** Andrea Neff Photography
**DJ & Entertainment:** DTB Pro
**Floral Design:** Izra's Florals
**Rentals:** M&D Event Rentals
**Venue:** L'Auberge de Sedona | Sedona, Arizona

*Arabella's Weddings & Events | Full-Service Wedding Planning & Design in Sedona, Arizona*`,
  },
  {
    slug: 'vintage-vow-renewal-las-vegas',
    title: 'Vintage Romance in Las Vegas: A Dreamy Vow Renewal',
    couple: 'Isa & Dylan',
    date: '2023-03-06',
    location: 'Las Vegas, Nevada',
    excerpt:
      'Where it all began: a vintage-inspired vow renewal with colored glassware, green satin, garden florals, a dramatic floral veil, and disco balls suspended above the reception.',
    cover: {
      src: '/media/id-kiss-window-pearls-f0f550fc.jpg',
      alt: "Isa and Dylan's kiss in the window light, her layered pearls catching the sun",
      width: 1290,
      height: 1535,
    },
    photos: [],
    body: `This one takes me back to the very beginning of my career, long before Arabella's Weddings & Events became what it is today.

On March 6, 2023, Isa and Dylan celebrated their love with a beautiful vintage-inspired vow renewal at one of my favorite outdoor wedding venues in Las Vegas.

And looking back at these photos, I can see so many little elements of the design style I've grown to love.

The vintage details, the romantic florals, the layered textures, and most importantly, a celebration that felt completely personal to the couple.

## A Little Vintage, A Little Whimsy

Isa and Dylan's celebration had such a beautiful, nostalgic feeling to it.

Rather than a traditional all-white wedding, the design incorporated soft greens, warm yellows, blush pinks, and delicate floral details that felt almost like something out of an old photograph.

The tablescapes were filled with personality.

We incorporated wooden farmhouse tables, vintage-inspired glassware in different colors, soft green satin napkins, and delicate floral arrangements that brought just the right amount of color into the space.

![Disco balls and baby's breath clouds suspended above long tables set with colored vintage glassware and green satin napkins](/media/id-disco-balls-tablescape-cd9e2941.jpg 1290x1680)

One of my favorite details was the collection of disco balls suspended above the reception.

I loved the contrast between the romantic garden-inspired tables and the playful disco balls overhead. It gave the entire space a little unexpected personality without taking away from the elegance of the design.

And honestly, that's still one of my favorite things to do when designing weddings today.

Mix something classic with something completely unexpected.

## A Bride With Timeless Style

Can we talk about Isa's bridal look for a second?

The lace, the pearls, the dramatic floral veil.

Everything about it felt so romantic and vintage-inspired.

![Isa looking back over her shoulder, her floral-edged cathedral veil spread across the floor beside a gilded mirror](/media/id-floral-veil-mirror-1fbd17d3.jpg 1290x1569)
![Isa and Dylan's kiss in the window light, her layered pearls catching the sun](/media/id-kiss-window-pearls-f0f550fc.jpg 1290x1535)

Her gown featured beautiful dimensional floral detailing, paired with a long veil that had delicate floral embellishments trailing along the edges.

And the layered pearl necklaces were the perfect finishing touch.

I love when a bride's personal style becomes part of the overall wedding aesthetic, and Isa's look complemented the celebration so beautifully.

There was something so effortless about the combination of her romantic bridal style and the more playful details throughout the reception.

## An Outdoor Reception With Personality

Las Vegas has some incredibly beautiful outdoor wedding spaces, and I think people sometimes forget that there's so much more to getting married here than the Strip.

For Isa and Dylan, the outdoor setting gave us the opportunity to create something that felt intimate, romantic, and a little unexpected.

We incorporated natural wood tones, colorful glassware, garden-inspired florals, and soft linens to bring warmth into the reception.

![Isa and Dylan raising a toast at their sweetheart table beside an amber goblet and garden florals](/media/id-toast-sweetheart-table-eedbb31c.jpg 1290x1594)

The disco balls overhead brought a completely different energy to the space, making it feel celebratory and fun.

And that's something I always appreciate about a good wedding design.

It doesn't have to fit perfectly into one category.

You can have a romantic garden aesthetic with vintage details and still have disco balls hanging above your dance floor.

In fact, I think those combinations are what make a wedding memorable.

## Where It All Began

Looking back at Isa and Dylan's vow renewal is particularly special to me because it represents such an early chapter of my career.

At the time, I was still learning so much about the wedding industry, developing my eye for design, and discovering which parts of the planning process I loved most.

I didn't have my own wedding planning company yet.

I didn't know exactly where my career would take me.

But I knew I loved creating beautiful experiences for people.

And I knew I was drawn to celebrations that felt a little different.

![Isa laughing in a gilded mirror as Dylan wraps his arms around her](/media/id-mirror-laughing-122f813c.jpg 1290x1662)

Years later, as the owner of Arabella's Weddings & Events, I can look back at weddings like this and recognize the beginning of so many things that have become part of my design philosophy.

The vintage influences. The unexpected details. The willingness to mix textures, colors, and styles.

And most importantly, the idea that a wedding should feel like the people we're celebrating.`,
  },
  {
    slug: 'vintage-romance-wedding-tlaquepaque-sedona',
    title: 'Vintage Romance in the Red Rocks: A Wedding at Tlaquepaque',
    couple: 'Jordan & Austin',
    photographer: { name: 'Dana Maruna Photo', url: 'https://danamarunaphoto.com/' },
    press: [{ name: 'Arizona Wed', note: '#2 Best Fall Wedding', href: 'https://www.instagram.com/p/DXho2XyD0_W/' }],
    date: '2025-10-04', // from the engraved cake server
    location: 'Sedona, Arizona',
    excerpt:
      'A little vintage, a little unconventional: deep red sequined linens, anthuriums and cascading amaranthus, a piped vintage cake, and a checkered dance floor beneath the Sedona red rocks.',
    cover: {
      src: '/media/ja-kiss-at-gate-359bdc33.jpg',
      alt: 'Jordan in a lace mantilla and gold satin gown kissing Austin in an ivory suit at the Tlaquepaque gate',
      width: 1333,
      height: 2000,
    },
    photos: [],
    body: `Some weddings have a certain personality that you just can't replicate.

Jordan and Austin's was one of those weddings.

A little vintage, a little unconventional, and full of rich colors, interesting textures, and personal details. Their wedding was the perfect opportunity to play with a moodier, more eclectic design style against the beautiful Spanish architecture of Tlaquepaque.

And I absolutely loved how it came together.

![Jordan's lace mantilla and gold satin gown in the chapel, holding a bouquet of lavender anthuriums and green amaranthus](/media/ja-chapel-lace-veil-8935c327.jpg 1333x2000)
![Walking to the chapel past a terracotta planter, the lace veil trailing behind](/media/ja-walking-to-chapel-28a40128.jpg 1333x2000)

## A Little Vintage, A Little Drama

For Jordan and Austin, we embraced a rich red color palette with a mix of romantic and unexpected details.

Rather than keeping everything soft and neutral, we leaned into bold floral arrangements, textured fabrics, and a slightly nostalgic aesthetic that felt almost cinematic.

We incorporated deep red sequined linens, candlelight, and floral arrangements filled with roses, anthuriums, and cascading amaranthus.

![Red anthurium, cymbidium orchids, roses and cascading amaranthus against a red sequined linen](/media/ja-anthurium-closeup-d0b7d0fa.jpg 1333x2000)
![A tall arrangement of anthurium, protea, red roses and hanging amaranthus on a wooden riser](/media/ja-anthurium-amaranthus-arrangement-d3248fa1.jpg 1333x2000)

The flowers were one of my favorite parts of the design.

I loved the contrast between the structured, glossy anthuriums and the softer, cascading amaranthus. They brought so much personality to the arrangements without feeling overly traditional.

![A floor arrangement of red florals and amaranthus beside the sweetheart table's red sequined linen and pillar candles](/media/ja-red-florals-sequin-linen-8077fb6e.jpg 1333x2000)

Paired with the warm architecture of Tlaquepaque, the entire design felt like something out of a vintage editorial.

## The Details That Made It Theirs

One thing I always try to accomplish with my weddings is making sure the design actually reflects the couple.

Not just what's trending on Pinterest.

Jordan and Austin's wedding had so many fun little details that gave it personality.

Their vintage-inspired wedding cake, complete with delicate piping and their initials, fit perfectly into the overall aesthetic. We paired it with the rich red sequined linens, dramatic florals, and little personal touches that made the reception feel collected rather than overly styled.

![A three-tier vintage piped cake with "J + A" in red beside engraved cake servers and a framed family photo](/media/ja-vintage-cake-initials-c75c40bf.jpg 1333x2000)
![Jordan and Austin cutting their cake on a wine barrel](/media/ja-cake-cutting-barrel-98414aba.jpg 1333x2000)

I especially loved how the deep reds played against the couple's ivory wedding attire.

![Jordan and Austin at their red sequined sweetheart table with red pillar candles and rose petals](/media/ja-sweetheart-table-red-sequins-5a876061.jpg 1333x2000)

Everything photographed so beautifully.

![Jordan kissing Austin's cheek at the sweetheart table during the toasts](/media/ja-sweetheart-toast-4a21f7bb.jpg 2000x1333)

And honestly, sometimes it's those unexpected combinations that make a wedding memorable.

## An Intimate Celebration Under the Sedona Sky

As the sun went down, the entire atmosphere shifted.

The surrounding red rocks became silhouettes against the evening sky, the string lights started glowing, and the black-and-white checkered dance floor became a focal point of the celebration.

![String lights over a black-and-white checkered dance floor beneath the red rocks at night](/media/ja-checkered-floor-red-rocks-28a42c4f.jpg 1333x2000)
![String lights and candles glowing over the dance floor at dusk](/media/ja-string-lights-dusk-438dd25b.jpg 1333x2000)

I love incorporating checkered dance floors into designs because they bring a little bit of playfulness without taking away from the elegance of the event.

For Jordan and Austin, it was the perfect contrast to the romantic florals and vintage-inspired details.

We also incorporated wine barrels and candlelight throughout the outdoor space, embracing the rustic character of Sedona while keeping the design intentional.

There was something so beautiful about seeing all of those elements come together against the natural landscape.

## A Wedding That Didn't Follow the Rules

One of my favorite things about Jordan and Austin's wedding was that it didn't feel like we were trying to recreate anyone else's.

The combination of vintage details, bold red florals, sequins, and checkered flooring wasn't necessarily what you'd expect from a traditional Sedona wedding.

And that's exactly why I loved it.

![Austin in a leather jacket and Jordan in a beaded gold gown beside a candlelit kiva fireplace](/media/ja-fireplace-leather-jacket-dbf524ae.jpg 1333x2000)
![Cymbidium orchids, red anthurium and roses with hanging amaranthus](/media/ja-orchid-rose-florals-f32ea37d.jpg 1333x2000)

I think wedding design becomes so much more interesting when couples are willing to embrace the things they genuinely love, even when those things don't fit into one specific aesthetic category.

You can have romantic florals and a funky dance floor.

You can mix sequins with vintage details.

You can create something elegant without making it feel overly formal.

And you can absolutely have a wedding that feels a little different from everything else you've seen.

## Designed to Leave You in AWE

Jordan and Austin's wedding was such a fun reminder of why I love designing celebrations that feel personal rather than predictable.

From the dramatic red florals to the vintage-inspired cake and the dance floor beneath the Sedona sky, every detail contributed to a celebration that felt entirely their own.

![Guests greeting Jordan and Austin as they leave the ceremony](/media/ja-greeting-guests-22ea8a47.jpg 2000x1333)

And getting to see it all captured through **Dana Maruna's** beautiful photography made it even more special.

Her nostalgic, film-inspired photography style complemented the entire design so perfectly.

This is the kind of wedding that makes me excited to keep creating, experimenting, and pushing beyond traditional wedding aesthetics.

Because sometimes the most beautiful designs are the ones that break a few rules.

**With love,**
Arabella

---

### The Creative Team

**Planning & Design:** Arabella's Weddings & Events (AWE)
**Photography:** Dana Maruna Photo
**Venue:** Tlaquepaque Arts & Shopping Village | Sedona, Arizona

*Arabella's Weddings & Events | Full-Service Wedding Planning & Design in Sedona, Arizona*`,
  },
];

// Newest first, whatever order the entries above are written in.
POSTS.sort((a, b) => b.date.localeCompare(a.date));

export const getPost = (slug) => POSTS.find((p) => p.slug === slug);

// "2026-09-25" -> "September 25, 2026", read as a calendar date (no time zone shift).
export function formatDate(iso) {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  });
}
