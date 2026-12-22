
const fs = require("fs/promises");
const path = require("path");

const MENU_PATH = path.join(__dirname, "../data/menuItems.json");

async function readJsonArray(filePath) {
    try {
        const raw = await fs.readFile(filePath, "utf8");
        return raw.trim() ? JSON.parse(raw) : [];
    } catch (err) {
        if (err.code === "ENOENT") return [];
        throw err;
    }
}

async function buildPricedItems(restaurantId, requestedItems) {
    if (!Array.isArray(requestedItems) || requestedItems.length === 0) {
        const err = new Error("Order must contain at least one item");
        err.statusCode = 400;
        throw err;
    }

    const menuItems = await readJsonArray(MENU_PATH);
    const pricedItems = [];
    let totalAmount = 0;

    for (const reqItem of requestedItems) {
        const qty = reqItem.quantity;

        if (!Number.isInteger(qty) || qty <= 0) {
            const err = new Error("Quantity must be a positive integer");
            err.statusCode = 400;
            throw err;
        }

        const menuItem = menuItems.find(
            (m) => m.itemId === reqItem.itemId
        );

        if (!menuItem || menuItem.restaurantId !== restaurantId) {
            const err = new Error("Menu item not found");
            err.statusCode = 404;
            throw err;
        }

        if (menuItem.availability !== true) {
            const err = new Error("Menu item is unavailable");
            err.statusCode = 400;
            throw err;
        }

        pricedItems.push({
            itemId: menuItem.itemId,
            quantity: qty,
            price: menuItem.price
        });

        totalAmount += menuItem.price * qty;
    }

    return { pricedItems, totalAmount };
}

module.exports = { readJsonArray, buildPricedItems };
