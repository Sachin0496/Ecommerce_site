import { z } from 'zod';
import { prisma } from '../lib/prisma.js';
import { asyncHandler, ApiError } from '../utils/http.js';

const orderItemSchema = z.object({
  productId: z.number().int().optional().nullable(),
  productName: z.string().min(1).max(200),
  selectedSize: z.string().max(50).default(''),
  selectedColor: z.string().max(50).default(''),
  quantity: z.number().int().min(1).max(999),
  price: z.number().min(0),
});

const orderSchema = z.object({
  customerName: z.string().min(1).max(120),
  customerPhone: z.string().min(5).max(30),
  items: z.array(orderItemSchema).min(1).max(100),
});

// POST /api/orders — logs a WhatsApp-initiated order. No payment processing.
export const createOrder = asyncHandler(async (req, res) => {
  const parsed = orderSchema.safeParse(req.body);
  if (!parsed.success) {
    throw new ApiError(400, 'Invalid order data');
  }
  const { customerName, customerPhone, items } = parsed.data;

  // Compute totals server-side; never trust client subtotal.
  const orderItems = items.map((it) => ({
    productId: it.productId ?? null,
    productName: it.productName,
    selectedSize: it.selectedSize,
    selectedColor: it.selectedColor,
    quantity: it.quantity,
    price: it.price,
    subtotal: Number((it.price * it.quantity).toFixed(2)),
  }));
  const totalAmount = Number(
    orderItems.reduce((sum, it) => sum + it.subtotal, 0).toFixed(2)
  );

  const order = await prisma.order.create({
    data: {
      customerName,
      customerPhone,
      totalAmount,
      status: 'WhatsApp Initiated',
      items: { create: orderItems },
    },
    select: { id: true, totalAmount: true, createdAt: true },
  });

  res.status(201).json({ order });
});
