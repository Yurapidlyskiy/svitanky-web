// Titles and texts live in the messages under `home.values.items.<id>`. The id is also the
// card's grid area. DOM order = reading order on one column: the four values, then the
// mission and the vision (`accent`: the pale blue card).
export const VALUES = [
  { accent: false, id: 'child' },
  { accent: false, id: 'dignity' },
  { accent: false, id: 'compassion' },
  { accent: false, id: 'responsibility' },
  { accent: true, id: 'mission' },
  { accent: true, id: 'vision' },
] as const;
