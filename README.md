# Item Piles: ACKS

[Русский](#русский) | [English](#english)

## Русский

Локальный companion-модуль для Foundry Virtual Tabletop 14, который добавляет
поддержку системы Adventurer Conqueror King System 14.0.1 в Item Piles 3.3.3.

Модуль использует официальный API интеграций Item Piles и не изменяет файлы
основного модуля. Поэтому Item Piles можно обновлять независимо.

## Что поддерживается

- Перетаскивание предметов из инвентаря персонажа на сцену.
- Создание Item Pile на месте сброса.
- Подбор предметов из Item Pile обратно в инвентарь персонажа.
- Количество для ACKS-предметов типа `item` через `system.quantity.value`.
- Оружие и броня как отдельные, нескладываемые записи.
- Цена предмета через `system.cost`.

Заклинания, способности, языки, деньги и bundles скрыты из интерфейса добычи.
У ACKS-документов `money` используется другой путь количества
(`system.quantity`), который нельзя безопасно совместить с единым путём
количества Item Piles. Денежную интеграцию лучше добавлять отдельным этапом.

## Установка

1. Убедитесь, что установлены и активны `Item Piles` 3.3.3, `socketlib` и
   `lib-wrapper`.
2. Поместите папку `item-piles-acks` в каталог `Data/modules` Foundry VTT.
3. Запустите мир ACKS 14.0.1 и включите модули `Item Piles` и
   `Item Piles: ACKS`.
4. Для игрока назначьте персонажа (User Configuration → Player Character),
   чтобы Item Piles понимал, в чей инвентарь подбирать добычу.

## Использование

Перетащите строку предмета с листа персонажа на свободное место сцены. Item
Piles создаст токен добычи. Откройте его и заберите предмет выбранным
персонажем. Точные жесты и диалоги зависят от настроек Item Piles в мире.

## Совместимость

- Foundry VTT: 14 (проверяемая сборка манифеста — 14.360)
- ACKS: 14.0.1
- Item Piles: 3.3.3

## Проверка исходников

Из корня модуля:

```powershell
node --check module.js
node --test tests/module.test.mjs
```

---

## English

A companion module for Foundry Virtual Tabletop 14 that adds Adventurer
Conqueror King System 14.0.1 support to Item Piles 3.3.3.

This module uses the official Item Piles integration API and does not modify
the core Item Piles files, so Item Piles can be updated independently.

### Supported features

- Dragging items from a character inventory onto a scene.
- Creating an Item Pile at the drop location.
- Picking items up from an Item Pile into a character inventory.
- ACKS `item` quantities through `system.quantity.value`.
- Weapons and armor as separate, non-stackable entries.
- Item prices through `system.cost`.
- Preservation of ACKS item data, including armor class, weight, description,
  and other system fields.

Spells, abilities, languages, money, and bundles are hidden from the loot
interface. ACKS `money` documents use a different quantity path
(`system.quantity`), which cannot safely share the single Item Piles quantity
path. Currency support should therefore be implemented separately.

### Installation

1. Make sure `Item Piles` 3.3.3, `socketlib`, and `lib-wrapper` are installed
   and enabled.
2. Place the `item-piles-acks` folder in the Foundry VTT `Data/modules`
   directory.
3. Start an ACKS 14.0.1 world and enable both `Item Piles` and
   `Item Piles: ACKS`.
4. Assign a character to each player under User Configuration → Player
   Character. Item Piles uses this assignment to determine which inventory
   receives picked-up loot.

### Usage

Drag an item row from a character sheet onto an empty location on the scene.
Item Piles creates a loot token containing that item.

To pick it up:

1. Place the assigned character token near the loot token.
2. Double-click the loot token.
3. Click `Take` next to an item or `Take All Items` to collect everything.

When a GM opens a pile without an assigned or selected recipient, Item Piles
opens it in owner/editor mode. In that mode the button is labeled `Remove`; it
deletes the entry from the pile instead of transferring it to a character.

The actor named `Default Item Pile` is an intentionally empty base actor used
as a template. Each loot token is unlinked and stores its own contents in its
token data. Do not delete the base actor.

### Compatibility

- Foundry VTT: 14 (manifest verified against build 14.360)
- ACKS: 14.0.1
- Item Piles: 3.3.3

### Source checks

Run from the module root:

```powershell
node --check module.js
node --test tests/module.test.mjs
```
