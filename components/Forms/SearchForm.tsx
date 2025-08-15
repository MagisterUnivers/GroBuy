"use client";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { nanoid } from "nanoid";
import { useState } from "react";

interface Props {
  onProductCreate: (product: Product) => void;
}

interface FormData {
  title: string;
}

export const SearchForm = ({ onProductCreate }: Props): React.ReactNode => {
  const [formData, setFormData] = useState<FormData>({
    title: "",
  });
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const onChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
    const { value, name } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleAddProduct = async (
    e: React.FormEvent<HTMLFormElement>
  ): Promise<void> => {
    const productWithId = { ...formData, id: nanoid() };
    e.preventDefault();
    setIsLoading(true);
    onProductCreate(productWithId as Product);
    alert("Product was added.");
    setIsLoading(false);
    setFormData({ title: "" });
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-2xl">Add Grocery</CardTitle>
        <CardDescription>Enter new grocery to add in your cart</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={(e) => handleAddProduct(e)}>
          <div className="flex flex-col gap-6">
            <div className="grid gap-2">
              <Label htmlFor="title">Title of the Product</Label>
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
              className="w-full disabled:cursor-not-allowed"
              disabled={isLoading}
            >
              ADD PRODUCT
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
};
