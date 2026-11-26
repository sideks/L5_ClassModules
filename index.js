import { RecurringTransaction } from './RecurringTransaction.js';

const transactions = [
  new RecurringTransaction('Подписка на музыкальный сервис', 9.99, 30),
  new RecurringTransaction('Автоплатёж за интернет (отменён)', 15, 30, true),
];

transactions.forEach((transaction) => transaction.show());

const [subscription, internet] = transactions;

console.group('Геттеры и сеттеры');
subscription.amount = 12.5;
console.log('Новая сумма:', subscription.amount);
try {
  subscription.intervalDays = -1;
} catch (error) {
  console.error('Сеттер отклонил значение:', error.message);
}
console.groupEnd();

console.group('copy() и clone()');
const link = subscription.copy();
const twin = RecurringTransaction.clone(subscription);
console.log('copy() === оригинал:', link === subscription);
console.log('clone() === оригинал:', twin === subscription);
console.groupEnd();

console.group('execute(): автоплатёж не завершается');
subscription.execute();
console.log('Завершена после выполнения:', subscription.isCompleted);
internet.execute();
console.groupEnd();

console.group('delete()');
subscription.delete();
console.log('Оригинал после delete():', subscription);
console.log('Ссылка из copy():', link);
console.log('subscription.show:', subscription.show);
twin.show();
console.groupEnd();