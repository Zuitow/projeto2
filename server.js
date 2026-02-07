import app from "./app.js";
import db from "./config/config.js";

app.listen(db.port, () => {
    console.log(`Servidor Rodando na porta ${db.port}`)
})