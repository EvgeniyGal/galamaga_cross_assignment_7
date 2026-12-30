# СмакAI — Galamaga_cross_assignment_7

Мобільний застосунок рецептів на React Native CLI. Це продовження `Galamaga_cross_assignment_6`: каталог DummyJSON, навігація, Context API для теми та Redux для кошика лишаються. У цій роботі додано анімацію, зменшено зайві ререндери й проаналізовано вагу JS-бандлу.

## Завдання 1. Аналіз застосунку

### Екран / компонент для анімації

**`RecipeCard` у списку на `HomeScreen` і `SearchScreen`.** Картка відкриває деталі одразу, без проміжного стану. Доречно розгортати елемент списку: натискання на стрілку відкриває короткий блок з інгредієнтами. Анімація видима під час взаємодії й не ламає перехід на екран деталей.

### Компонент із частими ререндерами

**`RecipeCard`.** Батьківські екрани оновлюються на кожен символ у пошуку, зміну категорії та завантаження списку. Картка спочатку не була в `React.memo`, а `renderItem` створював нову функцію `onPress`. Через це всі видимі картки перемальовувалися навіть тоді, коли їхні дані не змінилися.

Другий кандидат — **`ShoppingItem`** на `CartScreen`: зміна кількості одного товару перемальовувала всі рядки, бо колбеки створювалися заново. `SearchScreen` також фільтрував рецепти без `useMemo`.

### Великі залежності в `package.json`

Прямі залежності на старті роботи: `react-native`, навігація, `react-native-reanimated`, `react-native-vector-icons`, Redux Toolkit. `moment` і `lodash` серед прямих залежностей не було. Дати в історії замовлень зберігалися готовими рядками. Щоб показати різницю важкої дати-бібліотеки, спочатку підключено `moment`, потім його замінено на `dayjs`.

## Завдання 2. Анімація з Reanimated

У `RecipeCard` додано розгортання деталей через `useSharedValue`, `useAnimatedStyle` і `withTiming`.

- Стрілка `⌄` повертається на 180°.
- Блок з кількістю інгредієнтів і першими продуктами анімує висоту, прозорість і зсув.
- Натискання на саму картку, як і раніше, відкриває екран деталей.

![Картка до розгортання](screenshots/08-animation-collapsed.png)

![Картка після анімації розгортання](screenshots/09-animation-expanded.png)

## Завдання 3. Оптимізація ререндерів

Що зроблено:

- `RecipeCard` і `ShoppingItem` обгорнуті в `React.memo`.
- `useMemo` кешує фільтр рецептів на головній і в пошуку, розмір мініатюри, прев’ю інгредієнтів, суми кошика й вартість рядка.
- `useCallback` стабілізує `onPress`, `renderItem` і колбеки кількості в кошику.
- У slice додано `incrementItem` / `decrementItem`, щоб обробники кошика не залежали від поточного масиву `cart`.
- У `__DEV__` лишаються логи `[render] RecipeCard` і лічильник на екрані пошуку.

Перевірка: на вкладці «Пошук» введено `pizza`.

| Стан | Додаткові рендери `RecipeCard` | Лічильник на екрані |
| --- | --- | --- |
| До `memo` / `useCallback` | 25 | 123 |
| Після оптимізації | 0 | 100 |

### До оптимізації

![Пошук до оптимізації](screenshots/10-rerenders-before-search.png)

![Пошук pizza до оптимізації](screenshots/10-rerenders-before-typing.png)

![Логи ререндерів до оптимізації](screenshots/10-rerenders-before-logs.png)

### Після оптимізації

![Пошук після оптимізації](screenshots/11-rerenders-after-search.png)

![Пошук pizza після оптимізації](screenshots/11-rerenders-after-typing.png)

![Логи ререндерів після оптимізації](screenshots/11-rerenders-after-logs.png)

## Завдання 4. Заміна важкої залежності

Історія замовлень форматує ISO-дати через `formatOrderDate`. Спочатку для цього використано `moment` з локаллю `uk`, зібрано production-бандл Android і зафіксовано розмір. Потім `moment` замінено на `dayjs`.

`source-map-explorer` і `react-native-bundle-visualizer` запускалися на Metro source map. Через indexed-формат `sections` explorer не зміг розкласти більшу частину бандла, тому додатково розібрано source map скриптом `scripts/analyze-bundle.js` і порівняно розмір файлу бандла.

| Показник | moment | dayjs | Різниця |
| --- | --- | --- | --- |
| JS-бандл Android | 5 533 689 байт | 5 383 086 байт | −150 603 байт (−2.7%) |
| Бібліотека дат у бандлі | 114 460 байт | 10 292 байт | −104 168 байт |
| Пакет у `node_modules` | 4 497 001 байт | 681 693 байт | −3 815 308 байт |

![Історія замовлень із датами dayjs](screenshots/13-order-history-dayjs.png)

![Порівняння розміру бандлу](screenshots/14-bundle-analysis.png)

![Підсумок аналізу бандлу](screenshots/12-bundle-comparison.png)

![Результат source-map-explorer](screenshots/15-source-map-explorer.png)

Звіти лежать у `bundle-report/`: `comparison.html`, `bundle-moment.json`, `bundle-dayjs.json`.

## Запуск

Потрібні Node.js 22+, JDK 17 і Android SDK.

```sh
npm install
npm start
```

В іншому терміналі:

```sh
npm run android
```

Аналіз бандлу:

```sh
npm run bundle:android
npm run bundle:analyze
npm run bundle:report
```

Якщо збірка на Windows падає через довгі шляхи, зберіть з коротшого каталогу або задайте короткий `GRADLE_USER_HOME`.
