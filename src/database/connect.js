const mongoose = require("mongoose");
const connectToDataBase = async () => {
  await mongoose
    .connect(
      `mongodb+srv://${process.env.MONGODB_USERNAME}:${process.env.MONGODB_PASSWORD}@cluster0.ho4zvck.mongodb.net/database?retryWrites=true&w=majority&appName=Cluster0`
    )
    .then(() => {
      console.log("Conexão com o banco de dados realizada com sucesso!");
    })
    .catch((error) => {
      console.log("Erro ao conectar com o banco de dados: ", error);
    });
};

module.exports = connectToDataBase;
