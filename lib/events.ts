// Every event we photograph, grouped. Used by the Services section and the booking form.
export const EVENT_GROUPS: { title: string; items: string[] }[] = [
  {
    title: 'Weddings',
    items: ['Nikah', 'Hindu Wedding', 'Sikh Anand Karaj', 'Christian / Church Wedding', 'Civil / Courthouse Wedding', 'Interfaith Wedding', 'Destination Wedding', 'Walima', 'Reception'],
  },
  {
    title: 'Before the wedding',
    items: ['Engagement', 'Roka / Mangni', 'Mehndi', 'Haldi', 'Sangeet', 'Dholki', 'Mayun', 'Garba / Raas', 'Baraat', 'Bridal Shower'],
  },
  {
    title: 'Family & life',
    items: ['Baby Shower', 'Gender Reveal', 'Aqiqah', 'Birthday', 'Anniversary', 'Graduation', 'Maternity Shoot', 'Family Portraits'],
  },
  {
    title: 'Festivals & faith',
    items: ['Eid', 'Ramadan Iftar', 'Diwali', 'Holi', 'Navratri', 'Vaisakhi', 'Christmas', 'Lunar New Year'],
  },
  {
    title: 'And more',
    items: ['Corporate Events', 'Community & Cultural Events', 'Couple Portraits'],
  },
];

/** Shorter list of chips for the booking form. */
export const FORM_EVENTS: { title: string; items: string[] }[] = [
  { title: 'Wedding', items: ['Nikah', 'Hindu Wedding', 'Sikh Wedding', 'Church Wedding', 'Civil Wedding', 'Reception / Walima'] },
  { title: 'Pre-wedding', items: ['Engagement', 'Mehndi', 'Haldi', 'Sangeet', 'Baraat', 'Dholki / Mayun'] },
  { title: 'Celebrations', items: ['Baby Shower', 'Gender Reveal', 'Aqiqah', 'Birthday', 'Anniversary', 'Graduation'] },
  { title: 'Festivals & more', items: ['Eid', 'Diwali', 'Holi', 'Navratri / Garba', 'Corporate Event', 'Other'] },
];
