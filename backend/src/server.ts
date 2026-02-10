import express from "express";
import routes from "./routes/index";  

const app = express();

const PORT = 3000;


app.use(routes)

app.listen(PORT, () => {
  console.log(`Servidor rodando na porta http://localhost:${PORT}`);
});
