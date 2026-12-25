// v5 town-page data — drives /[slug] town pages + the /areas-we-cover hub.
// Warminster added 4 Sep 2026 (sixth town; first families there since 2026).
// Corsham added 7 Oct 2026 (seventh town; growth area, covered from Melksham).
// Content reconciled from the captured Wix copy + Otterly Outstanding deep-dive,
// confirmed by Jamie 2026-06-07. Photos self-hosted in /public/img.

import { otter, careHomes } from "./careCosts";

const gbp = (n: number) => `£${n.toLocaleString("en-GB")}`;

export interface Town {
  slug: string;
  name: string;            // display name
  title: string;           // <title>
  description: string;     // meta description
  h1: string;
  intro: string;
  locHeadline: string;     // "Care from people who know X"
  locBody: string;         // may contain <b>, rendered with set:html
  photo: string;           // /img/town-*.jpg
  localPhoto?: { src: string; alt: string; caption: string }; // beside the local intro; defaults to the team photo
  chips: string[];         // surrounding villages
  cardBlurb: string;       // short blurb for the Areas hub card
  testimonial: { quote: string; author: string; role: string };

  // --- Optional depth blocks (added Aug 2026) -------------------------------
  // Rendered only when present, so towns can be deepened one at a time without
  // touching the template. Bodies may contain <b> and <br> — set:html.
  // All seven towns have them. Melksham and Frome (Dec 2026) use public NHS and council facts
  // and a general community block; swap in Jamie's local detail when he has it.
  localCare?: { headline: string; body: string };
  community?: { headline: string; body: string };
  funding?: { headline: string; body: string };
  // Live-in section (Dec 2026). Trowbridge only for now. Deliberately a section on
  // the town page, never a separate live-in page per town (doorway-page risk).
  liveIn?: { headline: string; body: string };
  faqs?: { q: string; a: string }[];
}

