"use client";

import { ParentItemsHolder } from "@/components/Lists/ParentItemsHolder";
import { Section } from "@/components/Section/Section";
import { useEffect, useState } from "react";
import { SearchForm } from "@/components/Forms/SearchForm";

export const ParentWrapper = (): React.ReactNode => {
  const [productsData, setProductsData] = useState<Product[] | null>(null);

  const handleAddProduct = (product: Product) => {
    setProductsData((prev) => {
      if (prev === null) return [product];
      const updatedData = [...prev, product];
      localStorage.setItem("productsData", JSON.stringify(updatedData));
      return updatedData;
    });
  };

  const handleEditProduct = (product: Product) => {
    setProductsData((prev) => {
      if (prev === null) return [];
      const updatedData = prev.map((productElement) =>
        productElement.id === product.id ? { ...product } : productElement
      );
      localStorage.setItem("productsData", JSON.stringify(updatedData));
      return updatedData;
    });
  };

  const handleDeleteProduct = (product: Product) => {
    setProductsData((prev) => {
      if (prev === null) return [];
      const updatedData = prev?.filter(
        (productElement) => productElement.id !== product.id
      );
      localStorage.setItem("productsData", JSON.stringify(updatedData));
      return updatedData;
    });
  };

  useEffect(() => {
    if (typeof window !== "undefined") {
      const storedProducts = localStorage.getItem("productsData");
      setProductsData(JSON.parse(storedProducts as string));
    }
  }, []);

  return (
    <>
      <Section>
        <div
          id="search-box"
          className="flex flex-col gap-4 items-center justify-center"
        >
          <SearchForm onProductCreate={handleAddProduct} />
          <ParentItemsHolder
            products={productsData}
            onProductEdit={handleEditProduct}
            onProductDelete={handleDeleteProduct}
          />
        </div>
      </Section>
    </>
  );
};
