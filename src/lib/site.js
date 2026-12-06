const db = globalThis.__B44_DB__ || { auth:{ isAuthenticated: async()=>false, me: async()=>null }, entities:new Proxy({}, { get:()=>({ filter:async()=>[], get:async()=>null, create:async()=>({}), update:async()=>({}), delete:async()=>({}) }) }), integrations:{ Core:{ UploadFile:async()=>({ file_url:'' }) } } };

import { IMG } from "./images";

export const PHONE_DISPLAY = "0444 503 616";
export const PHONE_TEL = "tel:+61444503616";
export const OWNER = "Priyanka Ghare Gaikwad";
export const STUDIO_LINE = "Handmade in Sydney · Shipping Australia-wide";

export const HERO_VIDEO = "/media/hero.mp4";

export const NAV = [
  { label: "Home", to: "/" },
  { label: "Collections", to: "/collections" },
  { label: "Weddings & Events", to: "/weddings-events" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
];

export const ANNOUNCEMENTS = [
  "Real fresh-flower jewellery & garlands — handmade in Sydney",
  "Shipping all over Australia",
  `Booking wedding & festival orders now — call ${PHONE_DISPLAY}`,
];

export const MARQUEE_ITEMS = [
  "Wedding Garlands",
  "Hand Gajra",
  "Hair Accessories",
  "Floral Dupatta",
  "Petal Cones",
  "Halwa Dagina",
  "Haldi Jewellery",
  "Wedding Bouquets",
  "Floral Umbrella",
  "Baby Shower",
  "Ganesh Utsav",
];

export const COLLECTIONS = [
  {
    slug: "garlands",
    name: "Wedding Garlands",
    line: "Varmala in rose, jasmine and tuberose, strung the morning of the ceremony.",
    image: IMG.garland,
    alt: "A hand-strung varmala garland of red roses, jasmine and tuberose resting on ivory raw silk",
    layout: "lg:col-span-7",
    ratio: "aspect-[16/11]",
  },
  {
    slug: "gajra",
    name: "Hand Gajra & Floral Bracelets",
    line: "Mogra and rose gajra for the hands, wrists and ankles.",
    image: IMG.gajra,
    alt: "A mogra jasmine gajra wound around a woman's wrist above a thin gold bangle",
    layout: "lg:col-span-5",
    ratio: "aspect-[4/5]",
  },
  {
    slug: "hair",
    name: "Bridal Hair Accessories",
    line: "Juda veni, hair pins and floral tikka for the bridal hair.",
    image: IMG.hair,
    alt: "The back of a bride's braided hair adorned with a fresh jasmine and rose juda veni",
    layout: "lg:col-span-5",
    ratio: "aspect-[4/5]",
  },
  {
    slug: "dupatta",
    name: "Floral Dupatta & Floral Umbrella",
    line: "Fresh flowers set into dupattas and umbrellas for the entry.",
    image: IMG.dupatta,
    alt: "A sheer ivory dupatta edged with fresh rose and jasmine flowers held against the light",
    layout: "lg:col-span-7",
    ratio: "aspect-[16/11]",
  },
  {
    slug: "haldi",
    name: "Haldi & Mehendi Flower Jewellery",
    line: "Marigold and rose sets for haldi, mehendi and the mornings around them.",
    image: IMG.haldi,
    alt: "A marigold flower jewellery set for haldi laid out on ivory linen with a small brass bowl",
    layout: "lg:col-span-6",
    ratio: "aspect-[4/3]",
  },
  {
    slug: "decor",
    name: "Petal Cones & Décor",
    line: "Petal cones, table flowers and small touches for guests and the mandap.",
    image: IMG.cones,
    alt: "Handmade paper cones filled with fresh rose and marigold petals in a row on linen",
    layout: "lg:col-span-6",
    ratio: "aspect-[4/3]",
  },
];

export const OCCASIONS = [
  {
    name: "Weddings",
    line: "Varmala, gajra, hair flowers and family sets, made for the whole day.",
    image: IMG.wedding,
    alt: "A bride in a deep red and gold saree wearing a fresh jasmine and rose garland in a garden",
  },
  {
    name: "Haldi & Mehendi",
    line: "Marigold and rose jewellery for the yellow mornings and the mehendi evening.",
    image: IMG.haldiOccasion,
    alt: "Hands and arms adorned with a marigold flower jewellery set during a haldi ceremony",
  },
  {
    name: "Engagement",
    line: "Lighter floral pieces for the roka, the ring and the photographs after.",
    image: IMG.engagement,
    alt: "A woman in a blush lehenga holding a small bouquet of white roses and jasmine",
  },
  {
    name: "Baby Shower",
    line: "Godh bharai and dohale jevan sets in soft jasmine, rose and ivory.",
    image: IMG.babyShower,
    alt: "A mother-to-be in an ivory saree wearing a fresh jasmine hair garland by a sunlit window",
  },
  {
    name: "Ganesh Utsav",
    line: "Door garlands, aasan flowers and small offerings for the ten days.",
    image: IMG.ganesh,
    alt: "A marigold and jasmine door garland hanging beside a wooden doorway with a brass diya",
  },
  {
    name: "Sankranti",
    line: "Halwa dagina sets with the sweets, the sesame and the marigold.",
    image: IMG.sankranti,
    alt: "A Sankranti halwa dagina set of sweets and sesame laddoos with fresh marigolds on brass",
  },
];

export const CATEGORIES = [
  { key: "all", label: "All" },
  { key: "garlands", label: "Garlands" },
  { key: "gajra", label: "Gajra" },
  { key: "hair", label: "Hair Accessories" },
  { key: "haldi", label: "Haldi Jewellery" },
  { key: "dupatta", label: "Dupatta & Umbrella" },
  { key: "bouquets", label: "Bouquets" },
  { key: "decor", label: "Décor & Petal Cones" },
  { key: "festival", label: "Festival" },
];

export const PRODUCTS = [
  {
    id: "rose-jasmine-varmala",
    name: "Rose & Jasmine Varmala",
    category: "garlands",
    description:
      "Hand-strung rose, jasmine and tuberose, made the morning of the ceremony so the flowers are still opening when they are worn.",
    image: IMG.garland,
    alt: "A varmala garland of red roses, jasmine and tuberose on ivory silk",
  },
  {
    id: "mogra-hand-gajra",
    name: "Mogra Hand Gajra",
    category: "gajra",
    description:
      "Fresh mogra wound for the wrists, finished with a soft tie so it sits lightly through a long ceremony.",
    image: IMG.gajra,
    alt: "A fresh mogra jasmine gajra worn on the wrist",
  },
  {
    id: "bridal-juda-veni",
    name: "Bridal Juda Veni",
    category: "hair",
    description:
      "A full juda veni in jasmine and rose, measured to the bridal bun and pinned so it holds through the day.",
    image: IMG.hair,
    alt: "A jasmine and rose juda veni worn in a bride's braided hair",
  },
  {
    id: "haldi-floral-set",
    name: "Haldi Floral Jewellery Set",
    category: "haldi",
    description:
      "Necklace, earrings, maang tikka and hand flowers in marigold, sized to sit comfortably for the haldi.",
    image: IMG.haldi,
    alt: "A marigold haldi flower jewellery set on ivory linen",
  },
  {
    id: "floral-dupatta",
    name: "Floral Dupatta",
    category: "dupatta",
    description:
      "Fresh flowers set along the edge of a sheer dupatta, in the colours of the outfit or a shade softer.",
    image: IMG.dupatta,
    alt: "A sheer ivory dupatta edged with fresh flowers",
  },
  {
    id: "floral-umbrella",
    name: "Floral Umbrella",
    category: "dupatta",
    description:
      "A decorated umbrella for the bridal entry, flowers chosen to match the lehenga and the season.",
    image: IMG.umbrella,
    alt: "A cream paper umbrella decorated with fresh pink roses and jasmine",
  },
  {
    id: "halwa-dagina-set",
    name: "Halwa Dagina Set",
    category: "festival",
    description:
      "The Sankranti set: sweets, sesame and marigold arranged on brass, made for the first festival of the year.",
    image: IMG.halwa,
    alt: "A festive plate of sweets and sesame laddoos with fresh marigolds on brass",
  },
  {
    id: "orchid-bouquet",
    name: "Orchid Wedding Bouquet",
    category: "bouquets",
    description:
      "Phalaenopsis orchids with jasmine and pale roses, tied for the bride or for the people beside her.",
    image: IMG.orchid,
    alt: "A wedding bouquet of white orchids, jasmine and pale roses tied with ivory ribbon",
  },
  {
    id: "petal-cones",
    name: "Petal Cones",
    category: "decor",
    description:
      "Handmade cones of rose and marigold petals for guests, made in sets so every hand gets one.",
    image: IMG.cones,
    alt: "Handmade paper cones filled with rose and marigold petals",
  },
  {
    id: "rose-tuberose-hair-pins",
    name: "Rose & Tuberose Hair Pins",
    category: "hair",
    description:
      "Individual pins for a softer hairstyle, worked into a braid or a low bun as the evening goes on.",
    image: IMG.hairPins,
    alt: "Individual rose and tuberose hair pins arranged on ivory silk",
  },
  {
    id: "marigold-gajra-pair",
    name: "Marigold Gajra Pair",
    category: "gajra",
    description:
      "A pair of marigold gajra for haldi, mehendi and the puja, in the deepest orange of the season.",
    image: IMG.marigoldGajra,
    alt: "A pair of marigold gajra coiled side by side on pale linen",
  },
  {
    id: "ganesh-door-garland",
    name: "Ganesh Utsav Door Garland",
    category: "festival",
    description:
      "A full door garland in marigold and jasmine, hung for the ten days and changed when the flowers fade.",
    image: IMG.doorGarland,
    alt: "A long marigold and jasmine garland hanging beside a cream doorway",
  },
];

export const PROCESS = [
  {
    number: "01",
    title: "Share your date & look",
    body: "Send the date, the occasion and a photo of the outfit. Colours, fabric and the venue all change which flowers will hold.",
  },
  {
    number: "02",
    title: "We design your set",
    body: "Priyanka suggests the flowers, the style and the pieces that suit the day, with a quote for the set you have chosen.",
  },
  {
    number: "03",
    title: "Strung fresh by hand",
    body: "Flowers are bought close to your date and strung by hand, so nothing sits in a box waiting to be worn.",
  },
  {
    number: "04",
    title: "Pick-up or shipping",
    body: "Collect in Sydney or have the set packed and shipped, with the timing confirmed before anything is booked.",
  },
];

export const MAKING_STEPS = [
  {
    number: "01",
    title: "Flowers chosen fresh",
    body: "Jasmine, roses, marigolds, orchids and tuberose are picked close to your date — only what will open and hold for the occasion.",
    image: IMG.craft,
    alt: "Fresh marigolds, roses and jasmine with loose petals ready for stringing",
  },
  {
    number: "02",
    title: "Conditioned overnight",
    body: "Blooms rest in water so stems drink and petals firm up. Soft flowers are set aside; only strong ones go into the jewellery.",
    image: IMG.work2,
    alt: "Rose petals and marigold heads arranged on pale marble with a brass tray",
  },
  {
    number: "03",
    title: "Strung by hand",
    body: "Each length is threaded one flower at a time so the face of every bloom sits outwards and the piece drapes the way it should.",
    image: IMG.work1,
    alt: "Fresh white jasmine buds woven tightly into a garland base with fine thread",
  },
  {
    number: "04",
    title: "Finished for your day",
    body: "Ends are tied, pins are checked, and the set is packed so petals arrive as they left the table — ready to be worn, not waiting in a box.",
    image: IMG.work3,
    alt: "A finished jasmine and rose flower bracelet on folded ivory silk beside a gold bangle",
  },
];

export const VALUES = [
  {
    title: "Real flowers",
    body: "Jasmine, roses, marigolds, orchids and tuberose. Nothing artificial, nothing plastic, nothing pretending to be a flower.",
  },
  {
    title: "Made to order",
    body: "Every set is strung for one date and one outfit, not pulled from a shelf. If the colours change, the flowers change with them.",
  },
  {
    title: "Personal service",
    body: "You speak with Priyanka, from the first photo to the last pin. There is no queue and no call centre in between.",
  },
  {
    title: "Shipped with care",
    body: "Packed so the petals arrive as they left the table, and timed with you so the flowers are freshest on the day.",
  },
];

export const EVENTS = [
  {
    name: "Wedding",
    kicker: "The day itself",
    body: "Varmala for the couple, gajra for the hands, flowers for the bridal hair and small sets for the family standing beside her. Everything is made close to the date and matched across the group, so the flowers read as one set in the photographs.",
    pieces: ["Varmala", "Hand gajra", "Juda veni", "Family buttonholes"],
    image: IMG.wedding,
    alt: "A bride in a deep red and gold saree wearing a fresh jasmine and rose garland",
  },
  {
    name: "Haldi & Mehendi",
    kicker: "The mornings before",
    body: "Marigold jewellery that can take turmeric, water and a long afternoon. Sets are built around the yellow of the outfit, with rose and jasmine to soften it, and sized so they can be worn over a simple blouse.",
    pieces: ["Necklace & earrings", "Maang tikka", "Hand flowers", "Marigold gajra"],
    image: IMG.haldiOccasion,
    alt: "Arms adorned with a marigold flower jewellery set during a haldi ceremony",
  },
  {
    name: "Baby Shower",
    kicker: "Godh bharai · Dohale jevan",
    body: "Soft jasmine, ivory roses and a little gold for the mother-to-be. The pieces are light, sit away from the bump and are made in colours that photograph well in a room full of family.",
    pieces: ["Hair garland", "Floral bangles", "Small bouquet", "Seat flowers"],
    image: IMG.babyShower,
    alt: "A mother-to-be in an ivory saree wearing a fresh jasmine hair garland",
  },
  {
    name: "Engagement",
    kicker: "Roka · Ring ceremony",
    body: "Lighter than a wedding set and easier to wear through a long evening: a small hair piece, a gajra, a bouquet for the photographs. Made in the palette of the outfit rather than a fixed one.",
    pieces: ["Hair pins", "Single gajra", "Bouquet", "Floral cuff"],
    image: IMG.engagement,
    alt: "A woman in a blush lehenga holding a bouquet of white roses and jasmine",
  },
  {
    name: "Festivals",
    kicker: "Ganesh Utsav · Sankranti",
    body: "Door garlands for the ten days of Ganesh Utsav, aasan flowers for the murti, and halwa dagina sets for Sankranti with the sweets, the sesame and the marigold arranged together.",
    pieces: ["Door garland", "Aasan flowers", "Halwa dagina", "Puja thali flowers"],
    image: IMG.ganesh,
    alt: "A marigold and jasmine door garland beside a wooden doorway with a brass diya",
  },
  {
    name: "Décor",
    kicker: "The small things",
    body: "Petal cones for guests, a floral umbrella for the entry, flowers for the mandap corners. These are usually made alongside the jewellery so the palette across the room stays the same.",
    pieces: ["Petal cones", "Floral umbrella", "Table flowers", "Mandap accents"],
    image: IMG.umbrella,
    alt: "A cream paper umbrella decorated with fresh pink roses and jasmine",
  },
];

export const BRIDAL_SET = [
  "Varmala for the couple, in matching flowers",
  "Juda veni or hair garland, measured to the bun",
  "Two hand gajra, one for each wrist",
  "Hair pins for the softer parts of the style",
  "A small bouquet for the photographs",
  "Gajra and buttonholes for the family",
];

export const FAQS = [
  {
    q: "How far in advance should I order?",
    a: "Flowers are bought close to the date, so most orders are planned a few weeks ahead. Wedding sets and larger garlands are best discussed as early as you can, particularly through the busier wedding months. Send the date and you will be told honestly whether it can be made well.",
  },
  {
    q: "Do you ship fresh flowers interstate?",
    a: "Jewellery and garlands are made close to your date and packed to travel, and shipping across Australia can be arranged for most pieces. Because fresh flowers are perishable, the destination and the timing are confirmed with you before anything is booked.",
  },
  {
    q: "Can you match my outfit colours?",
    a: "Yes. Send a photo of the outfit, or the fabric itself, and the flowers are chosen to sit with it: rose and ivory, marigold and gold, or something quieter. If the outfit has a difficult shade, a slightly deeper flower usually photographs better than an exact match.",
  },
  {
    q: "Do you make sets for the groom and family?",
    a: "Yes. Gajra, buttonholes, hair flowers and small sets for the family are usually made alongside the bride's pieces, so the flowers match across the whole group in the photographs.",
  },
  {
    q: "Can I pick up in Sydney?",
    a: "Pick-up can be arranged in Sydney, with the address and the time confirmed once the order is set. Delivery within Sydney is also possible, and the best option is decided with you when the date gets close.",
  },
];

export const WORK_GALLERY = [
  { image: IMG.work1, alt: "Fresh white jasmine buds woven tightly into a garland base with fine thread" },
  { image: IMG.work2, alt: "Rose petals and marigold heads arranged loosely on pale marble with a brass tray" },
  { image: IMG.work3, alt: "A finished jasmine and rose flower bracelet on folded ivory silk beside a gold bangle" },
  { image: IMG.work4, alt: "A marigold and rose garland coiled on a pale stone plinth outdoors" },
  { image: IMG.work5, alt: "Hands tying a small bundle of fresh jasmine on a wooden studio table" },
  { image: IMG.work6, alt: "A tuberose and jasmine hair garland draped over an ivory ceramic bowl" },
];

export const TESTIMONIALS = [
  {
    quote:
      "Priyanka made our varmala and my juda veni the morning of the wedding. The flowers were still opening when I put them on — everyone asked where we got them.",
    name: "Ananya R.",
    occasion: "Wedding, Sydney",
  },
  {
    quote:
      "We ordered a full haldi set for me and gajra for the family. She matched the marigold to my lehenga from one photo. Soft, light, and they lasted the whole afternoon.",
    name: "Meera S.",
    occasion: "Haldi & Mehendi",
  },
  {
    quote:
      "Shipped to Brisbane for my sister’s godh bharai. The jasmine hair garland arrived fresh and beautiful. Felt personal from the first message to the last pin.",
    name: "Kavya P.",
    occasion: "Baby shower",
  },
];