function errorhandle(res) {
    const headers = {
        'Access-Control-Allow-Headers': 'X-Requested-With,Content-Length,Content-Type,Authorization',
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'GET,POST,OPTIONS,PATCH,DELETE',
        'Content-Type': 'application/json'
    }
    res.writeHead(400, headers)
    res.write(JSON.stringify({
        "status": "false",
        "message": "欄未為填寫正確，或無此todo id"
    }))
    res.end();
}

module.exports = errorhandle;