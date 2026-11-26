import { Book } from './Book.js';

export class EBook extends Book {
  _isDownloadable;

  constructor(title, pages, isAvailable, isDownloadable) {
    super(title, pages, isAvailable);
    this.isDownloadable = isDownloadable;
  }

  get isDownloadable() {
    return this._isDownloadable;
  }

  set isDownloadable(value) {
    if (typeof value !== 'boolean') {
      throw new Error('isDownloadable должен быть true или false');
    }
    this._isDownloadable = value;
  }

  show() {
    super.show();
    console.log(`Можно скачать: ${this.isDownloadable}`);
  }

  lend() {
    this.isAvailable = false;
  }

  static clone(ebook) {
    return new EBook(ebook.title, ebook.pages, ebook.isAvailable, ebook.isDownloadable);
  }
}