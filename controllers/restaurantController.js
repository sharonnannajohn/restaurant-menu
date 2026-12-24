
const {
    readData,
    writeData,
    generateId
} = require("../utils/restaurantMenuFile");

// POST /api/restaurants
const createRestaurant = async (req, res) => {
    try {
        const { name, address, phone } = req.body;

        if (
            typeof name !== "string" || !name.trim() ||
            typeof address !== "string" || !address.trim() ||
            typeof phone !== "string" || !phone.trim()
        ) {
            return res.status(400).json({
                success: false,
                message: "Valid name, address and phone are required",
                data: null
            });
        }

        const restaurants = await readData("restaurants.json");

        const restaurant = {
            restaurantId: generateId(
                restaurants,
                "R",
                "restaurantId"
            ),
            name: name.trim(),
            address: address.trim(),
            phone: phone.trim(),
            status: "Active"
        };

        restaurants.push(restaurant);

        await writeData("restaurants.json", restaurants);

        return res.status(201).json({
            success: true,
            message: "Restaurant created successfully",
            data: restaurant
        });

    } catch (error) {
        console.error(error);

        return res.status(500).json({
            success: false,
            message: "Failed to create restaurant",
            data: null
        });
    }
};


// GET /api/restaurants
const getAllRestaurants = async (req, res) => {
    try {
        const restaurants = await readData("restaurants.json");

        return res.status(200).json({
            success: true,
            message: "Restaurants retrieved successfully",
            data: restaurants
        });

    } catch (error) {
        console.error(error);

        return res.status(500).json({
            success: false,
            message: "Failed to retrieve restaurants",
            data: null
        });
    }
};


// GET /api/restaurants/:id
const getRestaurantById = async (req, res) => {
    try {
        const restaurants = await readData("restaurants.json");

        const restaurant = restaurants.find(
            item => item.restaurantId === req.params.id
        );

        if (!restaurant) {
            return res.status(404).json({
                success: false,
                message: "Restaurant not found",
                data: null
            });
        }

        return res.status(200).json({
            success: true,
            message: "Restaurant retrieved successfully",
            data: restaurant
        });

    } catch (error) {
        console.error(error);

        return res.status(500).json({
            success: false,
            message: "Failed to retrieve restaurant",
            data: null
        });
    }
};

module.exports = {
    createRestaurant,
    getAllRestaurants,
    getRestaurantById
};
