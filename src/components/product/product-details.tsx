"use client";

import { setCartState } from "@/actions/set-cart-state";
import { useCartStore } from "@/store/cart";
import { ProductComplete } from "@/types/product";
import { redirect } from "next/navigation";
import Image from "next/image";

type Props = {
  product: ProductComplete;
};
export const ProductDetails = ({ product }: Props) => {
  const cartStore = useCartStore((state) => state);

  const addToCart = async () => {
    cartStore.addItem({ productId: product.id, quantity: 1 });
    const updateCart = useCartStore.getState().cart;
    await setCartState(updateCart);
    redirect("/cart");
  };
  return (
    <div className="flex-1">
      <div className="text-xs text-gray-500">Cod: {product.id}</div>
      <div className="font-bold text-3xl mt-2">{product.label}</div>
      <div className="font-bold text-4xl text-blue-600 mt-4">
        R$ {product.price.toFixed(2)}
      </div>
      <div className="text-xs text-gray-500 mt-4">Em até 12x no cartão</div>
      <div className="flex gap-4 mt-6">
        <button
          onClick={() => addToCart()}
          className="bg-blue-600 py-4 px-8 text-white border-0 rounded-sm cursor-pointer"
        >
          Adicionar ao carrinho
        </button>
        <button className="p-4 border border-gray-200 cursor-pointer">
          <Image
            src={"/assets/ui/heart-3-line.png"}
            alt="favorite"
            width={24}
            height={24}
          />
        </button>
        <button className="p-4 border border-gray-200 cursor-pointer">
          <Image
            src={"/assets/ui/share-line.png"}
            alt="share"
            width={24}
            height={24}
          />
        </button>
      </div>
    </div>
  );
};
