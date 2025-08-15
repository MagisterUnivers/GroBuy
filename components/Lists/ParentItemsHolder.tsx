"use client";

import { ChildrenProduct } from "@/components/Boards/ChildrenProduct";

interface Props {
  products: Product[] | null;
  onProductEdit: (product: Product) => void;
  onProductDelete: (product: Product) => void;
}

export const ParentItemsHolder = ({ products, onProductDelete, onProductEdit }: Props): React.ReactNode => {
  return products === null ? (
    <h2 className="font-semibold">No products was founded.</h2>
  ) : (
    <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
      {products?.map((product) => (
        <ChildrenProduct key={product.id} product={product} onProductDelete={onProductDelete} onProductEdit={onProductEdit} />
      ))}
    </ul>
  );
};
