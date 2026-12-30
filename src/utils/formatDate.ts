import dayjs from 'dayjs';
import 'dayjs/locale/uk';

dayjs.locale('uk');

/** Форматує ISO-дату замовлення для списку історії. */
export function formatOrderDate(isoDate: string): string {
  return dayjs(isoDate).format('DD.MM.YYYY');
}
