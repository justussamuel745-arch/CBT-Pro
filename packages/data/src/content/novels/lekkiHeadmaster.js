import { LEKKI_NOTES } from './lekkiHeadmaster.notes.js'

/* Everything the novel page shows, as data. The character guide and chapter notes come from
   lekkiHeadmaster.notes.js; the text below is the overview, facts and themes. */
export const lekkiHeadmaster = {
  slug: 'the-lekki-headmaster',
  title: 'The Lekki Headmaster',
  author: 'Kabir Alabi Garba',
  tagline: 'Characters, chapter-by-chapter notes, themes and key takeaways.',
  metaTitle: 'The Lekki Headmaster by Kabir Alabi Garba: Study Notes',
  metaDescription:
    'Study notes on The Lekki Headmaster by Kabir Alabi Garba: a guide to the characters, chapter-by-chapter notes, themes and key takeaways.',
  practiceId: 'LEKKI001',

  facts: [
    { label: 'Author', value: 'Kabir Alabi Garba' },
    { label: 'Setting', value: 'Stardom Schools, Lekki, Lagos' },
    { label: 'Central character', value: 'Mr. Bepo Adewale, the principal' },
    { label: 'Chapters', value: '12' },
  ],

  about: [
    'The Lekki Headmaster is a novel by Kabir Alabi Garba, set in Stardom Schools, an elite private school in Lekki, Lagos. It follows the principal, Mr. Bepo Adewale, a respected teacher whom his students call "Principo". The story opens on a morning when he breaks down in tears at the school assembly, and the chapters that follow explain why.',
    'Behind the mystery is a question many Nigerian families face: should someone who loves his work leave the country for a better-paid life abroad? Bepo\'s wife, Seri, and their daughters are already in London, and the pull to join them runs through the whole book. Along the way, the novel looks at how schools are run, the lives of teachers, rituals and corruption, quarrels between parents, and the places and history of Nigeria.',
    'These notes give you a guide to the characters, a detailed account of each chapter and the key takeaways at the end of every chapter. Read a chapter first, then use its notes to check what you understood and its takeaways to test what you remember.',
  ],

  themes: [
    {
      title: 'Migration and the "better life" abroad',
      text: 'Chapters 2 to 4 follow Bepo as he prepares to relocate and gathers migration tales: success stories, cautionary ones and visa troubles. In Chapter 9 he describes modern japa as a new kind of slavery.',
    },
    {
      title: 'Passion and purpose over money',
      text: 'Bepo loves Stardom and its students. The novel argues that real fulfilment is found not in geography but in purpose.',
    },
    {
      title: 'Education as a mission and as a business',
      text: 'The Managing Director runs Stardom as a business with strict standards, while Bepo treats teaching as a calling. The staff cooperative dispute in Chapter 5 and the grammar row in Chapter 6 show the tension between the two.',
    },
    {
      title: 'Corruption and ritualism',
      text: 'In Chapter 7, Bepo refuses to take part in rituals at two schools where he worked. Years later, a television report exposes one of the men involved as a ritual murderer.',
    },
    {
      title: 'Family pressure and inherited quarrels',
      text: 'Seri and the children press Bepo to join them in London. The Ignatius and Ladele families (Chapter 4) and the families of Banky and Tosh (Chapter 8) show how disputes between adults spill over onto children.',
    },
    {
      title: 'Teachers, justice and injustice',
      text: 'Mr. Fafore is nearly sacked over a sentence that is actually correct (Chapter 6), and Mr. Audu stands for the overworked and underpaid Nigerian teacher.',
    },
    {
      title: 'Nigeria\'s land, history and people',
      text: 'Stardom\'s excursions in Chapter 9 take students to waterfalls, festivals, companies and Badagry, linking the story to Nigeria\'s geography and to the history of the slave trade.',
    },
  ],

  studyTips: [
    { title: 'Know each character by their role', desc: 'Questions often ask what a character represents or does. Use the symbols list in the character guide to remember each one.' },
    { title: 'Link themes to events', desc: 'For every theme, be able to name one scene that shows it, and the chapter where it happens.' },
    { title: 'Learn the key takeaways', desc: 'Each chapter ends with a short list of takeaways. They are the quickest way to revise the plot.' },
    { title: 'Practise with questions', desc: 'After reading a chapter, try questions on it to find the details you missed.' },
  ],

  // Chapters from the book that do not have notes yet (shown as "Soon" in the contents)
  upcomingChapters: [
    { number: 10, title: 'Passport Pains' },
    { number: 11, title: 'Point of No Return' },
    { number: 12, title: 'Dawn' },
  ],

  characters: LEKKI_NOTES.characters,
  chapters: LEKKI_NOTES.chapters,
}
