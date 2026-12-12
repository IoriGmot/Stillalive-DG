# Ассеты

## Иконки

Исходные компоненты из [секции icons](https://www.figma.com/design/w1VT0XWhqWnPDurfvB9tRx/Stillalive-drawing-gallery?node-id=41-1012).

| Исходник | Размер, px | Применение |
| --- | --- | --- |
| [ChevronDown](https://www.figma.com/design/w1VT0XWhqWnPDurfvB9tRx/Stillalive-drawing-gallery?node-id=9-1081) | 16 × 16 | Закрытый фильтр и Selector |
| [ChevronUP](https://www.figma.com/design/w1VT0XWhqWnPDurfvB9tRx/Stillalive-drawing-gallery?node-id=13-1758) | 16 × 16 | Открытый фильтр |
| [Cross](https://www.figma.com/design/w1VT0XWhqWnPDurfvB9tRx/Stillalive-drawing-gallery?node-id=18-702) | 24 × 24 | Закрытие меню |
| [General](https://www.figma.com/design/w1VT0XWhqWnPDurfvB9tRx/Stillalive-drawing-gallery?node-id=18-781) | 24 × 24 | Иконка ButtonIcon по умолчанию |
| [ArrowNavLeft](https://www.figma.com/design/w1VT0XWhqWnPDurfvB9tRx/Stillalive-drawing-gallery?node-id=19-1047) | 24 × 24 | Возврат из просмотра |
| [ArrowNavUp](https://www.figma.com/design/w1VT0XWhqWnPDurfvB9tRx/Stillalive-drawing-gallery?node-id=19-1046) | 24 × 24 | Прокрутка вверх |

## Графика Header и Footer

| Ассет | Широкий Header | Компактный Header |
| --- | --- | --- |
| Надпись STILLALIVE | [Вектор](https://www.figma.com/design/w1VT0XWhqWnPDurfvB9tRx/Stillalive-drawing-gallery?node-id=65-1463) | [Вектор](https://www.figma.com/design/w1VT0XWhqWnPDurfvB9tRx/Stillalive-drawing-gallery?node-id=65-1617) |
| Знак STILLALIVE | [Вектор](https://www.figma.com/design/w1VT0XWhqWnPDurfvB9tRx/Stillalive-drawing-gallery?node-id=65-1609) | [Вектор](https://www.figma.com/design/w1VT0XWhqWnPDurfvB9tRx/Stillalive-drawing-gallery?node-id=65-1612) |
| Надпись «татуировки» | [Вектор](https://www.figma.com/design/w1VT0XWhqWnPDurfvB9tRx/Stillalive-drawing-gallery?node-id=65-1472) | [Вектор](https://www.figma.com/design/w1VT0XWhqWnPDurfvB9tRx/Stillalive-drawing-gallery?node-id=65-1476) |

Надпись STILLALIVE связана с `text/wordmark-muted` в обоих вариантах. В подписи Footer используются экземпляры Favicon. [Широкий Footer](https://www.figma.com/design/w1VT0XWhqWnPDurfvB9tRx/Stillalive-drawing-gallery?node-id=41-906) · [Компактный Footer](https://www.figma.com/design/w1VT0XWhqWnPDurfvB9tRx/Stillalive-drawing-gallery?node-id=41-972)

Оригинальные SVG для Storybook и компонентов сохранены в [src/assets](../src/assets). Широкая шапка использует составной экспорт, компактная собирается из трёх отдельных векторов. Тёмный шеврон Selector экспортирован из его экземпляра в Figma.

## Изображения галереи

Файлы проекта лежат в [img](../img). Пример раскладки находится в [Masonry на макете 1920 px](https://www.figma.com/design/w1VT0XWhqWnPDurfvB9tRx/Stillalive-drawing-gallery?node-id=1-70). В Viewer изображение помещается в [слот исходного компонента](https://www.figma.com/design/w1VT0XWhqWnPDurfvB9tRx/Stillalive-drawing-gallery?node-id=19-1233).

## Как добавить работу в витрину

1. Загрузите файл в папку `img/`.
2. Добавьте запись в [gallery.json](../img/gallery.json) и сохраните изменения вместе с файлом.

```json
{ "file": "new-drawing.webp", "filters": ["all", "black-and-white", "line-art"] }
```

Имя файла должно совпадать с именем в GitHub, включая регистр, пробелы и расширение. Начните список фильтров с `"all"` и добавьте остальные теги через запятую. Поддерживаемые ключи перечислены в [gallery-filters.js](../src/gallery/gallery-filters.js). «Все работы» включает каждую запись, в том числе старые записи с пустым массивом `filters`. Дополнительное поле `alt` позволяет задать описание изображения.

Сборка проверяет существование файлов, допустимость категорий и отсутствие повторов. Размеры изображений считываются автоматически. Поле `compactOrder` у исходных 19 работ сохраняет порядок мобильного макета Figma. Для новых работ оно не требуется.
