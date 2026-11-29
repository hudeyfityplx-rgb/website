
import { defineType, defineField } from "sanity";

export const menuItem = defineType({
  name: "menuItem",
  title: "Menu Item",
  type: "document",
  fields: [
    defineField({
      name: "category",
      title: "Category",
      type: "string",
      options: {
        list: [
          "SHAWARMA & WRAPS",
          "RICE & FRIES",
          "BURGERS",
          "SNACKS & SIDES",
          "PIZZA",
        ],
      },
    }),
    defineField({
      name: "name",
      title: "Item Name",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "description",
      title: "Description",
      type: "text",
    }),
    defineField({
      name: "price",
      title: "Price",
      type: "string",
    }),
  ],
});
