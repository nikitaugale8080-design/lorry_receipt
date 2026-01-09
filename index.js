var express = require("express");
var bodyparser = require("body-parser");
var mysql = require("mysql");
var util = require("util");

var app = express();
app.use(bodyparser.urlencoded({ extended: true }));
app.set("view engine", "ejs");

var conn = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "",
    database: "a2z45"
});

var exe = util.promisify(conn.query).bind(conn);

app.get("/", function (req, res) {
    res.render("home.ejs");
});

app.get("/add_lr", function (req, res) {
    res.render("add_lr.ejs");
});

app.post("/save_lr", async function (req, res) {
    var d = req.body;

    var sql = `INSERT INTO lorry_receipt (
        lr_no, lr_date, \`from\`, \`to\`, consignee, consignor, vehicle_no, driver_name,
        item_name, item_qty, item_rate, item_price, item_weight,
        freight_charges, hamli_charges, toll_charges, total_charges
    ) VALUES ('${d.lr_no}','${d.lr_date}', '${d.from}', '${d.to}', '${d.consignee}', '${d.consignor}', '${d.vehicle_no}', '${d.driver_name}',
        '${d.item_name}', '${d.item_qty}', '${d.item_rate}', '${d.item_price}', '${d.item_weight}',
        '${d.freight_charges}', '${d.hamli_charges}', '${d.toll_charges}', '${d.total_charges}')`;

    

     var sql =await exe(sql);
    res.redirect("/");
});

app.listen(1000);
