"use client";

import { Eraser, Pencil, X } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface Props {
  product: Product;
  onProductEdit: (product: Product) => void;
  onProductDelete: (product: Product) => void;
}

interface FormData {
  id: string;
  title: string;
}

export const ChildrenProduct = ({
  product,
  onProductDelete,
  onProductEdit,
}: Props): React.ReactNode => {
  const [formData, setFormData] = useState<FormData>({
    id: product.id,
    title: product.title,
  });
  const [isEditMode, setIsEditMode] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const handleEditMode = () => {
    setFormData({ id: product.id, title: product.title });
    setIsEditMode(!isEditMode);
  };

  const onChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
    const { value, name } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleEditSubmit = (e: React.FormEvent<HTMLFormElement>): void => {
    setIsLoading(true);
    e.preventDefault();
    onProductEdit(formData);
    handleEditMode();
    setIsLoading(false);
    alert("Product was changed.");
  };

  const handleDeleteProduct = () => {
    setIsLoading(true);
    onProductDelete(product);
    setIsEditMode(false);
    alert("Product was deleted.");
  };

  return (
    <li className="w-28 h-32 p-2 bg-gray-700 flex flex-col justify-between cursor-not-allowed text-white rounded-lg shadow-sm hover:shadow-md transition-shadow duration-300 ease-in-out">
      {isEditMode ? (
        <form onSubmit={(e) => handleEditSubmit(e)}>
          <div className="flex flex-col gap-3 p-1">
            <div className="grid gap-2">
              <div className="flex items-center justify-between w-full">
                <Label htmlFor="title">New title</Label>
                <button
                  type="button"
                  title="Close editing mode"
                  className="cursor-pointer"
                  onClick={() => handleEditMode()}
                >
                  <X />
                </button>
              </div>
              <Input
                id="title"
                type="title"
                name="title"
                value={formData.title}
                onChange={(e) => onChange(e)}
                maxLength={15}
                placeholder="watermelon..."
                required
              />
            </div>
            <Button
              type="submit"
              className="w-full disabled:cursor-not-allowed p-2"
              disabled={isLoading}
            >
              EDIT
            </Button>
          </div>
        </form>
      ) : (
        <>
          <h2 className="text-ellipsis overflow-hidden">{product.title}</h2>
          <div className="flex gap-5 justify-center items-center">
            <button
              type="button"
              title="Edit product"
              disabled={isLoading}
              className="cursor-pointer"
              onClick={() => handleEditMode()}
            >
              <Pencil />
            </button>
            <button
              type="button"
              title="Delete product"
              disabled={isLoading}
              onClick={() => {
                const isConfirmed = window.confirm(
                  "Are you sure, you want to delete that product?"
                );
                if (isConfirmed) {
                  {
                    handleDeleteProduct();
                  }
                }
              }}
            >
              <Eraser />
            </button>
          </div>
        </>
      )}
    </li>
  );
};
