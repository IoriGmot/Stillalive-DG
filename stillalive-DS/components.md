# Компоненты

Исходники на [странице DS](https://www.figma.com/design/w1VT0XWhqWnPDurfvB9tRx/Stillalive-drawing-gallery?node-id=1-72). В таблицах указаны имена свойств и вариантов из Figma. Суффикс `#…` в имени свойства — часть ключа Figma.

## [Header](https://www.figma.com/design/w1VT0XWhqWnPDurfvB9tRx/Stillalive-drawing-gallery?node-id=24-933)

| Свойство | Тип | По умолчанию | Значения |
| --- | --- | --- | --- |
| `Property 1` | VARIANT | `min-842` | `min-842`, `base` |

- [Property 1=min-842](https://www.figma.com/design/w1VT0XWhqWnPDurfvB9tRx/Stillalive-drawing-gallery?node-id=65-745)
- [Property 1=base](https://www.figma.com/design/w1VT0XWhqWnPDurfvB9tRx/Stillalive-drawing-gallery?node-id=41-728)

## [Footer](https://www.figma.com/design/w1VT0XWhqWnPDurfvB9tRx/Stillalive-drawing-gallery?node-id=41-963)

| Свойство | Тип | По умолчанию | Значения |
| --- | --- | --- | --- |
| `Breakpoints` | VARIANT | `min-1024` | `min-1024`, `base` |

- [Breakpoints=min-1024](https://www.figma.com/design/w1VT0XWhqWnPDurfvB9tRx/Stillalive-drawing-gallery?node-id=30-773)
- [Breakpoints=base](https://www.figma.com/design/w1VT0XWhqWnPDurfvB9tRx/Stillalive-drawing-gallery?node-id=41-964)

## [Viewer](https://www.figma.com/design/w1VT0XWhqWnPDurfvB9tRx/Stillalive-drawing-gallery?node-id=19-1141)

При открытии работы используется Fit to height. Десктоп: высота вьюпорта минус высоты хедера, строки фильтров и резерв под видимую верхушку плиток с отступом (62 px в макете). Мобильный: при открытии шапка скрыта, при начале прокрутки вниз сразу возвращается. Высоту подбираем так, чтобы сверху была видна часть плиток под вьювером. Fit to width вписывает изображение по ширине, включая исходники уже области просмотра. Колесо прокручивает страницу; Ctrl + колесо и pinch меняют масштаб, селектор показывает текущий процент. До высоты исходника вьювер растёт и сдвигает плитку вниз. Сверх исходной высоты вьювер фиксируется на ней, изображение перемещается внутри. Правило ограничения высоты действует и для Fit to width.

| Свойство | Тип | По умолчанию | Значения |
| --- | --- | --- | --- |
| `slot#19:4` | SLOT | — | — |



## [Filter-button](https://www.figma.com/design/w1VT0XWhqWnPDurfvB9tRx/Stillalive-drawing-gallery?node-id=4-30)

Кнопка фильтра. State задаёт интерактивное состояние. Controll=None — без шеврона, Closed — меню закрыто, Open — меню открыто.

| Свойство | Тип | По умолчанию | Значения |
| --- | --- | --- | --- |
| `Text#9:0` | TEXT | `Фильтр` | — |
| `State` | VARIANT | `Default` | `Default`, `Hover`, `Toggled`, `Active` |
| `Controll` | VARIANT | `None` | `None`, `Closed`, `Open` |

- [State=Default, Controll=None](https://www.figma.com/design/w1VT0XWhqWnPDurfvB9tRx/Stillalive-drawing-gallery?node-id=4-27)
- [State=Hover, Controll=None](https://www.figma.com/design/w1VT0XWhqWnPDurfvB9tRx/Stillalive-drawing-gallery?node-id=4-29)
- [State=Active, Controll=None](https://www.figma.com/design/w1VT0XWhqWnPDurfvB9tRx/Stillalive-drawing-gallery?node-id=4-26)
- [State=Toggled, Controll=None](https://www.figma.com/design/w1VT0XWhqWnPDurfvB9tRx/Stillalive-drawing-gallery?node-id=4-21)
- [State=Default, Controll=Closed](https://www.figma.com/design/w1VT0XWhqWnPDurfvB9tRx/Stillalive-drawing-gallery?node-id=9-1055)
- [State=Hover, Controll=Closed](https://www.figma.com/design/w1VT0XWhqWnPDurfvB9tRx/Stillalive-drawing-gallery?node-id=9-1059)
- [State=Active, Controll=Closed](https://www.figma.com/design/w1VT0XWhqWnPDurfvB9tRx/Stillalive-drawing-gallery?node-id=9-1063)
- [State=Toggled, Controll=Closed](https://www.figma.com/design/w1VT0XWhqWnPDurfvB9tRx/Stillalive-drawing-gallery?node-id=9-1067)
- [State=Default, Controll=Open](https://www.figma.com/design/w1VT0XWhqWnPDurfvB9tRx/Stillalive-drawing-gallery?node-id=13-1759)
- [State=Hover, Controll=Open](https://www.figma.com/design/w1VT0XWhqWnPDurfvB9tRx/Stillalive-drawing-gallery?node-id=13-1764)
- [State=Active, Controll=Open](https://www.figma.com/design/w1VT0XWhqWnPDurfvB9tRx/Stillalive-drawing-gallery?node-id=13-1769)
- [State=Toggled, Controll=Open](https://www.figma.com/design/w1VT0XWhqWnPDurfvB9tRx/Stillalive-drawing-gallery?node-id=13-1774)

## [Filter](https://www.figma.com/design/w1VT0XWhqWnPDurfvB9tRx/Stillalive-drawing-gallery?node-id=10-1098)

| Свойство | Тип | По умолчанию | Значения |
| --- | --- | --- | --- |
| `Show layers#10:6` | BOOLEAN | `false` | — |
| `Fits` | VARIANT | `All` | `All`, `>3`, `<3` |

- [Fits=All](https://www.figma.com/design/w1VT0XWhqWnPDurfvB9tRx/Stillalive-drawing-gallery?node-id=4-3)
- [Fits=>3](https://www.figma.com/design/w1VT0XWhqWnPDurfvB9tRx/Stillalive-drawing-gallery?node-id=10-1099)
- [Fits=<3](https://www.figma.com/design/w1VT0XWhqWnPDurfvB9tRx/Stillalive-drawing-gallery?node-id=10-1153)

## [DropdownListItem](https://www.figma.com/design/w1VT0XWhqWnPDurfvB9tRx/Stillalive-drawing-gallery?node-id=13-333)

Centered menu row. TextListItem sets the label. Long labels wrap and the row grows from a minimum height of 52 px.

| Свойство | Тип | По умолчанию | Значения |
| --- | --- | --- | --- |
| `TextListItem#1295:0` | TEXT | `List item` | — |
| `State` | VARIANT | `Default` | `Default`, `Hover`, `ActivePressed` |

- [State=Default](https://www.figma.com/design/w1VT0XWhqWnPDurfvB9tRx/Stillalive-drawing-gallery?node-id=13-339)
- [State=Hover](https://www.figma.com/design/w1VT0XWhqWnPDurfvB9tRx/Stillalive-drawing-gallery?node-id=13-349)
- [State=ActivePressed](https://www.figma.com/design/w1VT0XWhqWnPDurfvB9tRx/Stillalive-drawing-gallery?node-id=13-359)

## [ButtonIcon](https://www.figma.com/design/w1VT0XWhqWnPDurfvB9tRx/Stillalive-drawing-gallery?node-id=18-704)

| Свойство | Тип | По умолчанию | Значения |
| --- | --- | --- | --- |
| `Icon#18:0` | INSTANCE_SWAP | `18:781` | — |
| `State` | VARIANT | `Default` | `Default`, `Hover`, `ActivePressed` |

- [State=Default](https://www.figma.com/design/w1VT0XWhqWnPDurfvB9tRx/Stillalive-drawing-gallery?node-id=18-705)
- [State=Hover](https://www.figma.com/design/w1VT0XWhqWnPDurfvB9tRx/Stillalive-drawing-gallery?node-id=18-709)
- [State=ActivePressed](https://www.figma.com/design/w1VT0XWhqWnPDurfvB9tRx/Stillalive-drawing-gallery?node-id=18-711)

## [ListMenu](https://www.figma.com/design/w1VT0XWhqWnPDurfvB9tRx/Stillalive-drawing-gallery?node-id=18-1019)

| Свойство | Тип | По умолчанию | Значения |
| --- | --- | --- | --- |
| `Platform` | VARIANT | `ListMenu-mob-fullscreen` | `ListMenu-mob-fullscreen`, `ListMenu-web-dropdown` |

- [Platform=ListMenu-mob-fullscreen](https://www.figma.com/design/w1VT0XWhqWnPDurfvB9tRx/Stillalive-drawing-gallery?node-id=18-1018)
- [Platform=ListMenu-web-dropdown](https://www.figma.com/design/w1VT0XWhqWnPDurfvB9tRx/Stillalive-drawing-gallery?node-id=18-1017)

## [Selector](https://www.figma.com/design/w1VT0XWhqWnPDurfvB9tRx/Stillalive-drawing-gallery?node-id=19-1123)

| Свойство | Тип | По умолчанию | Значения |
| --- | --- | --- | --- |
| `Text#25:0` | TEXT | `100%` | — |
| `Property 1` | VARIANT | `Default` | `Default`, `Hover`, `ActivePressed` |

- [Property 1=Default](https://www.figma.com/design/w1VT0XWhqWnPDurfvB9tRx/Stillalive-drawing-gallery?node-id=19-1122)
- [Property 1=Hover](https://www.figma.com/design/w1VT0XWhqWnPDurfvB9tRx/Stillalive-drawing-gallery?node-id=19-1124)
- [Property 1=ActivePressed](https://www.figma.com/design/w1VT0XWhqWnPDurfvB9tRx/Stillalive-drawing-gallery?node-id=19-1129)

## [Scroll](https://www.figma.com/design/w1VT0XWhqWnPDurfvB9tRx/Stillalive-drawing-gallery?node-id=19-1182)

| Свойство | Тип | По умолчанию | Значения |
| --- | --- | --- | --- |
| `Scroll` | VARIANT | `X` | `Y`, `X` |
| `State` | VARIANT | `Default` | `Default`, `Hover`, `ActivePressed` |

- [Scroll=X, State=Default](https://www.figma.com/design/w1VT0XWhqWnPDurfvB9tRx/Stillalive-drawing-gallery?node-id=19-1183)
- [Scroll=Y, State=Default](https://www.figma.com/design/w1VT0XWhqWnPDurfvB9tRx/Stillalive-drawing-gallery?node-id=19-1185)
- [Scroll=X, State=Hover](https://www.figma.com/design/w1VT0XWhqWnPDurfvB9tRx/Stillalive-drawing-gallery?node-id=19-1187)
- [Scroll=Y, State=Hover](https://www.figma.com/design/w1VT0XWhqWnPDurfvB9tRx/Stillalive-drawing-gallery?node-id=19-1191)
- [Scroll=X, State=ActivePressed](https://www.figma.com/design/w1VT0XWhqWnPDurfvB9tRx/Stillalive-drawing-gallery?node-id=19-1189)
- [Scroll=Y, State=ActivePressed](https://www.figma.com/design/w1VT0XWhqWnPDurfvB9tRx/Stillalive-drawing-gallery?node-id=19-1193)

## [Button](https://www.figma.com/design/w1VT0XWhqWnPDurfvB9tRx/Stillalive-drawing-gallery?node-id=25-699)

| Свойство | Тип | По умолчанию | Значения |
| --- | --- | --- | --- |
| `Property 1` | VARIANT | `Default` | `Default`, `Hover`, `ActivePressed` |

- [Property 1=Default](https://www.figma.com/design/w1VT0XWhqWnPDurfvB9tRx/Stillalive-drawing-gallery?node-id=25-698)
- [Property 1=Hover](https://www.figma.com/design/w1VT0XWhqWnPDurfvB9tRx/Stillalive-drawing-gallery?node-id=25-697)
- [Property 1=ActivePressed](https://www.figma.com/design/w1VT0XWhqWnPDurfvB9tRx/Stillalive-drawing-gallery?node-id=25-696)

Первая реализация для ревью в Storybook — [Button](../src/components/button.js). `createButton` принимает подпись `label` и обработчик `onClick`. Нативная кнопка поддерживает клавиатуру. Состояния Hover и ActivePressed следуют за указателем и нажатием, фокус виден при навигации с клавиатуры. Минимальная высота 48 px, скругление 2 px, стиль текста `Control/Label`. В Storybook есть исходная подпись и пример «Контакты».

## Реализации для ревью в Storybook

| Компонент | Реализация | Что проверяем |
| --- | --- | --- |
| Header | [header.js](../src/components/header.js) | Компактная шапка на 320, 768 и 841 px, широкая на 842 и 1920 px, ширина кнопки до 506 px в компактном варианте |
| Footer | [footer.js](../src/components/footer.js) | Переход на 1024 px, перенос текста и ссылки на Telegram |
| Filter-button | [controls.js](../src/components/controls.js) | Наведение, нажатие, выбранное состояние и три положения шеврона из Figma |
| Filter | [filter.js](../src/components/filter.js) | `All`, `>3`, `<3`, выбор категории и закрытие списка с возвратом фокуса |
| DropdownListItem | [controls.js](../src/components/controls.js) | Состояния нативной кнопки и перенос длинной подписи |
| ButtonIcon | [controls.js](../src/components/controls.js) | Кнопка 48 × 48 px, замена иконки и доступное имя |
| ListMenu | [list-menu.js](../src/components/list-menu.js) | Десктопный список 240 px и мобильный список с прокруткой и кнопкой закрытия |
| Selector | [controls.js](../src/components/controls.js) | Подпись, шеврон и взаимодействие со списком в изолированной истории |
| Scroll | [controls.js](../src/components/controls.js) | Оси X и Y, состояние при наведении и перетаскивании, управление клавиатурой |

Ширина Header и Footer определяется контейнером. Формат `Filter` передаётся явно через `fits`, порядок и подписи категорий — через `items`. У `Selector` состояние раскрытия задаёт потребитель, а `Scroll` передаёт значение от 0 до 100 через `onInput`.

## Применение в WIP

- На [макете 768 px](https://www.figma.com/design/w1VT0XWhqWnPDurfvB9tRx/Stillalive-drawing-gallery?node-id=10-1335) стоит компактный Header. Кнопка «Контакты» центрирована и ограничена шириной 506 px через [экземпляр кнопки в исходнике](https://www.figma.com/design/w1VT0XWhqWnPDurfvB9tRx/Stillalive-drawing-gallery?node-id=41-742).
- В [макете 1921](https://www.figma.com/design/w1VT0XWhqWnPDurfvB9tRx/Stillalive-drawing-gallery?node-id=1-112) и [макете 1922](https://www.figma.com/design/w1VT0XWhqWnPDurfvB9tRx/Stillalive-drawing-gallery?node-id=1-191) стоит актуальный широкий Header высотой 141 px.
- Широкий Header `min-842` применяется при ширине контейнера от 842 px. На границе между логотипом и кнопкой остаётся 5 px, по краям — по 24 px. При меньшей ширине используется компактный `base`. [Образец Figma на 842 px](https://www.figma.com/design/w1VT0XWhqWnPDurfvB9tRx/Stillalive-drawing-gallery?node-id=98-538)
- `DropdownListItem` переносит длинный текст и растёт от 52 px. Все три состояния проверены в меню шириной 240 и 318 px.
- Все десять категорий в `Filter / Fits=All` собраны из `Filter-button`, включая «Процесски».

Иконки и исходные изображения перечислены в [Assets](assets.md).
