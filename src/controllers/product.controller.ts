import type { IncomingMessage, ServerResponse } from "http";
import { createProduct, productService } from "../service/product.service";
import type { IProduct } from "../types/products";
import { bodyParser } from "../utils/parseBody";
import { sendResponse } from "../utils/sendResponse";

const productController = async (req: IncomingMessage, res: ServerResponse) => {
  // Product -> GET, PUT, POST

  const url = req.url;
  const method = req.method;
  // console.log(url); -> /products/1 -> []
  const urlParams = url?.split("/");
  // console.log(urlParams); // -> [ '', 'products', '1' ]
  const id =
    urlParams && urlParams[1] === "products" ? Number(urlParams[2]) : null;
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

    try {
      const products = productService();
      sendResponse(
        res,
        true,
        200,
        "Products retrieved successfully!!!",
        products,
      );
    } catch (error) {
      sendResponse(res, false, 500, "Internal Server Error!!!");
    }
  } else if (method === "GET" && id !== null) {
    try {
      const products = productService();
      const product = products.find((p: IProduct) => p.id === id);
      if (!product) {
        return sendResponse(res, false, 404, "Product Not Found!!!");
      }
      sendResponse(
        res,
        true,
        200,
        "Product retrieved successfully!!!",
        product,
      );
    } catch (error) {
      sendResponse(res, false, 500, "Internal Server Error!!!");
    }
  } else if (method === "POST" && url === "/products") {
    // "abcd" => "a", "b", "c", "d" => "abcd"
    const body = await bodyParser(req);
    // console.log(body);
    const newProduct = {
      id: Date.now(),
      ...body,
    };

    // console.log(newProduct);
    const products = productService(); // [{}, {}, {}]
    products.push(newProduct);
    createProduct(products);

    try {
      sendResponse(
        res,
        true,
        201,
        "Product created successfully!!!",
        newProduct,
      );
    } catch (error) {
      sendResponse(res, false, 500, "Internal Server Error!!!");
    }
    
  } else if (method === "PUT" && id !== null) {
    const body = await bodyParser(req);
    const products = productService(); // [{}, {}, {}]

    const index = products.findIndex((p: IProduct) => p.id === id);
    // console.log(index);
    if (index < 0) {
      res.writeHead(404, { "Content-type": "application/json" });
      res.end(
        JSON.stringify({
          message: "Product Not Found!!!",
          // data: product
        }),
      );
    }
    // products => [{}, {}, {}]
    // product[1] => {}

    // console.log(products[index]);

    products[index] = { id: products[index].id, ...body };

    createProduct(products);
    
    try {
      sendResponse(
        res,
        true,
        200,
        "Product updated successfully!!!",
        products[index],
      );
    } catch (error) {
      sendResponse(res, false, 500, "Internal Server Error!!!");
    }

  } else if (method === "DELETE" && id !== null) {
    const products = productService(); // [{}, {}, {}]
    const index = products.findIndex((p: IProduct) => p.id === id);
    if (index < 0) {
      res.writeHead(404, { "Content-type": "application/json" });
      res.end(
        JSON.stringify({
          message: "Product Not Found!!!",
        }),
      );
    }

    // const arr = [ "a", "b", "c", "d" ];
    // // console.log(arr.splice(3, 1));
    // arr.splice(3, 1);
    // console.log(arr);

    products.splice(index, 1);
    createProduct(products);
    try {
      sendResponse(res, true, 200, "Product deleted successfully!!!");
    } catch (error) {
      sendResponse(res, false, 500, "Internal Server Error!!!");
    }
  }
};

export default productController;
