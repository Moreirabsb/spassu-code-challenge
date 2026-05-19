import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { addVenda } from "../store/vendasSlice";
import {
  Typography,
  TextField,
  Button,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  IconButton,
  Select,
  MenuItem,
  Grid,
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";

function VendasForm({ onCancelar }) {
  const dispatch = useDispatch();

  const [produto, setProduto] = useState("");
  const [quantidade, setQuantidade] = useState(1);
  const [itens, setItens] = useState([]);
  const [cliente, setCliente] = useState("");
  const [vendedor, setVendedor] = useState("");

  const handleAddItem = () => {
    if (!produto || quantidade <= 0) return;
    const precoUnitario = 6.0;
    const total = quantidade * precoUnitario;
    setItens([
      ...itens,
      { produto, quantidade, preco_unitario: precoUnitario, total },
    ]);
    setProduto("");
    setQuantidade(1);
  };

  const handleDeleteItem = (index) => {
    setItens(itens.filter((_, i) => i !== index));
  };

  const handleFinalizar = () => {
    const novaVenda = {
      numero_nf: String(Date.now()),
      data_hora: new Date().toISOString(),
      cliente,
      vendedor,
      itens: itens.map((item) => ({
        produto: 1,
        quantidade: item.quantidade,
        preco_unitario: item.preco_unitario,
        percentual_comissao: "10.00",
        valor_comissao: item.total.toFixed(2),
      })),
    };
    dispatch(addVenda(novaVenda));
    setItens([]);
    if (onCancelar) onCancelar();
  };

  const valorTotal = itens.reduce((acc, item) => acc + item.total, 0);

  return (
    <div style={{ padding: "2rem" }}>
      <Typography variant="h5">Cadastrar Nova Venda</Typography>

      <Grid container spacing={2}>
        {/* Coluna esquerda: itens */}
        <Grid item xs={12} md={6}>
          <div style={{ display: "flex", gap: "1rem", marginBottom: "1rem" }}>
            <TextField
              label="Produto/Serviço"
              value={produto}
              onChange={(e) => setProduto(e.target.value)}
            />
            <TextField
              label="Quantidade"
              type="number"
              value={quantidade}
              onChange={(e) => setQuantidade(Number(e.target.value))}
            />
            <Button
              variant="contained"
              style={{ backgroundColor: "#00585e", color: "#fff" }}
              onClick={handleAddItem}
            >
              Inserir
            </Button>
          </div>

          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Produto/Serviço</TableCell>
                <TableCell>Quantidade</TableCell>
                <TableCell>Preço Unitário</TableCell>
                <TableCell>Total</TableCell>
                <TableCell>Ações</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {itens.map((item, index) => (
                <TableRow key={index}>
                  <TableCell>{item.produto}</TableCell>
                  <TableCell>{item.quantidade}</TableCell>
                  <TableCell>{item.preco_unitario.toFixed(2)}</TableCell>
                  <TableCell>{item.total.toFixed(2)}</TableCell>
                  <TableCell>
                    <IconButton onClick={() => handleDeleteItem(index)}>
                      <DeleteIcon />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Grid>

        {/* Coluna direita: dados da venda */}
        <Grid item xs={12} md={6}>
          <Typography variant="h6">Dados da Venda</Typography>

          <TextField
            label="Data/Hora"
            value={new Date().toLocaleString()}
            disabled
            fullWidth
            style={{ marginBottom: "1rem" }}
          />

          <Select
            value={cliente}
            onChange={(e) => setCliente(e.target.value)}
            displayEmpty
            fullWidth
            style={{ marginBottom: "1rem" }}
          >
            <MenuItem value="">Selecione Cliente</MenuItem>
            <MenuItem value={1}>Cliente 1</MenuItem>
            <MenuItem value={2}>Cliente 2</MenuItem>
          </Select>

          <Select
            value={vendedor}
            onChange={(e) => setVendedor(e.target.value)}
            displayEmpty
            fullWidth
            style={{ marginBottom: "1rem" }}
          >
            <MenuItem value="">Selecione Vendedor</MenuItem>
            <MenuItem value={1}>Vendedor 1</MenuItem>
            <MenuItem value={2}>Vendedor 2</MenuItem>
          </Select>

          <Typography variant="h6">
            Valor Total: R$ {valorTotal.toFixed(2)}
          </Typography>

          <div style={{ marginTop: "1rem", display: "flex", gap: "1rem" }}>
            <Button
              variant="outlined"
              color="secondary"
              onClick={onCancelar}
            >
              Cancelar
            </Button>
            <Button
              variant="contained"
              style={{ backgroundColor: "#00585e", color: "#fff" }}
              onClick={handleFinalizar}
            >
              Finalizar
            </Button>
          </div>
        </Grid>
      </Grid>
    </div>
  );
}

export default VendasForm;
