var express = require('express');
var bodyParser = require('body-parser');
var upload = require('express-fileupload');
var exe = require("./connection");

var app = express();
app.use(bodyParser.urlencoded({ extended: true }));
app.use(upload());
app.use(express.static('public/'));

app.get('/', async function (req, res) {

    var data = await exe(`SELECT * FROM blog ORDER BY blog_id DESC`);
    var obj = { "blog": data };
    res.render('blogs.ejs', obj);
});

app.get("/post_blogs", function (req, res) {
    res.render("post_blogs.ejs");
});

app.post("/save_blog", async function (req, res) {

    req.body.blog_image = "";

    if (req.files != undefined) {
        req.body.blog_image = new Date().getTime() + req.files.blog_image.name;
        req.files.blog_image.mv("public/" + req.body.blog_image);
    }


    var d = req.body;
       // ✅ Get date and time from form
    let blog_date = d.blog_date; // "2025-10-21"
    let blog_time = d.blog_time; // "10:30"

    // ✅ Combine into full MySQL DATETIME format
    let combinedDateTime = null;
    if (blog_date && blog_time) {
        combinedDateTime = `${blog_date} ${blog_time}:00`; // "2025-10-21 10:30:00"
    }
 



    var sql = `INSERT INTO blog(blog_title,blog_image,blog_detail,blog_data,blog_time,blog_keywords,blog_post_by)
            VALUES( '${d.blog_title}','${d.blog_image}','${d.blog_detail}','${blog_date}','${combinedDateTime}','${d.blog_keywords}','${d.blog_post_by}')`

    var data = await exe(sql);

    res.redirect("/");
});

 

app.get("/blog_details/:blog_id", async function (req, res) {

    var id = req.params.blog_id;
    var data = await exe(`select * from blog WHERE blog_id = '${id}'`);
    var obj = { "blog": data[0] };
    res.render("Blog_details.ejs", obj);


});



app.listen(1000);