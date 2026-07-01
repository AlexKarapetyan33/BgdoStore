const fs = require("fs").promises
const path = require("path")

const readProducts = async (req, res, next) => {
    try {
        const filePath = path.join(__dirname, "..", "db", "products.json")
        const products = JSON.parse(await fs.readFile(filePath, "UTF-8"))
        
        res.locals.products = products
        next()
    } catch (error) {
        next(error) 
    }
}


const readCategorys = async (req, res, next) => {
    try {
        const filePath = path.join(__dirname, "..", "db", "categorys.json")
        const categorys = JSON.parse(await fs.readFile(filePath, "UTF-8"))
        
        res.locals.categorys = categorys
        next()
    } catch (error) {
        next(error) 
    }
}

module.exports = {
    readProducts,
    readCategorys
}