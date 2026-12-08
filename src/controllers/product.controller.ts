import type { IncomingMessage, ServerResponse } from "http";
import { createProduct, productService } from "../service/product.service";
import type { IProduct } from "../types/products";
import { bodyParser } from "../utils/parseBody";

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

    const products = productService();
    

    res.writeHead(200, { "Content-type": "application/json" });
    res.end(
      JSON.stringify({
        message: "Products retrived successfully!!!",
        data: products,
      }),
    );
  } else if (method === "GET" && id !== null) {
    const products = productService(); // [{}, {}, {}]
    const product = products.find((p: IProduct) => p.id === id);

    if (!product) {
      res.writeHead(404, { "Content-type": "application/json" });
      res.end(
        JSON.stringify({
          message: "Product Not Found!!!",
          // data: product
        }),
      );
    }

    res.writeHead(200, { "Content-type": "application/json" });
    res.end(
      JSON.stringify({
        message: "Products retrived successfully!!!",
        data: product,
      }),
    );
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

    res.writeHead(201, { "Content-type": "application/json" });
    res.end(
      JSON.stringify({
        message: "Products created successfully!!!",
        // data: product
      }),
    );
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
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(
      JSON.stringify({
        message: "Product updated successfully!",
        data: products[index],
      }),
    );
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
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(
      JSON.stringify({
        message: "Product deleted successfully!",
      }),
    );

  }

};

export default productController;
