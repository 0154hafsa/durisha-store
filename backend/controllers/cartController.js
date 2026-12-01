
import mongoose from 'mongoose';
import Cart from '../models/Cart.js';

// Add item to cart
export const addToCart = async (req, res) => {
    try {
        const { userId, productId } = req.body;

        if (!mongoose.Types.ObjectId.isValid(userId) ||
            !mongoose.Types.ObjectId.isValid(productId)) {
            return res.status(400).json({
                message: 'Invalid User ID or Product ID'
            });
        }

        let cart = await Cart.findOne({ userId });

        if (!cart) {
            cart = new Cart({
                userId,
                items: [{ productId, quantity: 1 }]
            });

            await cart.save();

            return res.status(201).json({
                message: 'Item Added to cart',
                cart
            });
        }

        const item = cart.items.find(
            i => i.productId.toString() === productId
        );

        if (item) {
            item.quantity += 1;
        } else {
            cart.items.push({
                productId,
                quantity: 1
            });
        }

        await cart.save();

        res.json({
            message: 'Item Added to cart',
            cart
        });

    } catch (error) {
        console.error('ADD CART ERROR:', error);

        res.status(500).json({
            message: 'Server Error',
            error: error.message
        });
    }
};


// Remove item from cart
export const removeItem = async (req, res) => {
    try {
        const { userId, productId } = req.body;

        const cart = await Cart.findOne({ userId });

        if (!cart) {
            return res.status(404).json({
                message: 'Cart not found'
            });
        }

        cart.items = cart.items.filter(
            i => i.productId.toString() !== productId
        );

        await cart.save();

        res.json({
            message: 'Item removed from cart',
            cart
        });

    } catch (error) {
        console.error('REMOVE CART ERROR:', error);

        res.status(500).json({
            message: 'Server Error',
            error: error.message
        });
    }
};


// Update item quantity
export const updateQuantity = async (req, res) => {
    try {
        const { userId, productId, quantity } = req.body;

        if (!mongoose.Types.ObjectId.isValid(userId) ||
            !mongoose.Types.ObjectId.isValid(productId)) {
            return res.status(400).json({
                message: 'Invalid User ID or Product ID'
            });
        }

        if (!Number.isInteger(quantity) || quantity < 1) {
            return res.status(400).json({
                message: 'Quantity must be at least 1'
            });
        }

        const cart = await Cart.findOne({ userId });

        if (!cart) {
            return res.status(404).json({
                message: 'Cart not found'
            });
        }

        const item = cart.items.find(
            i => i.productId.toString() === productId
        );

        if (!item) {
            return res.status(404).json({
                message: 'Item not found in cart'
            });
        }

        item.quantity = quantity;

        await cart.save();

        res.json({
            message: 'Item quantity updated',
            cart
        });

    } catch (error) {
        console.error('UPDATE CART ERROR:', error);

        res.status(500).json({
            message: 'Server Error',
            error: error.message
        });
    }
};


// Get cart by user ID
export const getCart = async (req, res) => {
    try {
        const { userId } = req.params;

        if (!mongoose.Types.ObjectId.isValid(userId)) {
            return res.status(400).json({
                message: 'Invalid User ID'
            });
        }

        const cart = await Cart.findOne({ userId })
            .populate('items.productId');

        if (!cart) {
            return res.json({
                items: []
            });
        }

        res.json(cart);

    } catch (error) {
        console.error('GET CART ERROR:', error);

        res.status(500).json({
            message: 'Server Error',
            error: error.message
        });
    }
};