export const towns: Town[] = [
  {
    slug: "trowbridge",
    name: "Trowbridge",
    title: "Home Care in Trowbridge | CQC Outstanding | Otter Homecare",
    description: "Home care in Trowbridge and nearby villages, rated Outstanding overall by the CQC. Local visiting care, dementia support and live-in care. Call 01225 690022.",
    h1: "Outstanding home care in Trowbridge",
    intro: "Trowbridge is our home town. It's where our office is and where many of our team live. We provide warm, professional home care across Trowbridge and the surrounding villages, helping your loved ones stay safe, comfortable and independent in the home they love.",
    locHeadline: "Care from people who know Trowbridge",
    locBody: "Our Care Professionals live locally, so they're never far away. We know the town, the GP surgeries and the community, and we can be with you quickly when it matters. It's also where we host our <b>Otter Café</b> community get-togethers at Staverton Village Hall, over tea, cake and good company.",
    photo: "/img/town-trowbridge.jpg",
    localPhoto: {
      src: "/img/cafe-gathering.jpg",
      alt: "Clients, families and the Otter team around the table at an Otter Café afternoon",
      caption: "An afternoon at the Otter Café, Staverton Village Hall",
    },
    chips: ["Hilperton","Staverton","Southwick","North Bradley","Wingfield","West Ashton","Keevil","Semington","Steeple Ashton","Great Hinton","Littleton","Hoggington"],
    cardBlurb: "Our home town. Care across Trowbridge and the villages from Hilperton to Steeple Ashton.",
    testimonial: { quote: "She is such a gentle and caring soul and has been a godsend for my parents. We all really appreciate having Pam in our lives.", author: "Lyn E", role: "Daughter of Client" },
    localCare: {
      headline: "Working with your GP and the hospital",
      body: "Whether your relative is registered with <b>Lovemead Group Practice</b> at Roundstone Surgery on Polebarn Road, or with <b>Trowbridge Health Centre</b> on Prospect Place, we speak to the surgery and to the district nurses directly. That way you aren't left carrying messages between people who ought to be talking to each other.<br><br>The Minor Injury Unit is now in the new <b>Integrated Care Centre at Hammersmith Fields</b>, open 8am to 8pm every day, and for anything more serious it is usually the <b>RUH in Bath</b>. If your relative is on a ward now, we can come and assess them there, so care is ready for the day they get home rather than the week after.",
    },
    community: {
      headline: "Our office is on Fore Street",
      body: "Trowbridge is where Otter is based. Our office is on the first floor of <b>Arlington House, 72 Fore Street</b>, in the middle of town. It is the office the Care Quality Commission inspected in October 2026 before rating us <b>Outstanding</b>, and when you ring 01225 690022 it is where the phone is answered.<br><br>We like being part of the town. We host the <a href=\"/otter-cafe\">Otter Café</a> at village halls around Trowbridge, including <b>Staverton Village Hall</b>: free afternoons of tea, cake, music and company, open to clients, families, carers and neighbours. You may also have met us at our stall at the <b>Weavers Market</b> on Fore Street.",
    },
    funding: {
      headline: "Paying for care in Trowbridge",
      body: "Trowbridge is in Wiltshire, so if you are asking for help with the cost it is <b>Wiltshire Council</b> you will be dealing with. We look after clients funded by the council, we accept Direct Payments, and we are happy to invoice the council directly.<br><br>We also publish our rates rather than asking you to ring for a number. Visiting care is from £36 an hour and live-in care from £1,550 a week, with no travel or call-out charge. The rate is the same in the middle of town as it is out at Steeple Ashton or Keevil.",
    },
    liveIn: {
      headline: "Live-in care in Trowbridge",
      body: `If your relative needs someone there day and night, one of our Care Professionals can live in with them at home, in Trowbridge or in the villages from Hilperton to Steeple Ashton. They sleep in the house overnight, take a daily break that we cover, and get to know the routine, the neighbours and the way things are done.<br><br>For most families it is the alternative to a move into a care home. Care homes in Trowbridge publish <b>${gbp(careHomes.dementiaResidential.low)} to ${gbp(careHomes.dementiaResidential.high)} a week</b> for residential dementia care, per person. Live-in care with us is <b>${gbp(otter.liveIn.A + otter.liveInFood)} to ${gbp(otter.liveIn.C + otter.liveInFood)} a week</b>, including the food allowance, and a couple is one package rather than two places.<br><br>Live-in care is planned from our office on Fore Street, a few minutes away, so the people who set it up, arrange cover and check how it is going are close by. If your relative is on a ward at the RUH now, we can assess them there so live-in care is ready for the day they come home. It can usually start within 48 hours of the assessment, for as little as a week or for as long as it is needed.`,
    },
    faqs: [
      { q: "How quickly can care start in Trowbridge?",
        a: "We can usually carry out the free assessment the same day you call, and have care in place within 48 hours. If it is more urgent than that, say so when you ring and we will tell you honestly what we can do." },
      { q: "Do you provide live-in care in Trowbridge?",
        a: `Yes. A Care Professional lives in the home and is there day and night, from ${gbp(otter.liveIn.A)} a week plus a ${gbp(otter.liveInFood)} food allowance. It is planned and supported from our office on Fore Street, and the rate is the same in town and in the villages. There is more on our live-in care page.` },
      { q: "Do you cover the villages around Trowbridge?",
        a: "Yes, Hilperton, Staverton, Southwick, North Bradley, Wingfield, West Ashton, Keevil, Semington, Steeple Ashton, Great Hinton, Littleton and Hoggington, and the lanes between them. There is no extra charge for any of them, and no travel or call-out fee." },
      { q: "Can you help someone coming out of the RUH in Bath?",
        a: "Yes, and it is something we do often. Where it helps, we will come and assess on the ward so that care is arranged before discharge day rather than after it." },
      { q: "Will the same carers come each time?",
        a: "That is the whole reason we stay small. You will have a regular team who know the routine, rather than whoever the rota throws up, and you will meet them before they start. When one of them is on holiday or off sick, cover comes from that same small team, and we tell you who is coming." },
      { q: "Where is your office in Trowbridge?",
        a: "We are on the first floor of Arlington House, 72 Fore Street, Trowbridge BA14 8HQ, in the town centre. It is where our office team and managers work, and it is the office the CQC inspected before rating us Outstanding." },
    ],
  },
  {
    slug: "bradford-on-avon",
    name: "Bradford-on-Avon",
    title: "Home Care in Bradford-on-Avon | CQC Outstanding | Otter Homecare",
    description: "Home care in Bradford-on-Avon and nearby villages, rated Outstanding overall by the CQC. Visiting care, dementia support and live-in care. Call 01225 690022.",
    h1: "Outstanding home care in Bradford-on-Avon",
    intro: "From the riverside town to the hillside villages, we provide compassionate home care across Bradford-on-Avon and nearby. Whether it's a daily visit, dementia support or full live-in care, our small local team helps your loved ones stay independent at home.",
    locHeadline: "Care from people who know Bradford-on-Avon",
    locBody: "Our Care Professionals know the area well, the steep lanes, the villages up the valley, and how to be there quickly when you need us. Local, familiar faces, every visit.",
    photo: "/img/town-bradford-on-avon.jpg",
    chips: ["Winsley","Turleigh","Westwood","Avoncliff","Limpley Stoke","Monkton Farleigh","Iford"],
    cardBlurb: "Care across Bradford-on-Avon, Winsley, Westwood, Limpley Stoke and nearby.",
    testimonial: { quote: "Otter staff are superb in every way. They are kind, and really understand what being caring carers means.", author: "Frances W", role: "Client" },

    localCare: {
      headline: "Working with your GP and the hospital",
      body: "Most of the people we look after in Bradford-on-Avon are registered with the <b>Bradford-on-Avon &amp; Melksham Health Partnership</b> on Station Approach, <b>St Margaret's Surgery</b> on Bridge Street, or the branch surgery up at <b>Winsley</b>. Whichever is yours, we speak to them directly, and to the district nurses, so you are not left carrying messages between people who ought to be talking to each other.<br><br>We also help a good number of people home from the <b>RUH in Bath</b>. If that is where your relative is now, we can carry out the assessment on the ward rather than waiting for discharge day, so care is ready for the day they come home. We can do the same in a care home if someone is there for a short stay and wants to get back.",
    },
    community: {
      headline: "Not a patch we drive to",
      body: "Jamie, who founded Otter, lives in Bradford-on-Avon, and two of our office team live here too. We currently look after around fifteen families in and around the town.<br><br>Being local shows up in what we actually do rather than what we say. We take clients to <b>Music for the Mind</b> at the Wiltshire Music Centre, and to Beyond Dementia activities at <b>Holy Trinity Church</b>. One lady gets to church every Sunday, because that is the most important hour of her week. And a fair amount of our time goes on coffee and a change of scene, <b>Hartley Farm</b>, Merkins, Flourish over at Farleigh Hungerford, or the gardens at <b>Iford Manor</b>.",
    },
    funding: {
      headline: "Paying for care in Bradford-on-Avon",
      body: "Bradford-on-Avon is in Wiltshire, so if you are asking for help with the cost it is <b>Wiltshire Council</b> you will be dealing with, worth knowing on this side of the county, where people often assume Somerset. We look after clients funded by the council, we accept Direct Payments, and we are happy to invoice the council directly.<br><br>We also publish our rates rather than asking you to ring for a number: visiting care from £36 an hour, live-in from £1,550 a week, with no travel or call-out charge. The rate is the same whether you are on Bridge Street or up at Monkton Farleigh.",
    },
    faqs: [
      { q: "How quickly can care start in Bradford-on-Avon?",
        a: "We can usually carry out the free assessment the same day you call, and have care in place within 48 hours. If it is more urgent than that, say so when you ring and we will tell you honestly what we can do." },
      { q: "Do you cover the villages around Bradford-on-Avon?",
        a: "Yes, Winsley, Turleigh, Westwood, Avoncliff, Limpley Stoke, Monkton Farleigh and Iford, and the lanes between them. There is no extra charge for any of them, and no travel or call-out fee." },
      { q: "Can you help someone coming out of the RUH in Bath?",
        a: "Yes, and it is something we do often. Where it helps, we will come and assess on the ward so that care is arranged before discharge day rather than after it." },
      { q: "Will the same carers come each time?",
        a: "That is the whole reason we stay small. You will have a regular team who know the routine, rather than whoever the rota throws up, and you will meet them before they start. When one of them is on holiday or off sick, cover comes from that same small team, and we tell you who is coming." },
    ],
  },
  {
    slug: "melksham",
    name: "Melksham",
    title: "Home Care in Melksham | CQC Outstanding | Otter Homecare",
    description: "Home care in Melksham and nearby villages, rated Outstanding overall by the CQC. Local visiting care, dementia support and live-in care. Call 01225 690022.",
    h1: "Outstanding home care in Melksham",
    intro: "We provide warm, professional home care across Melksham and the surrounding villages, from a friendly daily visit to round-the-clock live-in support, so your loved ones can stay safe and comfortable in their own home.",
    locHeadline: "Care from people who know Melksham",
    locBody: "Our Care Professionals live locally and know Melksham and its villages well. That means familiar faces, quick response when it matters, and care that fits into the life and community your loved one already knows.",
    photo: "/img/town-melksham.jpg",
    chips: ["Broughton Gifford","Whitley","Atworth","Shaw","Bowerhill","Beanacre","Seend","Seend Cleeve"],
    cardBlurb: "Supporting Melksham and the villages including Atworth, Shaw, Seend and Beanacre.",
    testimonial: { quote: "All home care should be as good as this, lovely carers, nothing too much trouble, they don't just do the basics, but will help out with anything…", author: "E S", role: "Client" },
    localCare: {
      headline: "Working with your GP and the hospital",
      body: "Whether your relative is registered with <b>Giffords Primary Care Centre</b> on Spa Road or with <b>Spa Medical Centre</b> on Snowberry Lane, we speak to the surgery and to the district nurses directly. That way you aren't left carrying messages between people who ought to be talking to each other.<br><br>For anything serious it is usually the <b>RUH in Bath</b>. The nearest Minor Injury Units are at the new <b>Integrated Care Centre in Trowbridge</b> and at <b>Chippenham Community Hospital</b>. If your relative is on a ward now, we can come and assess them there, so care is ready for the day they get home rather than the week after.",
    },
    community: {
      headline: "Getting out and about in Melksham",
      body: "Good care isn't only what happens indoors. We can go with your relative into town for the shops or a coffee, to a club or group they already belong to, or to church on a Sunday, and stay with them while they're there. Keeping up the things that matter to someone is a big part of staying well at home.<br><br>Melksham is a short drive from our office in Trowbridge, so our managers and office team are close by. If something needs sorting, it gets sorted by people who know you, not a call centre.",
    },
    funding: {
      headline: "Paying for care in Melksham",
      body: "Melksham is in Wiltshire, so if you are asking for help with the cost it is <b>Wiltshire Council</b> you will be dealing with. We look after clients funded by the council, we accept Direct Payments, and we are happy to invoice the council directly.<br><br>We also publish our rates rather than asking you to ring for a number. Visiting care is from £36 an hour and live-in care from £1,550 a week, with no travel or call-out charge. The rate is the same in town as it is out at Seend or Atworth.",
    },
    faqs: [
      { q: "How quickly can care start in Melksham?",
        a: "We can usually carry out the free assessment the same day you call, and have care in place within 48 hours. If it is more urgent than that, say so when you ring and we will tell you honestly what we can do." },
      { q: "Do you cover the villages around Melksham?",
        a: "Yes, Broughton Gifford, Whitley, Atworth, Shaw, Bowerhill, Beanacre, Seend and Seend Cleeve, and the lanes between them. There is no extra charge for any of them, and no travel or call-out fee." },
      { q: "Can you help someone coming out of the RUH in Bath?",
        a: "Yes, and it is something we do often. Where it helps, we will come and assess on the ward so that care is arranged before discharge day rather than after it." },
      { q: "Will the same carers come each time?",
        a: "That is the whole reason we stay small. You will have a regular team who know the routine, rather than whoever the rota throws up, and you will meet them before they start. When one of them is on holiday or off sick, cover comes from that same small team, and we tell you who is coming." },
    ],
  },
  {
    slug: "westbury",
    name: "Westbury",
    title: "Home Care in Westbury | CQC Outstanding | Otter Homecare",
    description: "Home care in Westbury and nearby villages, rated Outstanding overall by the CQC. Local visiting care, dementia support and live-in care. Call 01225 690022.",
    h1: "Outstanding home care in Westbury",
    intro: "Beneath the White Horse, we provide compassionate home care across Westbury and the surrounding villages. From daily visits to dementia and live-in care, our small local team helps your loved ones stay independent in the home they love.",
    locHeadline: "Care from people who know Westbury",
    locBody: "Our Care Professionals live locally and know Westbury and its villages, so you get familiar faces who can be with you quickly, and care that's part of the community.",
    photo: "/img/town-westbury.jpg",
    chips: ["Dilton Marsh","Bratton","Edington","Heywood","Hawkeridge","Chapmanslade","Upton Scudamore"],
    cardBlurb: "Care in Westbury and the villages including Dilton Marsh, Bratton and Edington.",
    testimonial: { quote: "The Otter Home Care staff were incredibly kind and considerate in all their dealings with me and my stepmother.", author: "J K", role: "Stepson of Client" },

    localCare: {
      headline: "Working with your GP and the hospital",
      body: "Most of the people we look after in Westbury are registered with <b>Westbury Group Practice</b> at the White Horse Health Centre on Mane Way. We speak to the surgery and to the district nurses directly, so nobody is left relaying messages between people who ought to be talking to each other.<br><br>For anything more serious it is usually the <b>RUH in Bath</b>, with the Minor Injury Unit at Trowbridge closer to hand. We help a good number of people home from the RUH, and where it helps we will carry out the assessment on the ward so care is ready for the day they get back, or in a care home, if someone is there for a short stay and wants to come home.",
    },
    community: {
      headline: "Westbury people, not visitors",
      body: "Several of our Care Professionals are from Westbury. This is their town, the school run, the shops, the people they already know, rather than a patch they drive out to. We look after a growing number of families here and in the villages around.<br><br>And we get out. We have taken clients up to the <b>White Horse</b> itself, which is not a small thing for someone who has looked at it from their window every day for fifty years and assumed those days were behind them.",
    },
    funding: {
      headline: "Paying for care in Westbury",
      body: "Westbury is in Wiltshire, so if you are asking for help with the cost it is <b>Wiltshire Council</b> you will be dealing with. We look after clients funded by the council, we accept Direct Payments, and we are happy to invoice the council directly.<br><br>We also publish our rates rather than asking you to ring for a number: visiting care from £36 an hour, live-in from £1,550 a week, with no travel or call-out charge. The rate is the same in town as it is out at Chapmanslade or Upton Scudamore.",
    },
    faqs: [
      { q: "How quickly can care start in Westbury?",
        a: "We can usually carry out the free assessment the same day you call, and have care in place within 48 hours. If it is more urgent than that, say so when you ring and we will tell you honestly what we can do." },
      { q: "Do you cover the villages around Westbury?",
        a: "Yes, Dilton Marsh, Bratton, Edington, Heywood, Hawkeridge, Chapmanslade and Upton Scudamore, and the lanes between them. There is no extra charge for any of them, and no travel or call-out fee." },
      { q: "Can you help someone coming out of the RUH in Bath?",
        a: "Yes, and it is something we do often. Where it helps, we will come and assess on the ward so that care is arranged before discharge day rather than after it." },
      { q: "Are your carers actually local to Westbury?",
        a: "Several of them are Westbury people. It is why we can be with you quickly, and why the same faces keep coming back rather than a different carer every week. When one of them is on holiday or off sick, cover comes from that same small team, and we tell you who is coming." },
    ],
  },
  {
    slug: "frome",
    name: "Frome",
    title: "Home Care in Frome | CQC Outstanding | Otter Homecare",
    description: "Home care in Frome and nearby villages, rated Outstanding overall by the CQC. Local visiting care, dementia support and live-in care. Call 01225 690022.",
    h1: "Outstanding home care in Frome",
    intro: "Frome is our Somerset town. We provide warm, professional home care across Frome and the surrounding villages, helping your loved ones stay safe, comfortable and independent at home, with the same small-team, one-to-one care we bring across the border in Wiltshire.",
    locHeadline: "Care from people who know Frome",
    locBody: "Our Care Professionals live locally and know Frome and its villages well, familiar faces who can reach you quickly, and care that fits naturally into community life.",
    photo: "/img/town-frome.jpg",
    chips: ["Beckington","Nunney","Mells","Rode","Norton St Philip","Woolverton","Tellisford","Chantry","Great Elm","Feltham"],
    cardBlurb: "Our Somerset town. Care across Frome and villages including Beckington, Rode and Norton St Philip.",
    testimonial: { quote: "I cannot recommend Otter Home Care highly enough: we used them to provide care for my elderly dad. Their level of care was excellent, the carers were always on time and were very attentive.", author: "Helen F", role: "Daughter of Client" },
    localCare: {
      headline: "Working with your GP and the hospital",
      body: "Whether your relative is registered with <b>Frome Medical Practice</b> at the Frome Medical Centre on Enos Way or with a surgery in one of the villages, we speak to the surgery and to the community nurses directly, so you aren't left carrying messages between people who ought to be talking to each other.<br><br><b>Frome Community Hospital</b>, also on Enos Way, has an Urgent Treatment Centre open 8am to 8pm every day, and for anything more serious it is usually the <b>RUH in Bath</b>. If your relative is on a ward now, we can come and assess them there, so care is ready for the day they get home rather than the week after.",
    },
    community: {
      headline: "Getting out and about in Frome",
      body: "Good care isn't only what happens indoors. We can go with your relative into town for the shops or a coffee, to a club or group they already belong to, or to church on a Sunday, and stay with them while they're there. Keeping up the things that matter to someone is a big part of staying well at home.<br><br>Frome is just over the border from our office in Trowbridge, so our managers and office team are close by. If something needs sorting, it gets sorted by people who know you, not a call centre.",
    },
    funding: {
      headline: "Paying for care in Frome",
      body: "Frome is in Somerset, so if you are asking for help with the cost it is <b>Somerset Council</b> you will be dealing with, not Wiltshire. It is an easy one to get wrong when you live this close to the border, and we are happy to talk it through with you. We accept Direct Payments.<br><br>We also publish our rates rather than asking you to ring for a number. Visiting care is from £36 an hour and live-in care from £1,550 a week, with no travel or call-out charge. The rate is the same in town as it is out at Beckington or Nunney.",
    },
    faqs: [
      { q: "How quickly can care start in Frome?",
        a: "We can usually carry out the free assessment the same day you call, and have care in place within 48 hours. If it is more urgent than that, say so when you ring and we will tell you honestly what we can do." },
      { q: "Do you cover the villages around Frome?",
        a: "Yes, Beckington, Nunney, Mells, Rode, Norton St Philip, Woolverton, Tellisford, Chantry, Great Elm and Feltham, and the lanes between them. There is no extra charge for any of them, and no travel or call-out fee." },
      { q: "Can you help someone coming out of the RUH in Bath?",
        a: "Yes, and it is something we do often. Where it helps, we will come and assess on the ward so that care is arranged before discharge day rather than after it." },
      { q: "Will the same carers come each time?",
        a: "That is the whole reason we stay small. You will have a regular team who know the routine, rather than whoever the rota throws up, and you will meet them before they start. When one of them is on holiday or off sick, cover comes from that same small team, and we tell you who is coming." },
    ],
  },
  {
    slug: "warminster",
    name: "Warminster",
    title: "Home Care in Warminster | CQC Outstanding | Otter Homecare",
    description: "Home care in Warminster and the Wylye Valley, rated Outstanding overall by the CQC. Visiting care, dementia support and live-in care. Call 01225 690022.",
    h1: "Outstanding home care in Warminster",
    intro: "Warminster sits at the edge of Salisbury Plain, a short drive down the A350 from Westbury and Trowbridge, where the Care Professionals who look after our Warminster families live. We provide warm, professional home care across Warminster and the Wylye Valley villages, from a friendly daily visit to full live-in support, so your loved ones can stay safe and independent in the home they love.",
    locHeadline: "Care from people who know Warminster",
    locBody: "The Care Professionals who look after our Warminster families live in Westbury and Trowbridge, a short drive up the A350, and our Trowbridge office is twenty minutes away. That means we can be with you quickly, and we can send the same familiar faces each visit rather than whoever happens to be free. We know the town, from the Lake Pleasure Grounds to the Market Place, and the lanes out to <b>Sutton Veny</b>, <b>Heytesbury</b> and <b>Corsley</b>.",
    photo: "/img/town-warminster.jpg",
    chips: ["Sutton Veny","Heytesbury","Codford","Crockerton","Longbridge Deverill","Corsley","Horningsham","Bishopstrow","Norton Bavant","Maiden Bradley"],
    cardBlurb: "Care across Warminster and the villages from Sutton Veny to Codford and the Deverills.",
    // No Warminster review yet (we only started here in 2026). This is a genuine
    // homecare.co.uk review, spread for variety like the other five (see the
    // 2026-06-07 content pack) — swap in a Warminster family's words as soon as
    // we have one.
    testimonial: { quote: "The care I have received so far is excellent, second to none. The carers are friendly and understanding. Very knowledgeable and appear to have a high quality of training. I have been treated with full dignity and respect at all times.", author: "S M", role: "Client" },

    // Depth blocks written 4 Sep 2026 from public local sources (GP surgeries,
    // the community hospital, Beyond Dementia's Warminster group), not from
    // client stories — we don't have Warminster stories yet. Everything here is
    // checkable. Jamie (5 Sep): confident, not apologetic — say "newest town"
    // once, never "we only started in 2026".
    localCare: {
      headline: "Working with your GP and the hospital",
      body: "Warminster has two GP surgeries, <b>The Avenue Surgery</b> and <b>Smallbrook Surgery</b> up at the community hospital. Smallbrook is run by the Westbury Group Practice, the same practice we already work alongside for our Westbury clients. Whichever is yours, we speak to the surgery and to the district nurses directly, so you aren't left carrying messages between people who ought to be talking to each other.<br><br>Warminster also has its own <b>community hospital</b> on The Avenue, with wards where people recover before coming home. For anything more serious it is usually the <b>RUH in Bath</b> or <b>Salisbury District Hospital</b>, with the Minor Injury Unit in Trowbridge closer to hand. If your relative is on a ward now, in Warminster, Bath or Salisbury, we can come and assess them there, so care is ready for the day they get home rather than the week after.",
    },
    community: {
      headline: "Warminster is on our doorstep",
      body: "The Care Professionals who cover Warminster live in Westbury and Trowbridge, just up the A350, and Warminster is somewhere they shop, walk and know well rather than a patch they drive out to. We already look after families here and in the villages around, the number is growing, and the same regular faces come each visit.<br><br>Dementia touches many of the families we support, and Warminster is well served. <b>Beyond Dementia</b>, the Wiltshire charity our team raised money for earlier this year, is based in the town and runs a memory group at Christ Church on Tuesday afternoons. There is a monthly memory café at the Lakeside Community Centre too. If your relative would enjoy either, we can take them along and stay. The same goes for a coffee by the lake at the <b>Pleasure Grounds</b>, a look round the shops, or a drive out towards <b>Cley Hill</b> on a clear afternoon.<br><br>Warminster is a garrison town, so many of the older people here have an Army background, or a partner who did. We take our lead from you on how you like things done.",
    },
    funding: {
      headline: "Paying for care in Warminster",
      body: "Warminster is in Wiltshire, so if you are asking for help with the cost it is <b>Wiltshire Council</b> you will be dealing with. We look after clients funded by the council, we accept Direct Payments, and we are happy to invoice the council directly.<br><br>We also publish our rates rather than asking you to ring for a number. Visiting care is from £36 an hour and live-in care from £1,550 a week, with no travel or call-out charge. The rate is the same in town as it is out at Codford or Maiden Bradley.<br><br>If you or your partner served, it is worth asking the council how a war pension is treated in the financial assessment. <b>SSAFA</b> and the <b>Royal British Legion</b> both help with that paperwork, and we can point you to the right person.",
    },
    faqs: [
      { q: "How quickly can care start in Warminster?",
        a: "We can usually carry out the free assessment the same day you call, and have care in place within 48 hours. If it is more urgent than that, say so when you ring and we will tell you honestly what we can do." },
      { q: "Do you cover the villages around Warminster?",
        a: "Yes. Sutton Veny, Heytesbury, Codford, Crockerton, Longbridge Deverill, Corsley, Horningsham, Bishopstrow, Norton Bavant and Maiden Bradley, and the lanes between them. There is no extra charge for any of them, and no travel or call-out fee." },
      { q: "Are your carers local to Warminster?",
        a: "Warminster is one of our newer towns, and the Care Professionals who cover it live in Westbury and Trowbridge, a few minutes up the A350. You will have a small regular team who know your routine, and you will meet them before care starts." },
      { q: "Can you help someone coming out of hospital in Bath, Salisbury or Warminster?",
        a: "Yes. Where it helps, we will come and assess on the ward, whether that is the RUH, Salisbury District Hospital or the community hospital on The Avenue, so care is arranged before discharge day rather than after it." },
    ],
  },
  {
    // Corsham added 7 Oct 2026 (seventh town; Jamie wants to grow here). Copy
    // written from public local sources (NHS GP listings, Beyond Dementia's
    // group page), not client stories. The carers who cover Corsham are based
    // in Melksham, so the page says that rather than claiming a Corsham team.
    // The testimonial is a genuine review (also on /personal-care); swap in a
    // Corsham family's words as soon as we have one.
    slug: "corsham",
    name: "Corsham",
    title: "Home Care in Corsham | CQC Outstanding | Otter Homecare",
    description: "Home care in Corsham, Box and the villages around, rated Outstanding overall by the CQC. Visiting care, dementia support and live-in care. Call 01225 690022.",
    h1: "Outstanding home care in Corsham",
    intro: "Corsham is a few miles up the road from Melksham, where several of our Care Professionals live. We provide warm, professional home care across Corsham, Box and the villages around, from a friendly daily visit to full live-in support, so your loved ones can stay safe and independent in the home they love.",
    locHeadline: "Care from people who know Corsham",
    locBody: "The Care Professionals who look after our Corsham families are based in Melksham, about four miles away, and our Trowbridge office is twenty minutes down the road. We plan Corsham visits as a run of their own, so the same familiar faces come each time and nobody is squeezed in between calls somewhere else. We cover the town and the villages around it, from <b>Box</b> and <b>Rudloe</b> to <b>Neston</b>, <b>Gastard</b> and <b>Lacock</b>.",
    photo: "/img/town-corsham.jpg",
    chips: ["Box","Rudloe","Pickwick","Neston","Gastard","Easton","Lacock","Biddestone","Colerne"],
    cardBlurb: "Our newest town. Care across Corsham and the villages from Box to Lacock and Biddestone.",
    testimonial: { quote: "Everyone I have seen has gone the extra mile and for me at this extremely difficult stage of his quickly diminishing control it has been a God send. I cannot recommend them highly enough.", author: "J W", role: "Wife of Client" },

    localCare: {
      headline: "Working with your GP and the hospital",
      body: "Most people in Corsham are registered with <b>The Porch Surgery</b> on Beechfield Road, and in Box with <b>Box Surgery</b> on London Road. Whichever is yours, we speak to the surgery and to the district nurses directly, so you aren't left carrying messages between people who ought to be talking to each other.<br><br>For anything serious it is usually the <b>RUH in Bath</b>, with the Minor Injury Unit at <b>Chippenham Community Hospital</b> closer to hand. If your relative is on a ward now, we can come and assess them there, so care is ready for the day they get home rather than the week after.",
    },
    community: {
      headline: "Getting out and about in Corsham",
      body: "Good care isn't only what happens indoors. We can go with your relative to the shops on the <b>High Street</b>, for a coffee in town, or out to <b>Lacock</b> on a fine afternoon, and stay with them while they're there.<br><br>Dementia touches many of the families we support. <b>Beyond Dementia</b>, the Wiltshire charity our team raised money for earlier this year, runs the <b>Corsham Memory Shed</b> on Wednesday afternoons at the Pockeridge and Potley Community Centre, where people with dementia work on practical projects alongside a carer. There is also a memory café in Chippenham for families from Corsham and Melksham. If your relative would enjoy either, we can take them along.",
    },
    funding: {
      headline: "Paying for care in Corsham",
      body: "Corsham is in Wiltshire, so if you are asking for help with the cost it is <b>Wiltshire Council</b> you will be dealing with. We look after clients funded by the council, we accept Direct Payments, and we are happy to invoice the council directly.<br><br>We also publish our rates rather than asking you to ring for a number. Visiting care is from £36 an hour and live-in care from £1,550 a week, with no travel or call-out charge. The rate is the same in town as it is out at Box or Biddestone.",
    },
    faqs: [
      { q: "How quickly can care start in Corsham?",
        a: "We can usually carry out the free assessment the same day you call, and have care in place within 48 hours. If it is more urgent than that, say so when you ring and we will tell you honestly what we can do." },
      { q: "Do you cover the villages around Corsham?",
        a: "Yes. Box, Rudloe, Pickwick, Neston, Gastard, Easton, Lacock, Biddestone and Colerne, and the lanes between them. There is no extra charge for any of them, and no travel or call-out fee." },
      { q: "Are your carers local to Corsham?",
        a: "Corsham is the newest of our towns, and the Care Professionals who cover it live in Melksham, about four miles away. You will have a small regular team who know your routine, and you will meet them before care starts." },
      { q: "Can you help someone coming out of the RUH in Bath?",
        a: "Yes, and it is something we do often. Where it helps, we will come and assess on the ward so that care is arranged before discharge day rather than after it." },
    ],
  },
];

// The "How we can help" cards (identical across towns).
// Needs only — no live-in here. Live-in is a delivery model, not a need, and
// mixing it in made it read as a rival to personal care; it now leads the
// three-rung support block further down each town page instead. Mirrors the
// homepage grid (21 Aug 2026).
export const helpCards = [
  { href: "/personal-care",  img: "/img/haircut.jpg", title: "Personal Care",     blurb: "Washing, dressing, medication and everyday routines, always with dignity." },
  { href: "/companionship",  img: "/img/rm-sunday.png",  title: "Companionship",     blurb: "Friendly visits and good company that keep loneliness at bay." },
  { href: "/dementia",       img: "/img/rm-horses.jpeg",  title: "Dementia Care",     blurb: "Patient, familiar support that keeps someone safe at home, and themselves." },
  { href: "/conditions",     img: "/img/visiting-care.jpg",     title: "Specialist Support",blurb: "Stroke recovery, frailty, end-of-life and other conditions." },
];
