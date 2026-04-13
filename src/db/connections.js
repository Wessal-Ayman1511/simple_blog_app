import { Sequelize } from "sequelize";

export const sequelize = new Sequelize("blog_app_sequelize", "root", "", {
    host: "localhost",
    dialect: "mysql"
})

export async function dbConnection(){
    await sequelize.authenticate()
    .then(()=> {
        console.log("db connected successfully")
    })
    .catch((error)=> {
        console.log("failed to connect to db")
    })
}

export async function syncModels(){
    await sequelize.sync();
}
