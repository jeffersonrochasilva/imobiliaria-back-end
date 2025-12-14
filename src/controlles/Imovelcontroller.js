class ImovelController {
  // POST /imoveis
  async store(req, res) {
    const { titulo, preco, endereco } = req.body;

    // aqui no futuro entra o banco de dados
    return res.status(201).json({
      message: "Imóvel cadastrado com sucesso",
      imovel: { titulo, preco, endereco },
    });
  }

  // GET /imoveis de testes testes

  async index(req, res) {
    return res.json({
      message: "Lista de imóveis",
      data: [],
    });
  }

  // GET /imoveis/:id
  async show(req, res) {
    const { id } = req.params;

    return res.json({
      message: `Detalhes do imóvel ${id}`,
    });
  }

  // PUT /imoveis/:id
  async update(req, res) {
    const { id } = req.params;

    return res.json({
      message: `Imóvel ${id} atualizado`,
    });
  }

  // DELETE /imoveis/:id
  async delete(req, res) {
    const { id } = req.params;

    return res.json({
      message: `Imóvel ${id} removido`,
    });
  }
}

module.exports = new ImovelController();
