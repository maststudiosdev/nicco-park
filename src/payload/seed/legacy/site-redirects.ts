/**
 * The rest of the old niccoparks.com (WordPress) addresses, from its Rank Math
 * sitemaps (20 Dec 2026), sent to the closest page on this site. The company
 * pages are in corporate.ts → legacyRedirects.
 */
const to = (target: string, note: string) => (from: string) => ({ from, to: target, note })

const groups: [string[], ReturnType<typeof to>][] = [
  [['/tickets-packages', '/booking', '/ticket-booking', '/online-ticket-senior-citizen'], to('/en/book', 'Old ticket page')],
  [['/offers'], to('/en/offers', 'Old offers page')],
  [['/park-hours-calendar'], to('/en/plan#status', 'Old park hours page')],
  [['/park-map'], to('/en/plan#map', 'Old park map page (QR codes in the park point here)')],
  [['/faq'], to('/en/plan#faq', 'Old FAQ page')],
  [['/food'], to('/en/plan#food', 'Old food page')],
  [['/facilities'], to('/en/plan#rules', 'Old facilities page')],
  [['/transportation', '/location', '/bus-service', '/contact-us'], to('/en/plan#reach', 'Old location / contact page')],
  [['/snow-park'], to('/en/worlds/snow-park', 'Old Snow Park page')],
  [['/wet-o-wild-water-park'], to('/en/worlds/wet-o-wild', 'Old Wet-O-Wild page')],
  [['/nicco-super-bowl', '/nsb-holiday-list'], to('/en/worlds/super-bowl', 'Old Super Bowl page')],
  [['/family-rides', '/thrill-rides', '/kids-ride'], to('/en/worlds/dry-park', 'Old rides page')],
  [['/amusement-park', '/park-attractions', '/shows-attractions', '/main-parks'], to('/en/worlds', 'Old attractions page')],
  [['/promotional-events', '/disneyland-calling', '/sit-and-draw-with-sheroo', '/mens-knockout-bowling-championship'], to('/en/whats-on', 'Old event page')],
  [['/event-booking-calendar', '/branding-with-us', '/best-group-outing-destinations', '/rentals'], to('/en/groups', 'Old groups / venue page')],
  [['/safety'], to('/en/rules-regulations', 'Old safety page (it had no text)')],
  [['/careers-2'], to('/en/about', 'Old careers page')],
  [['/thank-you', '/wpwbot-mobile-app', '/sitemap', '/testimonials', '/feedback', '/nivo2'], to('/en', 'Old page with no equivalent')],
  [['/blog'], to('/en/journal', 'Old blog')],
  ...['/privacy-policy', '/terms-conditions', '/cancellation-refund', '/rules-regulations', '/snow-park-terms-and-conditions'].map(
    (path): [string[], ReturnType<typeof to>] => [[path], to(`/en${path}`, 'Old legal page')],
  ),
  [
    [
      '/summer-tips-to-keep-children-healthy-fun-fresh-and-full-of-energy',
      '/experience-the-magic-of-new-year-celebration-in-kolkata',
      '/best-places-to-visit-in-kolkata-during-winter',
      '/educational-trips-at-nicco-park-learning-through-fun',
      '/best-places-to-visit-in-kolkata',
      '/a-food-lovers-guide-to-kolkata-top-culinary-destinations-you-must-visit',
      '/beat-the-summer-heat-at-nicco-parks-water-world',
      '/summer-care-for-children-hydration-tips-and-water-fun-at-best-water-park-in-kolkata',
      '/best-way-to-celebrate-friendship-day-in-kolkata-a-fun-filled-day-at-nicco-park',
      '/why-nicco-park-is-the-best-place-to-celebrate-this-independence-month',
      '/celebrate-this-festive-season-with-exciting-offers-at-nicco-park',
      '/make-your-durga-puja-celebration-memorable-with-a-fun-filled-visit-to-nicco-park',
    ],
    to('/en/journal', 'Old blog post'),
  ],
  [
    [
      '/best-small-party-venues-in-kolkata-to-celebrate-intimate-gatherings',
      '/best-group-outing-destinations-in-kolkata',
      '/rain-proof-celebrations-the-perfect-indoor-venues-in-kolkata',
      '/corporate-parties-team-outings-october-is-the-time-to-celebrate-at-nicco-park',
      '/planning-a-winter-wedding-in-kolkata-book-your-dream-venue-at-nicco-park-today',
      '/why-nicco-park-is-a-top-choice-for-event-venues-in-kolkata',
    ],
    to('/en/groups', 'Old blog post about venues and groups'),
  ],
]

export const siteRedirects: { from: string; to: string; note: string }[] = groups.flatMap(([froms, make]) => froms.map(make))
