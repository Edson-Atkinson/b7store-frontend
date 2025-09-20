import { data } from "@/data";
import { ProductList } from "../product-list";

export const MostSoldProducts = async () => {
  return (
    <div className="mt-10">
      <h2 className="text-center md:text-left text-2xl">
        Produtos mais vendidos
      </h2>
      <p className="text-center md:text-left text-gray-500">
        Campeões de vendas da nossa loja
      </p>

      <div className="mt-9">
        <ProductList list={data.products} />
      </div>
    </div>
  );
};
