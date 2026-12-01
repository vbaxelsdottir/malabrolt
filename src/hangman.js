export const alphabet = [...'aábdðeéfghiíjklmnoóprstuúvxyýþæö'];
export const maxMisses = 6;
export function getGameState(word, guesses) {
  const letters = [...word.toLocaleLowerCase('is').normalize('NFC')].filter(c => alphabet.includes(c));
  const misses = guesses.filter(c => !letters.includes(c));
  return { misses, won: letters.every(c => guesses.includes(c)), lost: misses.length >= maxMisses };
}
