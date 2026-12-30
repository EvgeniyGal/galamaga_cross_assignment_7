import moment from 'moment';
import 'moment/locale/uk';

moment.locale('uk');

/** Форматує ISO-дату замовлення для списку історії. */
export function formatOrderDate(isoDate: string): string {
  return moment(isoDate).format('DD.MM.YYYY');
}
