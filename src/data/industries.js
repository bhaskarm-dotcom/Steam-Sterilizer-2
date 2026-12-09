// The live site lists four categories under "What We Do" on the homepage (icon + name only, no copy, no links).
// Only those names and their existing icons are used; no descriptions were invented.
// Hover/background photos are generic machinery images already in the live site's media library (stock, not JB product photos).
export const industries = [
  { slug: 'food-industry', name: 'Food Industry', liveLabel: 'Food Insustry', icon: '2018_02_salad', photo: '2018_02_food_industry' },
  { slug: 'textile-industry', name: 'Textile Industry', liveLabel: 'Textile Industry', icon: '2018_02_textile', photo: '2018_02_13' },
  { slug: 'fabrication', name: 'Fabrication', liveLabel: 'Fabrication', icon: '2018_02_fabrication', photo: '2018_02_7' },
  { slug: 'chemical-vessel', name: 'Chemical Vessel', liveLabel: 'Chemical Vessal', icon: '2018_02_chemical', photo: '2018_02_19' },
]

// Existing statements on the live site that relate to an industry (verbatim sources noted).
export const industryNotes = {
  'food-industry': [
    'FOOD PROCESSING MACHINERY (home banner)',
    'JB Food Processing Machinery (Vision, MD’s Desk)',
  ],
  'textile-industry': [
    'These are the plants and equipment not useful only in Textile Industry but also help the Government of India in this critical time in saving valuable foreign exchange. (About Us)',
    '…for manufacture of Textile Processing and Woollen Machinery (About Us)',
  ],
}
