import { EBook } from './EBook.js';

const books = [
  new EBook('Мастер и Маргарита', 480, true, true),
  new EBook('Война и мир', 1300, false, false),
];

books.forEach((book) => book.show());