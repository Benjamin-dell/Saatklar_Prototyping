export const plantCategories = ['Gemüse', 'Kräuter', 'Obst', 'Beeren', 'Früchte'] as const;

export const categoryEmoji: Record<typeof plantCategories[number], string> = {
  Gemüse: '🥕',
  Kräuter: '🌿',
  Obst: '🍎',
  Beeren: '🫐',
  Früchte: '🍇'
};

const berries = new Set([
  'erdbeere', 'monatserdbeere', 'himbeere', 'brombeere', 'heidelbeere', 'johannisbeere-rot',
  'johannisbeere-schwarz', 'stachelbeere', 'jostabeere', 'aronia', 'holunder',
  'saskatoonbeere', 'preiselbeere', 'taybeere', 'maibeere'
]);
const otherFruit = new Set(['traube', 'kiwi', 'mini-kiwi', 'feige', 'haselnuss']);

export function plantCategory(category: unknown, slug?: string) {
  if (category === 'Obst und Beeren' || category === 'Obst') {
    if (slug && berries.has(slug)) return 'Beeren';
    if (slug && otherFruit.has(slug)) return 'Früchte';
    return 'Obst';
  }
  return typeof category === 'string' ? category : '';
}
