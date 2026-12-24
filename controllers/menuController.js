
const {
    readData,
    writeData,
    generateId
} = require("../utils/restaurantMenuFile");

// POST /api/menu-items
const createMenuItem = async (req, res) => {
    try {
        const {
            restaurantId,
            name,
            category,
            price,
            availability
        } = req.body;

        // Validate input
        if (
            typeof restaurantId !== "string" || !restaurantId.trim() ||
            typeof name !== "string" || !name.trim() ||
            typeof category !== "string" || !category.trim() ||
            typeof price !== "number" ||
            !Number.isFinite(price) || price <= 0 ||
            typeof availability !== "boolean"
        ) {
            return res.status(400).json({
                success: false,
                message: "Invalid menu item details",
                data: null
            });
        }

        // Check whether restaurant exists
        const restaurants = await readData("restaurants.json");

        const restaurant = restaurants.find(
            r => r.restaurantId === restaurantId
        );

        if (!restaurant) {
            return res.status(404).json({
                success: false,
                message: "Restaurant not found",
                data: null
            });
        }

        if (restaurant.status !== "Active") {
            return res.status(400).json({
                success: false,
                message: "Restaurant is inactive",
                data: null
            });
        }

        // Read existing menu items
        const menuItems = await readData("menuItems.json");

        const menuItem = {
            itemId: generateId(menuItems, "M", "itemId"),
            restaurantId,
            name: name.trim(),
            category: category.trim(),
            price,
            availability
        };

        menuItems.push(menuItem);

        await writeData("menuItems.json", menuItems);

        return res.status(201).json({
            success: true,
            message: "Menu item created successfully",
            data: menuItem
        });

    } catch (error) {
        console.error(error);

        return res.status(500).json({
            success: false,
            message: "Failed to create menu item",
            data: null
        });
    }
};


// GET /api/menu-items
const getMenuItems = async (req, res) => {
    try {
        let menuItems = await readData("menuItems.json");

        const { restaurantId, category } = req.query;

        // Filter by restaurant ID
        if (restaurantId) {
            menuItems = menuItems.filter(
                item => item.restaurantId === restaurantId
            );
        }

        // Filter by category
        if (category) {
            menuItems = menuItems.filter(
                item =>
                    item.category.toLowerCase() ===
                    category.toLowerCase()
            );
        }

        // Return only available items
        menuItems = menuItems.filter(
            item => item.availability === true
        );

        return res.status(200).json({
            success: true,
            message: "Menu items retrieved successfully",
            data: menuItems
        });

    } catch (error) {
        console.error(error);

        return res.status(500).json({
            success: false,
            message: "Failed to retrieve menu items",
            data: null
        });
    }
};


// PUT /api/menu-items/:id
const updateMenuItem = async (req, res) => {
    try {
        const menuItems = await readData("menuItems.json");

        const index = menuItems.findIndex(
            item => item.itemId === req.params.id
        );

        if (index === -1) {
            return res.status(404).json({
                success: false,
                message: "Menu item not found",
                data: null
            });
        }

        const allowedFields = [
            "name",
            "category",
            "price",
            "availability"
        ];

        const updates = req.body;
        const keys = Object.keys(updates);

        if (
            keys.length === 0 ||
            keys.some(key => !allowedFields.includes(key))
        ) {
            return res.status(400).json({
                success: false,
                message: "Invalid update fields",
                data: null
            });
        }

        if (
            updates.name !== undefined &&
            (typeof updates.name !== "string" ||
             !updates.name.trim())
        ) {
            return res.status(400).json({
                success: false,
                message: "Name must be a non-empty string",
                data: null
            });
        }

        if (
            updates.category !== undefined &&
            (typeof updates.category !== "string" ||
             !updates.category.trim())
        ) {
            return res.status(400).json({
                success: false,
                message: "Category must be a non-empty string",
                data: null
            });
        }

        if (
            updates.price !== undefined &&
            (typeof updates.price !== "number" ||
             !Number.isFinite(updates.price) ||
             updates.price <= 0)
        ) {
            return res.status(400).json({
                success: false,
                message: "Price must be a positive number",
                data: null
            });
        }

        if (
            updates.availability !== undefined &&
            typeof updates.availability !== "boolean"
        ) {
            return res.status(400).json({
                success: false,
                message: "Availability must be true or false",
                data: null
            });
        }

        menuItems[index] = {
            ...menuItems[index],
            ...updates,
            name: updates.name !== undefined
                ? updates.name.trim()
                : menuItems[index].name,
            category: updates.category !== undefined
                ? updates.category.trim()
                : menuItems[index].category
        };

        await writeData("menuItems.json", menuItems);

        return res.status(200).json({
            success: true,
            message: "Menu item updated successfully",
            data: menuItems[index]
        });

    } catch (error) {
        console.error(error);

        return res.status(500).json({
            success: false,
            message: "Failed to update menu item",
            data: null
        });
    }
};

module.exports = {
    createMenuItem,
    getMenuItems,
    updateMenuItem
};
