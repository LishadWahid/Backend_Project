import fs from "fs";
import path from "path";
import type { IProduct } from "../types/products";

const filePath = path.join(process.cwd(), "./src/database/db.json");

export const productService = () => {
  // console.log(process.cwd()); path ber korar jonno
  // console.log(filePath);
  const result = fs.readFileSync(filePath, "utf-8");
  // console.log(result.toString());
  // console.log(result);
  return JSON.parse(result);
};

export const createProduct = (payload: IProduct[]) => {
  fs.writeFileSync(filePath, JSON.stringify(payload));
};
