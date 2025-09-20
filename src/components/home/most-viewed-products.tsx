import { data } from "@/data";
import { ProductList } from "../product-list";

export const MostViewedProducts = async () => {
  return (
    <div className="mt-10">
      <h2 className="text-center md:text-left text-2xl">
        Produtos mais vistos
      </h2>
      <p className="text-center md:text-left text-gray-500">
        Campeões de visualização da nossa loja
      </p>

      <div className="mt-9">
        <ProductList list={data.products} />
      </div>
    </div>
  );
};
