import produtosModel from "../models/produtosModel.js";

async function index(req, res) {
    try {
        const produtos = await produtosModel.pegarProdutosModel();
        res.json(produtos)
    } catch (error) {
        res.status(401).json({message:"Erro ao ler os produtos"})
        console.error(error)
    }
}

async function update(req, res) {
    try {
         const { id } = req.params;
        const produto = req.body;
     await produtosModel.updateProdutosModel(id, produto)
        res.json({message:"Produto atualizado com sucesso"})
    } catch (error) {
        console.error(error)
    }
    
}



export default {
    index,
    update
};