const express = require("express")
require("dotenv").config()
const fs = require("fs").promises
const path = require("path")
const { readProducts, readCategorys } = require("../middleware/reddb")
const app = express()
const port = process.env.port || 4000



app.use(express.json())
app.set("view engine", "ejs")
app.set('views', path.join(__dirname, '..', 'views'));
app.use(express.static(path.join(__dirname, '..', 'views')));

app.get("/", readCategorys, readProducts, async (req, res) => {
    const { products, categorys } = res.locals;
    const { search } = req.query;

    let filteredProducts = products;

    if (search) {

        const searchWords = search.trim().toLowerCase().split(/\s+/);

        filteredProducts = products.filter((product) => {
            const productTitle = product.title.toLowerCase();
            
            return searchWords.every((word) => productTitle.includes(word));
        });
    }

    res.render("index", { 
        text: "BgdoStore", 
        products: filteredProducts, 
        categorys 
    });
});



app.get("/categorys/:slug", readCategorys, readProducts, async (req, res) => {
    const { slug } = req.params
    const { products, categorys } = res.locals  

    const currentcategory = categorys.find((category) => (category.slug === slug))
    const filteredProducts = products.filter((product) => (product.categorySlug === slug))

    res.render("index", { text: "BgdoStore", products: filteredProducts, categorys, currentcategory })
}) 


app.get("/products/:id", readCategorys, readProducts, async (req, res) => {
    const { id } = req.params;
    const { products, categorys } = res.locals;

    const titledProduct = products.find((product) => product.id === id);

    if (!titledProduct) {
        return res.status(404).send("Ապրանքը չի գտնվել");
    }


    res.render("index", { 
        text: "BgdoStore", 
        products: [titledProduct],
        categorys 
    });
});




app.listen(port, () => {
    console.log("server is running in your pc");

})