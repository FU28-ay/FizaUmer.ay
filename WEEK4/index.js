var express = require("express");
var bodyParser = require("body-parser");

var app = express()
app.use(bodyParser.urlencoded({ extented : true}))

app.get("/", function(request, response) {
    response.send("Welcome to Backend service. This is REST API")
})

app.get("/about", function(request, response) {
    response.send("This is a basic express application!")
})

app.get("/users/:userId/books/:bookId", function(request, response) {
    response.send(request.params)
})

app.listen(5000, function() {
    console.log("Server is running on port 5000")
})