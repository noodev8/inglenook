/**
 * Real, public reviews of the Inglenook, quoted from Google and Tripadvisor.
 * Quotes are the reviewers' own words; "…" marks where a longer review has been
 * trimmed, and only obvious typos have been corrected.
 * Reviewers are shown by first name and initial only.
 *
 * Ratings were checked on 18 December 2026. Update them here from time to time.
 */

export type ReviewSource = 'Google' | 'Tripadvisor' | 'Facebook'

export interface Review {
  quote: string
  name: string
  source: ReviewSource
  when: string
  /** Used to pick themed quotes for particular pages */
  tags?: Array<'food' | 'dogs' | 'bikers' | 'value' | 'staff' | 'buffet' | 'community' | 'veggie'>
}

export const ratings: Array<{ source: ReviewSource; score: number; count: number; url: string }> = [
  {
    source: 'Google',
    score: 4.7,
    count: 482,
    url: 'https://www.google.com/search?q=Inglenook+cafe+Welshpool+reviews',
  },
  {
    source: 'Facebook',
    score: 4.9,
    count: 47,
    url: 'https://www.facebook.com/profile.php?id=100057378402485&sk=reviews',
  },
  {
    source: 'Tripadvisor',
    score: 4.5,
    count: 76,
    url: 'https://www.tripadvisor.co.uk/Restaurant_Review-g552069-d17437567-Reviews-Inglenook_Cafe-Welshpool_Powys_Wales.html',
  },
]

export const reviews: Review[] = [
  {
    quote:
      'This cafe is 10 out of 10 every time and ticks all the boxes. Never been disappointed… an excellent menu with a huge, all day offering and the quality is simply outstanding.',
    name: 'Stuart',
    source: 'Tripadvisor',
    when: 'Sept 2026',
    tags: ['food', 'value'],
  },
  {
    quote:
      'Dog friendly is important for us and they excelled. Water for our dog and a free sausage chopped up and in its own bowl. So thoughtful!',
    name: 'John S.',
    source: 'Tripadvisor',
    when: 'Apr 2026',
    tags: ['dogs', 'staff'],
  },
  {
    quote:
      'Corey and his team are absolute legends. They provided dinner on our Children in Need event, cooking 48 delicious meals to extremely grateful crew members.',
    name: 'James W.',
    source: 'Google',
    when: 'Nov 2026',
    tags: ['community'],
  },
  {
    quote:
      'The mighty breakfast is not to be trifled with! Very tasty and very filling!… Well worth popping in!',
    name: 'Steven H.',
    source: 'Google',
    when: 'Oct 2026',
    tags: ['food'],
  },
  {
    quote:
      'Really friendly welcome, lovely atmosphere and just the sort of place you want to find when you’re out on the bike.',
    name: 'Chris T.',
    source: 'Google',
    when: 'Sept 2026',
    tags: ['bikers'],
  },
  {
    quote:
      'I had the Inglenook cafe prepare a buffet for a leaving party lunch. It was excellent. An abundance of good quality food, delivered in plenty of time with a smile… Catered to our vegans as well',
    name: 'Susanna L.',
    source: 'Google',
    when: 'Oct 2026',
    tags: ['buffet'],
  },
  {
    quote:
      'As a vegetarian, I really appreciated that they listed the type of vegetarian food used… My girlfriend said that the jacket potato was ‘one of the best she’d ever had’.',
    name: 'Sarah C.',
    source: 'Google',
    when: 'Oct 2026',
    tags: ['veggie', 'food'],
  },
  {
    quote:
      'Even though it wasn’t on the menu, the staff were incredibly friendly, accommodating, and happy to make it for me… It’s rare to find people who go the extra mile to make their customers happy.',
    name: 'Pawel B.',
    source: 'Google',
    when: 'Oct 2026',
    tags: ['staff'],
  },
  {
    quote:
      'Excellent lunch today. Well cooked and plentiful including a free sausage for our young and very fussy JRT.',
    name: 'Malcolm W.',
    source: 'Tripadvisor',
    when: 'May 2026',
    tags: ['dogs', 'food'],
  },
  {
    quote: 'Lovely staff, toasted tea cake and a brew for £3.50 that’s a bargain!!! We had CAKE too they were delicious.',
    name: 'Tina I.',
    source: 'Google',
    when: 'June 2026',
    tags: ['value', 'bikers'],
  },
  {
    quote:
      'The staff and locals give this cafe a great vibe… The food is certainly plentiful, very tasty and fantastic value.',
    name: 'John S.',
    source: 'Tripadvisor',
    when: 'Apr 2026',
    tags: ['value'],
  },
  {
    quote: 'Friendly staff. Coped with dairy allergy no problem. Two good breakfasts. Coffee excellent. Tea too.',
    name: 'Keith C.',
    source: 'Tripadvisor',
    when: 'Sept 2026',
    tags: ['food', 'staff'],
  },
]

export const reviewsTagged = (tag: NonNullable<Review['tags']>[number]) =>
  reviews.filter((r) => r.tags?.includes(tag))
