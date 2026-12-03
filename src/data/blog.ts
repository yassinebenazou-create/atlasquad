import { moroccoTravelPosts } from './morocco-travel-posts';

﻿export type BlogPost = {
  slug: string;
  title: string;
  category: 'Quad Biking' | 'Camel Rides' | 'Desert & Palmeraie' | 'Marrakech Travel Tips';
  publishedAt: string;
  readTime: string;
  excerpt: string;
  lead?: string;
  cover: string;
  coverAlt: string;
  takeaways: string[];
  sections: Array<{
    heading: string;
    paragraphs: string[];
    image: string;
    imageAlt: string;
    additionalImages?: Array<{ src: string; alt: string }>;
  }>;
  relatedSlugs: string[];
  booking: 'quad' | 'camel' | 'both' | 'balloon';
};

export const blogPosts: BlogPost[] = [
  {
    slug: 'quad-biking-vs-camel-ride-marrakech',
    title: 'Quad Biking vs. Camel Ride in Marrakech: Which Should You Choose?',
    category: 'Desert & Palmeraie',
    publishedAt: '2026-12-03',
    readTime: '6 min read',
    excerpt: 'Compare two memorable ways to explore the Palmeraie and find the pace that fits your Marrakech day.',
    cover: '/images/activities/quad-sunset-group.webp',
    coverAlt: 'Quad riders celebrating together at sunset in Marrakech Palmeraie',
    takeaways: ['Choose a quad for a guided off-road ride and a faster pace.', 'Choose a camel ride for a slower way to take in the palm grove.', 'You can ask about a combined outing if you want both experiences.'],
    sections: [
      { heading: 'Two different ways to see the Palmeraie', paragraphs: ['The Marrakech Palmeraie is the setting for both activities, but the experience feels quite different. A quad tour follows a guide along open and palm-lined tracks, while a camel ride moves at an unhurried pace through the grove.', 'Think about the kind of outing you want: active and hands-on, or calm and scenic. The right choice is the one that suits your group and the rest of your day.'], image: '/images/activities/quad-group-trail.webp', imageAlt: 'Guests posing beside quad bikes during a Marrakech Palmeraie outing' },
      { heading: 'When a quad tour is a good fit', paragraphs: ['A quad bike tour is a good option if you want to ride rather than simply travel through the landscape. The listed one-hour activity includes a guide, a safety orientation, helmet and goggles. Ask the team about current rider requirements and transport before choosing a date.', 'If you have not ridden before, mention that when you enquire so the team can explain the current route and arrangements.'], image: '/images/activities/quad-group-sandy-trail.webp', imageAlt: 'Quad riders following one another along a sandy trail outside Marrakech' },
      { heading: 'When a camel ride may suit you better', paragraphs: ['A camel ride offers a slower outing through the palm grove. It can be a comfortable way to share the scenery and take photos along the way. Ask about the departure time, what to wear and any arrangements for children in your group.', 'There is also a combined quad and camel experience listed by Atlas Quad. Contact the team to confirm the current schedule and details.'], image: '/images/tours/camel.webp', imageAlt: 'Traveler riding a decorated camel with a local guide in Morocco' },
    ],
    relatedSlugs: ['best-time-quad-tour-marrakech', 'camel-ride-marrakech-palmeraie-guide', 'what-to-wear-palmeraie-adventure'],
    booking: 'both',
  },
  {
    slug: 'best-time-quad-tour-marrakech',
    title: 'Best Time of Day for a Desert Quad Tour in Marrakech',
    category: 'Quad Biking',
    publishedAt: '2026-12-02',
    readTime: '5 min read',
    excerpt: 'Morning and late-day rides each have their own feel. Here is what to consider before requesting a time.',
    cover: '/images/activities/quad-dusk-riders.webp',
    coverAlt: 'Quad tour group riding along a sandy trail in Marrakech at dusk',
    takeaways: ['Ask which departure times are available on your date.', 'Consider the season, temperature and your plans before or after the ride.', 'Sunset views depend on the route, timing and conditions on the day.'],
    sections: [
      { heading: 'Morning rides', paragraphs: ['An earlier outing can fit well before the rest of a busy Marrakech itinerary. It also leaves the afternoon open for the medina or a slower lunch. Ask the team what pickup and departure times are available for your date.', 'Temperature and daylight vary through the year, so check the forecast close to your visit and confirm practical details with the operator.'], image: '/images/activities/quad-rider-blue.webp', imageAlt: 'Quad rider crossing a sunlit trail near Marrakech' },
      { heading: 'Late afternoon and sunset', paragraphs: ['Later light can add warm color to the palm grove and make for memorable photos. The exact light and route depend on the date and current tour schedule, so ask whether a late departure is available rather than assuming it is included.', 'Bring a little extra time around the activity if you have other plans. The team can confirm the current pickup and return arrangements.'], image: '/images/activities/quad-sunset-group.webp', imageAlt: 'Quad tour group gathered among palms at sunset in Marrakech' },
      { heading: 'Choose a time that works for your day', paragraphs: ['There is no single best departure for every traveler. Consider your energy, the season, transportation and whether you prefer cooler morning light or the atmosphere of late afternoon.', 'The one-hour Palmeraie quad activity is listed for all levels. Contact Atlas Quad to check the schedule and current requirements for your preferred date.'], image: '/images/activities/quad-solo-trail.webp', imageAlt: 'Quad rider following an open trail near Marrakech' },
    ],
    relatedSlugs: ['quad-biking-vs-camel-ride-marrakech', 'what-to-wear-palmeraie-adventure', 'first-quad-ride-marrakech'],
    booking: 'quad',
  },
  {
    slug: 'what-to-wear-palmeraie-adventure',
    title: 'What to Wear and Bring for Your Marrakech Palmeraie Adventure',
    category: 'Marrakech Travel Tips',
    publishedAt: '2026-12-01',
    readTime: '4 min read',
    excerpt: 'A practical packing list for a quad or camel outing, from comfortable clothes to sun protection.',
    cover: '/images/activities/quad-group-trail.webp',
    coverAlt: 'Guests wearing helmets during a quad biking outing in Marrakech Palmeraie',
    takeaways: ['Wear comfortable clothes that can handle dust.', 'Choose closed-toe shoes for a quad outing.', 'Ask the operator what safety gear and transport are included.'],
    sections: [
      { heading: 'Clothes for a dusty trail', paragraphs: ['Wear clothes you can move in and do not mind getting dusty. Long sleeves and trousers can help cover skin from sun and dust. A light layer is useful when the morning or evening feels cooler.', 'Choose closed-toe shoes for quad biking, and avoid loose accessories that could get in the way. For a camel ride, comfortable trousers can make it easier to sit for the journey.'], image: '/images/activities/quad-rider-pink.webp', imageAlt: 'Quad rider wearing protective gear on a sandy Palmeraie trail' },
      { heading: 'Sun and personal essentials', paragraphs: ['Bring sun protection suited to the season, such as sunscreen, sunglasses and a hat for time before or after the ride. Keep valuables and loose items secure, and use a small bag only if it can be safely stowed.', 'A phone or camera can capture the scenery, but check with your guide before taking it out while riding.'], image: '/images/tours/camel-ride-gallery-2.webp', imageAlt: 'Camel rider in the Marrakech palm grove beneath a clear sky' },
      { heading: 'Confirm what is provided', paragraphs: ['The one-hour quad activity lists a helmet and goggles, a guide and a safety orientation. Inclusions can vary by activity, so check the booking page and confirm the current details with Atlas Quad before you go.', 'If you need transport, have a mobility question or are traveling with children, mention it when you request availability.'], image: '/images/activities/quad-couple-ride.webp', imageAlt: 'Two visitors sharing a quad bike ride in Marrakech Palmeraie' },
    ],
    relatedSlugs: ['first-quad-ride-marrakech', 'camel-ride-marrakech-palmeraie-guide', 'best-time-quad-tour-marrakech'],
    booking: 'both',
  },
  {
    slug: 'camel-ride-marrakech-palmeraie-guide',
    title: 'A First-Timer’s Guide to a Camel Ride in Marrakech Palmeraie',
    category: 'Camel Rides',
    publishedAt: '2026-11-30',
    readTime: '5 min read',
    excerpt: 'What the palm grove setting is like, what to ask before you go and how to plan your camel ride.',
    cover: '/images/tours/camel.webp',
    coverAlt: 'Traveler riding a decorated camel with a local guide in Morocco',
    takeaways: ['The listed camel activity lasts one hour in the Marrakech Palmeraie.', 'Confirm departure times, pickup and current arrangements before booking.', 'Wear comfortable clothes and follow the local guide’s instructions.'],
    sections: [
      { heading: 'What to expect in the Palmeraie', paragraphs: ['The camel ride listed by Atlas Quad takes place in the palm grove area of Marrakech Palmeraie. The one-hour outing offers a slower way to experience the landscape around the city.', 'The landscape and light change through the day. Ask which departure times are available and whether transport is arranged for your location.'], image: '/images/tours/camel-ride-gallery-3.webp', imageAlt: 'Camel caravan moving through Marrakech Palmeraie' },
      { heading: 'A few simple things to plan', paragraphs: ['Wear comfortable clothing and shoes, and bring sun protection suited to the weather. If anyone in your group has questions about mounting, children or accessibility, raise them with the operator before confirming.', 'Follow the guide’s instructions throughout the ride, and keep personal belongings secure.'], image: '/images/tours/camel-ride-gallery-2.webp', imageAlt: 'Traveler riding a camel through the palm grove outside Marrakech' },
      { heading: 'Check the details for your date', paragraphs: ['Departure times and practical arrangements can change. Contact Atlas Quad Palmeraie to confirm availability, pickup, price and any other details for your preferred date.', 'If you would like to add quad biking, ask the team about the combined activity listed on the site.'], image: '/images/tours/quad-camel-gallery-3.webp', imageAlt: 'Quad bike and camel experience among the palms of Marrakech' },
    ],
    relatedSlugs: ['quad-biking-vs-camel-ride-marrakech', 'what-to-wear-palmeraie-adventure', 'best-time-quad-tour-marrakech'],
    booking: 'camel',
  },
  {
    slug: 'first-quad-ride-marrakech',
    title: 'Your First Quad Ride in Marrakech: What to Expect',
    category: 'Quad Biking',
    publishedAt: '2026-11-29',
    readTime: '5 min read',
    excerpt: 'From the safety briefing to the guided trail, get familiar with the steps of a first Palmeraie ride.',
    cover: '/images/activities/quad-rider-pink.webp',
    coverAlt: 'First-time guest riding a quad bike with a helmet in Marrakech',
    takeaways: ['The listed one-hour activity includes a guide and safety orientation.', 'The tour is described as suitable for beginners and experienced riders.', 'Ask about age, licence and rider requirements for your group.'],
    sections: [
      { heading: 'Before you set off', paragraphs: ['Your tour begins with the arrangements confirmed for your booking and a safety orientation. The one-hour activity lists use of a quad bike, helmet and goggles, along with a professional guide.', 'Listen to the guide, ask questions before departure and let the team know if you have not ridden before. Confirm current age and rider requirements directly with the operator.'], image: '/images/activities/quad-rider-blue.webp', imageAlt: 'Quad bike rider wearing a helmet before a guided Marrakech ride' },
      { heading: 'Follow the guide on the trail', paragraphs: ['The activity follows trails in the Marrakech Palmeraie area. Ride at the pace set by your guide, keep the recommended distance from other riders and follow the briefing throughout the outing.', 'You do not need to plan a route yourself: ask the team what the current itinerary and riding conditions are for your date.'], image: '/images/activities/quad-group-sandy-trail.webp', imageAlt: 'Guided quad group riding one behind another on a sandy trail' },
      { heading: 'After the ride', paragraphs: ['Leave time for the pickup and return arrangements listed for your booking, and check the current details before travel. If you are comparing durations, Atlas Quad also lists a two-hour quad tour in the Palmeraie.', 'Contact the team with your date and group size to ask about availability and the latest practical information.'], image: '/images/activities/quad-family-group.webp', imageAlt: 'Quad tour guests posing together after an activity near Marrakech' },
    ],
    relatedSlugs: ['best-time-quad-tour-marrakech', 'what-to-wear-palmeraie-adventure', 'quad-biking-vs-camel-ride-marrakech'],
    booking: 'quad',
  },
  {
    slug: 'marrakech-hot-air-balloon-sunrise-guide',
    title: 'Marrakech Hot Air Balloon: A Sunrise Planning Guide',
    category: 'Marrakech Travel Tips',
    publishedAt: '2026-11-28',
    readTime: '6 min read',
    excerpt: 'What to ask about timing, transfers and weather before adding a sunrise balloon flight to your Marrakech plans.',
    cover: '/images/blog/marrakech-balloon-excursion.webp',
    coverAlt: 'Hot air balloons rising over the landscape near Marrakech',
    takeaways: ['Confirm pickup and the full schedule for your date.', 'Ask the operator how weather affects departures.', 'Leave room in your itinerary for the transfer and return.'],
    sections: [
      { heading: 'Start with the morning schedule', paragraphs: ['A sunrise balloon outing starts early, so confirm the pickup time, transfer details and expected return before arranging the rest of your day. The exact schedule can depend on the operator and your chosen date.', 'If you are staying outside central Marrakech, share your location when you enquire so the team can confirm whether pickup is available.'], image: '/images/blog/marrakech-balloon-sunrise.webp', imageAlt: 'Hot air balloon floating above the Marrakech region at sunrise' },
      { heading: 'Ask how weather affects the flight', paragraphs: ['Balloon flights depend on suitable conditions. Ask the operator how they handle a change or cancellation and whether they will contact you before departure if conditions are not right.', 'Check which services are included and how long the complete outing usually takes, including transport and any time on the ground.'], image: '/images/tours/hot-air-balloon-gallery-1.webp', imageAlt: 'Hot air balloon excursion outside Marrakech in the early morning' },
      { heading: 'Plan the rest of your Marrakech day', paragraphs: ['Keep your plans flexible after an early start and confirm the return time before booking other activities. If you would like to compare the balloon experience with a Palmeraie activity, browse the Atlas Quad tour pages for current options.', 'Contact the team to confirm availability, price and the details for your preferred date.'], image: '/images/tours/hot-air-balloon-gallery-2.webp', imageAlt: 'Balloon travelers watching the sunrise over the landscape near Marrakech' },
    ],
    relatedSlugs: ['what-to-wear-palmeraie-adventure', 'best-time-quad-tour-marrakech', 'marrakech-outdoor-activities-guide'],
    booking: 'balloon',
  },
  {
    slug: 'marrakech-outdoor-activities-guide',
    title: 'Choosing an Outdoor Activity Around Marrakech',
    category: 'Desert & Palmeraie',
    publishedAt: '2026-11-27',
    readTime: '7 min read',
    excerpt: 'Compare the landscapes and pace of a Palmeraie ride with the wider mountain and desert scenery around Marrakech.',
    cover: '/images/blog/atlas-day-trip.webp',
    coverAlt: 'Mountain foothills and a winding road on a day trip from Marrakech',
    takeaways: ['Check the exact location and route before booking.', 'Choose an activity that fits your group and available time.', 'The Atlas Quad quad and camel pages list Palmeraie experiences.'],
    sections: [
      { heading: 'Know where the activity takes place', paragraphs: ['Marrakech is a starting point for outings across different landscapes, but a tour title or photo does not always tell you the exact route. Check the activity page and confirm the meeting point, route and transport with the operator.', 'Atlas Quad lists its quad biking and camel ride activities in the Marrakech Palmeraie. Ask the team if you need pickup or want to confirm the location for a specific booking.'], image: '/images/blog/agafay-rocky-landscape.webp', imageAlt: 'Rocky desert landscape near Marrakech' },
      { heading: 'Match the pace to your day', paragraphs: ['A guided quad outing is an active way to ride through the Palmeraie, while a camel ride gives the outing a slower rhythm. Consider how much time you have, who is traveling with you and what else is already planned.', 'For longer day trips or destinations beyond the Palmeraie, confirm the travel time and services directly with the relevant tour provider.'], image: '/images/blog/agafay-camel-caravan.webp', imageAlt: 'Dry desert terrain near Agafay outside Marrakech' },
      { heading: 'Compare the details before you choose', paragraphs: ['Before you commit, check the duration, current price, included services, pickup arrangements and any participation requirements. These details help you compare options without relying on a single photograph or headline.', 'Browse Atlas Quad’s quad and camel activity pages to see the listed Palmeraie options and ask the team about availability for your date.'], image: '/images/blog/marrakech-day-trip-valley.webp', imageAlt: 'Green valley and hills on an excursion from Marrakech' },
    ],
    relatedSlugs: ['quad-biking-vs-camel-ride-marrakech', 'camel-ride-marrakech-palmeraie-guide', 'marrakech-family-outdoor-activities'],
    booking: 'both',
  },
  {
    slug: 'marrakech-family-outdoor-activities',
    title: 'Planning an Outdoor Marrakech Activity with Family',
    category: 'Marrakech Travel Tips',
    publishedAt: '2026-11-26',
    readTime: '6 min read',
    excerpt: 'A practical checklist for comparing activities, timing and requirements when traveling with children.',
    cover: '/images/blog/atlas-family-excursion.webp',
    coverAlt: 'Mountain scenery near Marrakech on a family excursion',
    takeaways: ['Ask about age and participation requirements before booking.', 'Check pickup, duration and facilities for your group.', 'Confirm current details directly with the activity operator.'],
    sections: [
      { heading: 'Ask about ages and participation', paragraphs: ['Activity requirements can vary by tour. Before choosing a quad or camel outing, tell the operator the ages of the children in your group and ask who can take part, what supervision is expected and whether there are any restrictions.', 'Do not assume that the same rules apply to every activity or provider. Confirm the current requirements for the exact tour you are considering.'], image: '/images/activities/quad-family-group.webp', imageAlt: 'Travelers gathered with quad bikes during a Marrakech activity' },
      { heading: 'Plan around comfort and timing', paragraphs: ['Check how long the activity takes, when it departs and what the pickup arrangements involve. A clear schedule makes it easier to plan meals, rest and the rest of your day.', 'Ask what safety equipment is supplied and what clothing or other items your group should bring.'], image: '/images/tours/camel-ride-gallery-1.webp', imageAlt: 'Visitors taking a camel ride through Marrakech Palmeraie' },
      { heading: 'Confirm the details as a group', paragraphs: ['Share your group size and any needs or questions when you enquire. Ask the operator to confirm the price, availability, transport and participation requirements before you travel to the activity.', 'Atlas Quad lists quad biking and camel riding in the Palmeraie. Contact the team to check whether either option is suitable for your family and chosen date.'], image: '/images/blog/marrakech-day-trip-valley.webp', imageAlt: 'Valley landscape on a day trip in the Marrakech region' },
    ],
    relatedSlugs: ['what-to-wear-palmeraie-adventure', 'marrakech-outdoor-activities-guide', 'quad-biking-vs-camel-ride-marrakech'],
    booking: 'both',
  },
  ...moroccoTravelPosts,
];

export function getBlogPostBySlug(slug: string) {
  return blogPosts.find((post) => post.slug === slug);
}
