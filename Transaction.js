export class Transaction {
  constructor(description, amount, isCompleted = false) {
    this.description = description;
    this.amount = amount;
    this.isCompleted = isCompleted;
  }

  get description() {
    return this._description;
  }

  set description(value) {
    if (typeof value !== 'string' || value.trim() === '') {
      throw new TypeError('Описание транзакции должно быть непустой строкой');
    }
    this._description = value.trim();
  }

  get amount() {
    return this._amount;
  }

  set amount(value) {
    if (!Number.isFinite(value) || value <= 0) {
      throw new RangeError('Сумма должна быть положительным числом');
    }
    this._amount = value;
  }

  get isCompleted() {
    return this._isCompleted;
  }

  set isCompleted(value) {
    if (typeof value !== 'boolean') {
      throw new TypeError('Статус транзакции задаётся значением true или false');
    }
    this._isCompleted = value;
  }

  show() {
    const fields = Object.fromEntries(
      Object.entries(this)
        .filter(([key]) => key.startsWith('_'))
        .map(([key, value]) => [key.slice(1), value]),
    );

    console.log(this.constructor.name, fields);
  }

  delete() {
    for (const key of Object.keys(this)) {
      delete this[key];
    }

    Object.setPrototypeOf(this, null);
    Object.freeze(this);
  }

  copy() {
    return this;
  }

  execute() {
    if (this.isCompleted) {
      console.warn(`Транзакция «${this.description}» уже завершена - повторное выполнение невозможно`);
      return false;
    }

    this.#markCompleted();
    console.log(`Транзакция «${this.description}» на сумму ${this.amount} выполнена и завершена`);
    return true;
  }

  #markCompleted() {
    this.isCompleted = true;
  }

  static clone(transaction) {
    if (!(transaction instanceof Transaction)) {
      throw new TypeError('Transaction.clone() ожидает экземпляр Transaction');
    }

    return new Transaction(transaction.description, transaction.amount, transaction.isCompleted);
  }
}