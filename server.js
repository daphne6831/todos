const http = require('http');
const errorhandle = require('./errorhandle')
const { v4: uuidv4 } = require("uuid");
const { json } = require('stream/consumers');
const todos = [
];
//測試
const requestListener = (req, res) => {
    const headers = {
        'Access-Control-Allow-Headers': 'X-Requested-With,Content-Length,Content-Type,Authorization',
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'GET,POST,OPTIONS,PATCH,DELETE',
        'Content-Type': 'application/json'
    }
    let body = "";
    req.on('data', chunk => {

        body += chunk;
    })


    if (req.url == "/todos" && req.method == "GET") {
        res.writeHead(200, headers)
        res.write(JSON.stringify({
            "status": "success",
            "data": todos,
        }));
        res.end();
    } else if (req.url == "/todos" && req.method == "POST") {

        req.on('end', () => {
            try {
                const title = JSON.parse(body).title
                // console.log(title)

                if (title !== undefined) {
                    const todo = {
                        "title": title,
                        "id": uuidv4()
                    }
                    todos.push(todo)
                    res.writeHead(200, headers)
                    res.write(JSON.stringify({
                        "status": "succeses",
                        "data": todos
                    }))
                    res.end();
                } else {
                    errorhandle(res);
                }


            } catch (error) {
                errorhandle(res);
            }

        })




    } else if (req.method == "OPTIONS") {
        res.writeHead(200, headers)
        res.end()
    } else if (req.url == "/todos" && req.method == "DELETE") {
        res.writeHead(200, headers)
        todos.length = 0;
        res.write(JSON.stringify({
            "status": "success",
            "data": todos
        }))
        res.end()
    } else if (req.url.startsWith("/todos/") && req.method == "DELETE") {

        const id = req.url.split('/').pop()//pop抓出最後一筆
        const index = todos.findIndex(Element => Element.id == id)
        console.log(id, index)
        if (index != -1) {
            res.writeHead(200, headers)
            todos.splice(index, 1)
            res.write(JSON.stringify({
                "status": "success",
                "data": todos,

            }))
            res.end()
        } else {
            errorhandle(res)
        }
    } else if (req.url.startsWith("/todos/") && req.method == "PATCH") {
        req.on('end', () => {
            try {
                const title = JSON.parse(body).title;
                const id = req.url.split('/').pop()
                const index = todos.findIndex( Element => Element.id == id)
                if (title !== undefined && index !== -1) {
                    todos[index].title = title
                    res.writeHead(200, headers)
                    res.write(JSON.stringify({
                        "status": "success",
                        "data": todos,

                    }))
                    res.end()
                } else {
                    errorhandle(res)
                }
            } catch {
                errorhandle(res)
            }
        })
    }

    else {
        res.writeHead(404, headers)
        res.write(JSON.stringify({
            "status": "false",
            "message": "沒有此路由",
        }));
        res.end();
    }

}
const server = http.createServer(requestListener);
server.listen(process.env.PORT ||3005);