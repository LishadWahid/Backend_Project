import { createServer, IncomingMessage, Server, ServerResponse } from "http";
import routeHandler from "./routes/route";
import { register } from "module";

const server: Server = createServer((req: IncomingMessage, res: ServerResponse)=> {
    // console.log("request:", req)
    // console.log("response:", res)
    // console.log(req.url);
    // console.log(req.method);
    routeHandler(req, res);
});
server.listen(5001, () => {
    console.log("Server is running successfully!!")
});