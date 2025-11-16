import { IItemDescription, ItemType } from "@wayward/game/game/item/IItem";
import { itemDescriptions } from "@wayward/game/game/item/ItemDescriptions";
import Mod from "@wayward/game/mod/Mod";

// Bags to be modified with increased weight capacity
const enum Bags {
    Bag,
    Backpack
};

// Mapping of ItemType for each bag type
const bagsItemTypes: Record<Bags, ItemType> = {
    [Bags.Bag]: ItemType.SmallBag,
    [Bags.Backpack]: ItemType.Backpack,
};

// Mapping of new weight capacities for each bag type
const weightCapacities: Partial<Record<Bags, number>> = {
    [Bags.Bag]: 300,
    [Bags.Backpack]: 700,
};

export default class LargerBags extends Mod {

    @Mod.instance<LargerBags>()
    public static readonly INSTANCE: LargerBags;

    // Structure to store the original item description to restore it on unload
    private vanillaItems: Map<ItemType, IItemDescription> = new Map();

    public override onLoad(): void {
        // Iterate through bags defined in weightCapacities
        for (const [bagKey, newCapacity] of Object.entries(weightCapacities)) {
            const bag = Number(bagKey) as Bags;
            
            // Store the original item and adjust the weight capacity
            const itemType = bagsItemTypes[bag];
            const itemDescription = itemDescriptions[itemType];
            if (itemDescription && !this.vanillaItems.has(itemType)) {
                this.vanillaItems.set(itemType, { ...itemDescription });
                itemDescription.weightCapacity = newCapacity;
            }
        }
    }

    public override onUnload(): void {
        // Restore the original item descriptions for items
        for (const [itemType, originalItem] of this.vanillaItems) {
            itemDescriptions[itemType] = originalItem;
        }
    }
}
