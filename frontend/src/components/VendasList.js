import React, { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { fetchVendas } from "../store/vendasSlice";
import {
  CircularProgress,
  Typography,
  Button,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Paper,
  IconButton,
} from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import VisibilityIcon from "@mui/icons-material/Visibility";

function VendasList({ onNovaVenda, onVerItens, onEditar, onExcluir }) {
  const dispatch = useDispatch();
  const { list: vendas, status } = useSelector((state) => state.vendas);

  useEffect(() => {
    dispatch(fetchVendas());
  }, [dispatch]);

  if (status === "loading") return <CircularProgress />;
  if (status === "failed") return <p>Erro ao carregar vendas</p>;

  return (
    <div style={{ padding: "2rem" }}>
      <Typography variant="h5" color="primary" gutterBottom>
        Lista de Vendas
      </Typography>

      <Paper elevation={1}>
        <Table size="small">
          <TableHead>
            <TableRow>
              <TableCell>Nota Fiscal</TableCell>
              <TableCell>Cliente</TableCell>
              <TableCell>Vendedor</TableCell>
              <TableCell>Data Venda</TableCell>
              <TableCell>Valor Total</TableCell>
              <TableCell>Opções</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {vendas.map((venda) => (
              <TableRow key={venda.id}>
                <TableCell>{venda.numero_nf}</TableCell>
                <TableCell>{venda.cliente}</TableCell>
                <TableCell>{venda.vendedor}</TableCell>
                <TableCell>{new Date(venda.data_hora).toLocaleString()}</TableCell>
                <TableCell>
                  R$ {Number(venda.valor_total || 0).toFixed(2)}
                </TableCell>
                <TableCell>
                  <Button
                    variant="outlined"
                    size="small"
                    color="primary"
                    startIcon={<VisibilityIcon />}
                    onClick={() => onVerItens(venda)}
                    sx={{ mr: 1 }}
                  >
                    Ver Itens
                  </Button>
                  <IconButton
                    color="primary"
                    size="small"
                    onClick={() => onEditar(venda)}
                  >
                    <EditIcon />
                  </IconButton>
                  <IconButton
                    color="error"
                    size="small"
                    onClick={() => onExcluir(venda)}
                  >
                    <DeleteIcon />
                  </IconButton>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Paper>

      <Button
        variant="contained"
        color="primary"
        sx={{ mt: 2 }}
        onClick={onNovaVenda}
      >
        Nova Venda
      </Button>
    </div>
  );
}

export default VendasList;
