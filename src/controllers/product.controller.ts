import type { IncomingMessage, ServerResponse } from "http";
import { productService } from "../service/product.service";
import type { IProduct } from "../types/products";
import { parseBody } from '../utiles/parseBody';

const productController = async (req: IncomingMessage, res: ServerResponse) => {
  // Product -> GET, PUT, POST

  const url = req.url;
  const method = req.method;
  // console.log(url); -> /products/1 -> []
  const urlParams = url?.split("/");
  // console.log(urlParams); // -> [ '', 'products', '1' ]
  const id = urlParams && urlParams[1] === "products" ? Number (urlParams[2]) : null;
  // console.log(id);

  // Get all products
  if (url === "/products" && method === "GET") {
    
    // const products = [
    //     {
    //         id: 1,
    //         name: "Product-1",
    //         price: 20
    //     },
    //     {
    //         id: 2,
    //         name: "Product-2",
    //         price: 30, 
    //     },
    // ];

    const products = productService();

    res.writeHead(200, { "Content-type": "application/json" });
    res.end(JSON.stringify({ message: "Products retrived successfully!!!", data: products}));
  } else if (method === "GET" && id !== null){
    const products = productService(); // [{}, {}, {}]
    const product = products.find ((p: IProduct) => p.id === id);
    res.writeHead(200, { "Content-type": "application/json" });
    res.end(JSON.stringify({ message: "Products retrived successfully!!!", data: product}));
  } else if (method === "POST" && url === "/products") {
    // "abcd" => "a", "b", "c", "d" => "abcd"
    const body = await parseBody(req);
    console.log(body);

    res.writeHead(201, { "Content-type": "application/json" });
    res.end(JSON.stringify({ 
      message: "Products retrived successfully!!!", 
      // data: product 
    }));
}};

export default productController;
