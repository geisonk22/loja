import { prisma } from "../../../database";
import { Product } from "../../../generated/prisma/client";
import { createProductDto } from "./product.types";

export async function getProducts(): Promise<Product[]> {
  return prisma.product.findMany({ where: { status: 1 } });
}

export async function createProduct(
  product: createProductDto,
): Promise<Product> {
  return prisma.product.create({
    data: {
      ...product,
      status: 1,
    },
  });
}

export async function getProduct(id: string): Promise<Product | null> {
  return prisma.product.findFirst({ where: { id } });
}

export async function removeProduct(id: string): Promise<Product | null> {
  return prisma.product.update({ where: { id }, data: { status: 0 } });
}
