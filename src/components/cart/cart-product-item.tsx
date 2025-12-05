import { setCartState } from "@/actions/set-cart-state";
import { useCartStore } from "@/store/cart";
import { CartListItem } from "@/types/cart-list-item";
import Image from "next/image";

type Props = {
  item: CartListItem;
};
export const CartProductItem = ({ item }: Props) => {
  const cartStore = useCartStore((state) => state);

  const updateCookie = async () => {
    const updatedCart = useCartStore.getState().cart;
    await setCartState(updatedCart);
  };

  const handleMinus = async () => {
    if (item.quantity > 1) {
      cartStore.updateQuantity(item.product.id, item.quantity - 1);
      await updateCookie();
    } else {
      await handleRemove();
    }
  };

  const handlePlus = async () => {
    cartStore.updateQuantity(item.product.id, item.quantity + 1);
    await updateCookie();
  };

  const handleRemove = async () => {
    cartStore.removeItem(item.product.id);
    await updateCookie();
  };

  return (
    <div className="flex items-center p-6 gap-4 md:gap-8 border-0 md:border-b border-gray-200">
      <div className="border border-gray-200 p-1 ">
        <Image
          src={item.product.image}
          alt={item.product.label}
          width={96}
          height={96}
          className="size-24 md:size-16"
        />
      </div>

      <div className="flex-1 flex flex-col md:flex-row justify-between md:items-center">
        <div>
          <div className="text-sm mb-2">{item.product.label}</div>
          <div className="hidden md:block text-xs text-gray-500">
            COD:{item.product.id}
          </div>
        </div>
        <div>
          <div className="cursor-pointer w-30 flex text-gray-500 border border-gray-200 gap-2 rounded-sm text-center justify-center">
            <div
              onClick={handleMinus}
              className="size-10 text-2xl border-r border-gray-200 flex items-center justify-center "
            >
              -
            </div>
            <div className="size-10 flex items-center justify-center text-xl">
              {item.quantity}
            </div>
            <div
              onClick={handlePlus}
              className="cursor-pointer size-10 text-2xl border-l border-gray-200 flex items-center justify-center"
            >
              +
            </div>
          </div>
        </div>
      </div>

      <div className="w-24 md:w-40 flex flex-col md:flex-row justify-between items-end md:items-center">
        <div className="text-lg text-blue-600">
          {item.product.price.toFixed(2)}
        </div>
        <div
          onClick={handleRemove}
          className="size-12 border border-gray-200 flex justify-center items-center rounded-sm cursor-pointer"
        >
          <Image
            src={"/assets/ui/trash.png"}
            alt="remover item"
            width={24}
            height={24}
          />
        </div>
      </div>
    </div>
  );
};
