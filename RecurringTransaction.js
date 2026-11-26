import { Transaction } from './Transaction.js';

export class RecurringTransaction extends Transaction {
  constructor(description, amount, intervalDays, isCompleted = false) {
    super(description, amount, isCompleted);
    this.intervalDays = intervalDays;
  }

  get intervalDays() {
    return this._intervalDays;
  }

  set intervalDays(value) {
    if (!Number.isInteger(value) || value <= 0) {
      throw new RangeError('Интервал должен быть целым положительным числом (дней)');
    }
    this._intervalDays = value;
  }

  execute() {
    if (this.isCompleted) {
      console.warn(`Автоплатёж «${this.description}» отменён - списание невозможно`);
      return false;
    }

    console.log(`Автоплатёж «${this.description}» выполнен: списано ${this.amount}, следующее списание через ${this.intervalDays} дн., статус не изменился`);
    return true;
  }

  static clone(transaction) {
    if (!(transaction instanceof RecurringTransaction)) {
      throw new TypeError('RecurringTransaction.clone() ожидает экземпляр RecurringTransaction');
    }

    return new RecurringTransaction(
      transaction.description,
      transaction.amount,
      transaction.intervalDays,
      transaction.isCompleted,
    );
  }
}