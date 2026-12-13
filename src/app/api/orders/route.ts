import { NextResponse } from "next/server";
import crypto from "node:crypto";
import { ALL_PRODUCTS } from "@/data/catalog";
import { getSupabaseServerClient } from "@/lib/supabase";

interface OrderItemInput {
  product_id: string;
  name: string;
  category?: string;
  color: string;
  price: number;
  quantity: number;
}

interface OrderPayload {
  customer_name?: string;
  phone?: string;
  address?: string;
  items?: OrderItemInput[];
  free_teacup?: {
    product_id: string;
    name: string;
    color?: string;
    original_price?: number;
    price?: number;
  } | null;
  total_amount?: number;
}

const PRODUCT_BY_ID = new Map(ALL_PRODUCTS.map((p) => [p.id, p]));

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as OrderPayload;

    const customerName = body.customer_name?.trim() ?? "";
    const phone = body.phone?.trim() ?? "";
    const address = body.address?.trim() ?? "";
    const items = Array.isArray(body.items) ? body.items : [];

    if (!customerName || !phone || !address) {
      return NextResponse.json(
        { error: "Customer name, phone number, and shipping address are required." },
        { status: 400 }
      );
    }

    if (items.length === 0) {
      return NextResponse.json(
        { error: "Cannot place an order with an empty cart." },
        { status: 400 }
      );
    }

    // Recalculate total safely using authoritative catalog prices when known
    let computedTotal = 0;
    let hasWaterBottle = false;

    const normalizedItems = items.map((item) => {
      const catalogItem = PRODUCT_BY_ID.get(item.product_id);
      const unitPrice = catalogItem ? catalogItem.price : Number(item.price) || 0;
      const qty = Math.max(1, Math.min(99, Math.floor(Number(item.quantity) || 1)));
      if (!catalogItem?.is_tea_cup) {
        hasWaterBottle = true;
      }
      computedTotal += unitPrice * qty;
      return {
        product_id: item.product_id,
        name: catalogItem?.name ?? item.name,
        category: catalogItem?.category ?? item.category ?? "Water Bottle",
        color: item.color || "black",
        price: unitPrice,
        quantity: qty,
      };
    });

    // Free Tea Cup is only eligible when at least 1 water bottle is ordered
    const freeTeaCupPayload =
      hasWaterBottle && body.free_teacup
        ? {
            product_id: body.free_teacup.product_id,
            name: body.free_teacup.name,
            color: body.free_teacup.color ?? "black",
            price: 0,
          }
        : null;

    const orderId = crypto.randomUUID();
    const createdAt = new Date().toISOString();

    const supabase = getSupabaseServerClient();
    let persisted: "supabase" | "local" = "local";

    if (supabase) {
      const { error } = await supabase.from("orders").insert({
        id: orderId,
        customer_name: customerName,
        phone,
        address,
        items: normalizedItems,
        free_teacup: freeTeaCupPayload,
        total_amount: computedTotal,
        status: "pending",
      });

      if (!error) {
        persisted = "supabase";
      } else {
        console.error("[POST /api/orders] Supabase insert error:", error.message);
      }
    }

    return NextResponse.json(
      {
        ok: true,
        orderId,
        status: "pending",
        totalAmount: computedTotal,
        persisted,
        createdAt,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("[POST /api/orders] Unexpected error:", error);
    return NextResponse.json(
      { error: "Invalid order request payload." },
      { status: 400 }
    );
  }
}
