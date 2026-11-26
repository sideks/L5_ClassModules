export class Book {
  _title;
  _pages;
  _isAvailable;

  constructor(title, pages, isAvailable) {
    this.title = title;
    this.pages = pages;
    this.isAvailable = isAvailable;
  }

  get title() {
    return this._title;
  }

  set title(value) {
    if (typeof value !== 'string' || value.trim() === '') {
      throw new Error('title должен быть непустой строкой');
    }
    this._title = value;
  }

  get pages() {
    return this._pages;
  }

  set pages(value) {
    if (typeof value !== 'number' || value <= 0) {
      throw new Error('pages должен быть числом больше 0');
    }
    this._pages = value;
  }

  get isAvailable() {
    return this._isAvailable;
  }

  set isAvailable(value) {
    if (typeof value !== 'boolean') {
      throw new Error('isAvailable должен быть true или false');
    }
    this._isAvailable = value;
  }

  show() {
    console.log(`Название: ${this.title}`);
    console.log(`Страниц: ${this.pages}`);
    console.log(`Доступна: ${this.isAvailable}`);
  }

  delete() {
    for (const key of Object.keys(this)) {
      delete this[key];
    }
    Object.setPrototypeOf(this, null);
  }

  copy() {
    return this;
  }

  #markAsUnavailable() {
    this._isAvailable = false;
  }

  lend() {
    this.#markAsUnavailable();
  }

  static clone(book) {
    return new Book(book.title, book.pages, book.isAvailable);
  }
}