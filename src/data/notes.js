export const defaultSections = [
  {
    id: 'sec-1',
    title: 'Section 1',
    collapsed: false,
    notes: [
      {
        id: 'note-1',
        icon: '🧪',
        title: 'Organic Chemistry',
        excerpt:
          "Reviewing alkene addition reactions. Focus on Markovnikov's rule and anti-Markovnikov adj...",
        body: null, // null = plain note; see usabilityNote fallback below
      },
      {
        id: 'note-2',
        icon: '💻',
        title: 'Computer Systems',
        excerpt:
          'Notes on cache hierarchy and memory locality. Need to practice more problems on...',
        body: null,
      },
    ],
  },
]

export const usabilityNote = {
  title: 'Usability testing',
  sections: [
    {
      heading: 'What is usability testing?',
      body: 'A method used to evaluate a product by testing it on real users, observing their behavior, and identifying pain points.',
    },
    {
      heading: 'Why would we use usability testing?',
      bullets: [
        '<strong>Important:</strong> Users actually use the interface during a usability test.',
        'Identify where users struggle with the interface.',
        'Test designs before development.',
      ],
    },
    {
      heading: 'Verification',
      body: 'Usability testing can be used for verification of usability-related requirements.',
    },
  ],
}