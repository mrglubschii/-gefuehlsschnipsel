export const BLACKLIST = [
  'arsch',
  'scheiße',
  'scheisse',
  'fick',
  'ficken',
  'hurensohn',
  'nutte',
  'fotze',
  'wichser',
  'schlampe',
  'missgeburt',
  'drecksau',
  'verpiss',
  'fotzen',
]

export function enthaeltBlacklistedWort(text) {
  const normalisiert = text.toLowerCase()
  return BLACKLIST.some(wort => normalisiert.includes(wort))
}
