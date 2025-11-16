var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
define(["require", "exports", "@wayward/game/game/item/IItem", "@wayward/game/game/item/ItemDescriptions", "@wayward/game/mod/Mod"], function (require, exports, IItem_1, ItemDescriptions_1, Mod_1) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    var Bags;
    (function (Bags) {
        Bags[Bags["Bag"] = 0] = "Bag";
        Bags[Bags["Backpack"] = 1] = "Backpack";
    })(Bags || (Bags = {}));
    ;
    const bagsItemTypes = {
        [0]: IItem_1.ItemType.SmallBag,
        [1]: IItem_1.ItemType.Backpack,
    };
    const weightCapacities = {
        [0]: 300,
        [1]: 700,
    };
    class LargerBags extends Mod_1.default {
        constructor() {
            super(...arguments);
            this.vanillaItems = new Map();
        }
        onLoad() {
            for (const [bagKey, newCapacity] of Object.entries(weightCapacities)) {
                const bag = Number(bagKey);
                const itemType = bagsItemTypes[bag];
                const itemDescription = ItemDescriptions_1.itemDescriptions[itemType];
                if (itemDescription && !this.vanillaItems.has(itemType)) {
                    this.vanillaItems.set(itemType, { ...itemDescription });
                    itemDescription.weightCapacity = newCapacity;
                }
            }
        }
        onUnload() {
            for (const [itemType, originalItem] of this.vanillaItems) {
                ItemDescriptions_1.itemDescriptions[itemType] = originalItem;
            }
        }
    }
    exports.default = LargerBags;
    __decorate([
        Mod_1.default.instance()
    ], LargerBags, "INSTANCE", void 0);
});
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiTW9kLmpzIiwic291cmNlUm9vdCI6IiIsInNvdXJjZXMiOlsiLi4vc3JjL01vZC50cyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiOzs7Ozs7Ozs7SUFLQSxJQUFXLElBR1Y7SUFIRCxXQUFXLElBQUk7UUFDWCw2QkFBRyxDQUFBO1FBQ0gsdUNBQVEsQ0FBQTtJQUNaLENBQUMsRUFIVSxJQUFJLEtBQUosSUFBSSxRQUdkO0lBQUEsQ0FBQztJQUdGLE1BQU0sYUFBYSxHQUEyQjtRQUMxQyxHQUFVLEVBQUUsZ0JBQVEsQ0FBQyxRQUFRO1FBQzdCLEdBQWUsRUFBRSxnQkFBUSxDQUFDLFFBQVE7S0FDckMsQ0FBQztJQUdGLE1BQU0sZ0JBQWdCLEdBQWtDO1FBQ3BELEdBQVUsRUFBRSxHQUFHO1FBQ2YsR0FBZSxFQUFFLEdBQUc7S0FDdkIsQ0FBQztJQUVGLE1BQXFCLFVBQVcsU0FBUSxhQUFHO1FBQTNDOztZQU1ZLGlCQUFZLEdBQW9DLElBQUksR0FBRyxFQUFFLENBQUM7UUF1QnRFLENBQUM7UUFyQm1CLE1BQU07WUFFbEIsS0FBSyxNQUFNLENBQUMsTUFBTSxFQUFFLFdBQVcsQ0FBQyxJQUFJLE1BQU0sQ0FBQyxPQUFPLENBQUMsZ0JBQWdCLENBQUMsRUFBRSxDQUFDO2dCQUNuRSxNQUFNLEdBQUcsR0FBRyxNQUFNLENBQUMsTUFBTSxDQUFTLENBQUM7Z0JBR25DLE1BQU0sUUFBUSxHQUFHLGFBQWEsQ0FBQyxHQUFHLENBQUMsQ0FBQztnQkFDcEMsTUFBTSxlQUFlLEdBQUcsbUNBQWdCLENBQUMsUUFBUSxDQUFDLENBQUM7Z0JBQ25ELElBQUksZUFBZSxJQUFJLENBQUMsSUFBSSxDQUFDLFlBQVksQ0FBQyxHQUFHLENBQUMsUUFBUSxDQUFDLEVBQUUsQ0FBQztvQkFDdEQsSUFBSSxDQUFDLFlBQVksQ0FBQyxHQUFHLENBQUMsUUFBUSxFQUFFLEVBQUUsR0FBRyxlQUFlLEVBQUUsQ0FBQyxDQUFDO29CQUN4RCxlQUFlLENBQUMsY0FBYyxHQUFHLFdBQVcsQ0FBQztnQkFDakQsQ0FBQztZQUNMLENBQUM7UUFDTCxDQUFDO1FBRWUsUUFBUTtZQUVwQixLQUFLLE1BQU0sQ0FBQyxRQUFRLEVBQUUsWUFBWSxDQUFDLElBQUksSUFBSSxDQUFDLFlBQVksRUFBRSxDQUFDO2dCQUN2RCxtQ0FBZ0IsQ0FBQyxRQUFRLENBQUMsR0FBRyxZQUFZLENBQUM7WUFDOUMsQ0FBQztRQUNMLENBQUM7S0FDSjtJQTdCRCw2QkE2QkM7SUExQjBCO1FBRHRCLGFBQUcsQ0FBQyxRQUFRLEVBQWM7c0NBQ2lCIn0=