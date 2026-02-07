import pool from "../database/connection.js";

async function pegarProdutosModel() {
        const [rows] = await pool.query("SELECT * FROM produtos")
        return rows;
}

async function updateProdutosModel( id, produto) {

    const {nome, descricao, valor, quantidade, produto_id} = produto;

    const [result] = await pool.query(`UPDATE produtos SET nome = ?, descricao = ?, valor = ?, quantidade = ? WHERE produto_id = ?`,
        [nome, descricao, valor, quantidade, produto_id, id]
        );
    
    return result.affectedRows
}



export default {
    pegarProdutosModel,
    updateProdutosModel
}