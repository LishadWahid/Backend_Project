import fs from "fs";
import path from "path";

const filePath = path.join(process.cwd(), "./src/database/db.json");

export const productService = () => {
    // console.log(process.cwd()); path ber korar jonno
    // console.log(filePath);
    const result = fs.readFileSync(filePath, "utf-8");
    // console.log(result.toString());
    // console.log(result);
    return JSON.parse(result);
}