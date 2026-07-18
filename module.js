const MODULE_ID = "item-piles-acks";
const SUPPORTED_SYSTEM_ID = "acks";
const SUPPORTED_SYSTEM_VERSION = "14.0.1";

/**
 * Build a fresh Item Piles profile for ACKS.
 *
 * ACKS has a quantity field only on generic `item` documents. Weapons and
 * armor are individual inventory entries, so they must be explicitly marked
 * as unstackable to prevent Item Piles from writing an invalid quantity path.
 */
function getAcksIntegrationData() {
  return {
    VERSION: "1.0.0",

    ACTOR_CLASS_TYPE: "character",
    ITEM_CLASS_LOOT_TYPE: "item",
    ITEM_CLASS_WEAPON_TYPE: "weapon",
    ITEM_CLASS_EQUIPMENT_TYPE: "armor",

    ITEM_QUANTITY_ATTRIBUTE: "system.quantity.value",
    ITEM_PRICE_ATTRIBUTE: "system.cost",

    // These ACKS document types are character features, nested bundles, or
    // money records with a different quantity schema. They are not ordinary
    // floor loot and are hidden from the Item Piles inventory.
    ITEM_FILTERS: [
      {
        path: "type",
        filters: "spell, ability, language, money, bundle"
      }
    ],

    ITEM_SIMILARITIES: [
      "name",
      "type",
      "system.subtype",
      "system.cost",
      "system.weight6"
    ],

    UNSTACKABLE_ITEM_TYPES: [
      "weapon",
      "armor",
      "spell",
      "ability",
      "language",
      "money",
      "bundle"
    ],

    PILE_DEFAULTS: {},
    TOKEN_FLAG_DEFAULTS: {},
    CURRENCIES: [],
    SECONDARY_CURRENCIES: [],
    VAULT_STYLES: []
  };
}

Hooks.once("item-piles-ready", async () => {
  if (game.system.id !== SUPPORTED_SYSTEM_ID) return;

  const api = game.itempiles?.API;
  if (typeof api?.addSystemIntegration !== "function") {
    const message = "Item Piles: ACKS could not find the Item Piles integration API.";
    console.error(`${MODULE_ID} | ${message}`);
    ui.notifications?.error(message);
    return;
  }

  try {
    await api.addSystemIntegration(
      getAcksIntegrationData(),
      SUPPORTED_SYSTEM_VERSION
    );
    console.info(
      `${MODULE_ID} | Registered ACKS ${SUPPORTED_SYSTEM_VERSION} integration.`
    );
  } catch (error) {
    const message = "Item Piles: ACKS failed to register its system integration.";
    console.error(`${MODULE_ID} | ${message}`, error);
    ui.notifications?.error(message);
  }
});
