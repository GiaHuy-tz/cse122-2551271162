import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname } from "node:path";

const types = {
    ".html": "text/html; charset=utf-8",
    ".css": "text/css",
    ".js": "text/javascript",
    ".jpg": "image/jpeg",
    ".png": "image/png"
};

const server = createServer(async (req, res) => {
    const path = req.url.split("?")[0];
    if (path === "/" || /^\/ex(28|29|30)$/.test(path)) {
        res.writeHead(302, { Location: path === "/" ? "/ex28/" : path + "/" });
        return res.end();
    }

    const file = path.endsWith("/") ? path + "index.html" : path;
    if (/^\/ex(28|29|30)\/(index\.html|css\/style\.css|js\/main\.js|images\/[\w-]+\.(jpg|png))$/.test(file)) {
        try {
            const data = await readFile("." + file);
            res.writeHead(200, { "Content-Type": types[extname(file)] });
            return res.end(data);
        } catch (error) {
            if (error.code !== "ENOENT") console.error(error);
        }
    }
    res.writeHead(404);
    res.end("Not found");
});

server.listen(5500, "localhost", () => console.log("http://localhost:5500/ex28/"));
