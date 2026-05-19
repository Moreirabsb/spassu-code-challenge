import React, {
  useState,
  useEffect,
  Fragment,
} from "react";

import {
  useSelector,
  useDispatch,
} from "react-redux";

import axios from "axios";

import {
  fetchVendas,
  addVenda,
  deleteVenda,
  updateVenda,
} from "../store/vendasSlice";

import { fetchClientes } from "../store/clientesSlice";

import { fetchVendedores } from "../store/vendedoresSlice";

import {
  CircularProgress,
  Typography,
  TextField,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  IconButton,
  Select,
  MenuItem,
  Grid,
  Paper,
  Box,
  Collapse,
  FormControl,
  InputLabel,
  Autocomplete,
  Alert,
} from "@mui/material";

import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import VisibilityIcon from "@mui/icons-material/Visibility";

function Vendas() {
  const dispatch = useDispatch();

  const { list, status } = useSelector(
    (state) => state.vendas
  );

  const { list: clientes } = useSelector(
    (state) => state.clientes
  );

  const { list: vendedores } = useSelector(
    (state) => state.vendedores
  );

  const [produtos, setProdutos] =
    useState([]);

  const [
    parametrosComissao,
    setParametrosComissao,
  ] = useState([]);

  const [showForm, setShowForm] =
    useState(false);

  const [modoEdicao, setModoEdicao] =
    useState(false);

  const [vendaEditandoId, setVendaEditandoId] =
    useState(null);

  const [
    produtoSelecionado,
    setProdutoSelecionado,
  ] = useState(null);

  const [quantidade, setQuantidade] =
    useState(1);

  const [itens, setItens] = useState([]);

  const [cliente, setCliente] =
    useState("");

  const [vendedor, setVendedor] =
    useState("");

  const [expandedRow, setExpandedRow] =
    useState(null);

  const [mensagemComissao, setMensagemComissao] =
    useState("");

  useEffect(() => {
    dispatch(fetchVendas());

    dispatch(fetchClientes());

    dispatch(fetchVendedores());

    carregarProdutos();

    carregarParametrosComissao();
  }, [dispatch]);

  const carregarProdutos = async () => {
    try {
      const API_URL =
        process.env.REACT_APP_API_URL
          ? `${process.env.REACT_APP_API_URL}/api/produtos/`
          : "http://localhost:8000/api/produtos/";

      const response =
        await axios.get(API_URL);

      setProdutos(response.data);
    } catch (error) {
      console.error(
        "Erro ao carregar produtos",
        error
      );
    }
  };

  const carregarParametrosComissao =
    async () => {
      try {
        const API_URL =
          process.env.REACT_APP_API_URL
            ? `${process.env.REACT_APP_API_URL}/api/parametros-comissao/`
            : "http://localhost:8000/api/parametros-comissao/";

        const response =
          await axios.get(API_URL);

        setParametrosComissao(
          response.data || []
        );
      } catch (error) {
        console.error(
          "Erro ao carregar parâmetros de comissão",
          error
        );
      }
    };

  const obterNomeDiaSemana = () => {
    const dias = [
      "Domingo",
      "Segunda Feira",
      "Terça Feira",
      "Quarta Feira",
      "Quinta Feira",
      "Sexta Feira",
      "Sábado",
    ];

    return dias[new Date().getDay()];
  };

  const aplicarRegraComissao = (
    percentualOriginal
  ) => {
    const diaSemana =
      obterNomeDiaSemana();

    const parametro =
      parametrosComissao.find(
        (item) =>
          item.dia_semana === diaSemana
      );

    if (!parametro) {
      return {
        percentual:
          percentualOriginal,
        mensagem: "",
      };
    }

    const min = Number(
      parametro.min_percentual
    );

    const max = Number(
      parametro.max_percentual
    );

    let percentualFinal =
      percentualOriginal;

    let mensagem = "";

    if (percentualOriginal < min) {
      percentualFinal = min;

      mensagem = `Comissão ajustada para mínimo de ${min}% na ${diaSemana}`;
    }

    if (percentualOriginal > max) {
      percentualFinal = max;

      mensagem = `Comissão ajustada para máximo de ${max}% na ${diaSemana}`;
    }

    return {
      percentual:
        percentualFinal,
      mensagem,
    };
  };

  const arredondar = (valor) => {
    return Number(
      Number(valor).toFixed(2)
    );
  };

  const handleToggleItens = (id) => {
    setExpandedRow(
      expandedRow === id ? null : id
    );
  };

  const handleEditarVenda = (venda) => {
    setModoEdicao(true);

    setVendaEditandoId(venda.id);

    setCliente(venda.cliente);

    setVendedor(venda.vendedor);

    const itensFormatados =
      venda.itens.map((item) => ({
        id: item.id,

        produto: item.produto,

        produto_nome:
          item.produto_nome,

        codigo:
          item.produto_codigo,

        quantidade: Number(
          item.quantidade
        ),

        preco_unitario: Number(
          item.preco_unitario
        ),

        percentual_comissao:
          Number(
            item.percentual_comissao
          ),

        valor_comissao: Number(
          item.valor_comissao
        ),

        total: arredondar(
          Number(item.quantidade) *
          Number(
            item.preco_unitario
          )
        ),
      }));

    setItens(itensFormatados);

    setShowForm(true);
  };

  const handleAddItem = () => {
    if (!produtoSelecionado) return;

    const qtd = Number(quantidade);

    if (!qtd || qtd <= 0) {
      return;
    }

    const precoUnitario = Number(
      produtoSelecionado.valor_unitario
    );

    const percentualOriginal =
      Number(
        produtoSelecionado.percentual_comissao
      );

    const resultadoComissao =
      aplicarRegraComissao(
        percentualOriginal
      );

    const percentualComissao =
      resultadoComissao.percentual;

    if (
      resultadoComissao.mensagem
    ) {
      setMensagemComissao(
        resultadoComissao.mensagem
      );
    } else {
      setMensagemComissao("");
    }

    const itemExistenteIndex =
      itens.findIndex(
        (item) =>
          item.produto ===
          produtoSelecionado.id
      );

    if (itemExistenteIndex !== -1) {
      const novosItens = [...itens];

      const itemExistente =
        novosItens[itemExistenteIndex];

      const novaQuantidade =
        itemExistente.quantidade + qtd;

      const novoTotal =
        arredondar(
          novaQuantidade *
          precoUnitario
        );

      const novaComissao =
        arredondar(
          novoTotal *
          (percentualComissao /
            100)
        );

      novosItens[itemExistenteIndex] = {
        ...itemExistente,

        quantidade:
          novaQuantidade,

        total: novoTotal,

        percentual_comissao:
          percentualComissao,

        valor_comissao:
          novaComissao,
      };

      setItens(novosItens);
    } else {
      const total =
        arredondar(
          qtd * precoUnitario
        );

      const valorComissao =
        arredondar(
          total *
          (percentualComissao /
            100)
        );

      setItens([
        ...itens,
        {
          produto:
            produtoSelecionado.id,

          produto_nome:
            produtoSelecionado.descricao,

          codigo:
            produtoSelecionado.codigo,

          quantidade: qtd,

          preco_unitario:
            arredondar(
              precoUnitario
            ),

          total,

          percentual_comissao:
            arredondar(
              percentualComissao
            ),

          valor_comissao:
            valorComissao,
        },
      ]);
    }

    setProdutoSelecionado(null);

    setQuantidade(1);
  };

  const handleDeleteItem = (index) => {
    setItens(
      itens.filter((_, i) => i !== index)
    );
  };

  const handleDeleteVenda = async (id) => {
    const confirmar = window.confirm(
      "Deseja realmente excluir esta venda?"
    );

    if (!confirmar) return;

    try {
      await dispatch(deleteVenda(id));
    } catch (error) {
      console.error(
        "Erro ao excluir venda",
        error
      );
    }
  };

  const handleFinalizar = async () => {
    const clienteSelecionado =
      clientes.find(
        (c) => c.id === cliente
      );

    const vendedorSelecionado =
      vendedores.find(
        (v) => v.id === vendedor
      );

    // GERA O PRÓXIMO NÚMERO DA NOTA
    const proximoNumeroNF =
      list.length > 0
        ? Math.max(
          ...list.map((venda) =>
            Number(venda.numero_nf || 0)
          )
        ) + 1
        : 1;

    const dadosVenda = {
      numero_nf: modoEdicao
        ? list.find(
          (v) =>
            v.id === vendaEditandoId
        )?.numero_nf
        : proximoNumeroNF,

      data_hora:
        new Date().toISOString(),

      cliente,

      cliente_nome:
        clienteSelecionado?.nome,

      vendedor,

      vendedor_nome:
        vendedorSelecionado?.nome,

      valor_total:
        arredondar(valorTotal),

      itens: itens.map((item) => ({
        produto: item.produto,

        quantidade:
          arredondar(
            item.quantidade
          ),

        preco_unitario:
          arredondar(
            item.preco_unitario
          ),

        percentual_comissao:
          arredondar(
            item.percentual_comissao
          ),

        valor_comissao:
          arredondar(
            item.valor_comissao
          ),
      })),
    };

    try {
      if (modoEdicao) {
        await dispatch(
          updateVenda({
            id: vendaEditandoId,
            dados: dadosVenda,
          })
        );
      } else {
        await dispatch(
          addVenda(dadosVenda)
        );
      }

      setItens([]);

      setCliente("");

      setVendedor("");

      setProdutoSelecionado(null);

      setQuantidade(1);

      setMensagemComissao("");

      setShowForm(false);

      setModoEdicao(false);

      setVendaEditandoId(null);

      dispatch(fetchVendas());
    } catch (error) {
      console.error(
        "Erro ao salvar venda",
        error
      );
    }
  };

  const valorTotal = itens.reduce(
    (acc, item) =>
      acc + Number(item.total),
    0
  );

  if (status === "loading") {
    return (
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          mt: 4,
        }}
      >
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box
      sx={{
        width: "100%",
        p: 0,
      }}
    >
      {!showForm ? (
        <>
          <Box
            sx={{
              display: "flex",
              justifyContent:
                "space-between",
              alignItems: "center",
              mb: 2,
            }}
          >
            <Typography
              variant="h5"
              sx={{
                color: "#00585e",
                fontWeight: 700,
              }}
            >
              Vendas Realizadas
            </Typography>

            <Button
              variant="contained"
              onClick={() => {
                setModoEdicao(false);

                setVendaEditandoId(null);

                setItens([]);

                setCliente("");

                setVendedor("");

                setMensagemComissao("");

                setShowForm(true);
              }}
              sx={{
                backgroundColor:
                  "#00585e",
              }}
            >
              Nova Venda
            </Button>
          </Box>

          <TableContainer
            component={Paper}
          >
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>
                    Nota Fiscal
                  </TableCell>

                  <TableCell>
                    Cliente
                  </TableCell>

                  <TableCell>
                    Vendedor
                  </TableCell>

                  <TableCell>
                    Data Venda
                  </TableCell>

                  <TableCell align="right">
                    Valor Total
                  </TableCell>

                  <TableCell>
                    Opções
                  </TableCell>
                </TableRow>
              </TableHead>

              <TableBody>
                {list.map((venda) => (
                  <Fragment
                    key={venda.id}
                  >
                    <TableRow hover>
                      <TableCell>
                        {venda.numero_nf}
                      </TableCell>

                      <TableCell>
                        {
                          venda.cliente_nome
                        }
                      </TableCell>

                      <TableCell>
                        {
                          venda.vendedor_nome
                        }
                      </TableCell>

                      <TableCell>
                        {new Date(
                          venda.data_hora
                        ).toLocaleString()}
                      </TableCell>

                      <TableCell align="right">
                        R${" "}
                        {Number(
                          venda.valor_total ||
                          0
                        ).toFixed(2)}
                      </TableCell>

                      <TableCell>
                        <Button
                          variant="contained"
                          size="small"
                          startIcon={
                            <VisibilityIcon />
                          }
                          onClick={() =>
                            handleToggleItens(
                              venda.id
                            )
                          }
                          sx={{
                            backgroundColor:
                              "#00585e",
                            mr: 1,
                          }}
                        >
                          Ver Itens
                        </Button>

                        <IconButton
                          size="small"
                          onClick={() =>
                            handleEditarVenda(
                              venda
                            )
                          }
                        >
                          <EditIcon />
                        </IconButton>

                        <IconButton
                          color="error"
                          onClick={() =>
                            handleDeleteVenda(
                              venda.id
                            )
                          }
                        >
                          <DeleteIcon />
                        </IconButton>
                      </TableCell>
                    </TableRow>

                    <TableRow>
                      <TableCell
                        colSpan={6}
                        sx={{
                          p: 0,
                          borderBottom: 0,
                        }}
                      >
                        <Collapse
                          in={
                            expandedRow ===
                            venda.id
                          }
                          timeout="auto"
                          unmountOnExit
                        >
                          <Box
                            sx={{
                              p: 2,
                            }}
                          >
                            <Table size="small">
                              <TableHead>
                                <TableRow>
                                  <TableCell>
                                    Produto
                                  </TableCell>

                                  <TableCell align="center">
                                    Quantidade
                                  </TableCell>

                                  <TableCell align="right">
                                    Unitário
                                  </TableCell>

                                  <TableCell align="center">
                                    %
                                  </TableCell>

                                  <TableCell align="right">
                                    Comissão
                                  </TableCell>
                                </TableRow>
                              </TableHead>

                              <TableBody>
                                {venda.itens?.map(
                                  (
                                    item,
                                    index
                                  ) => (
                                    <TableRow
                                      key={
                                        index
                                      }
                                    >
                                      <TableCell>
                                        {
                                          item.produto_codigo
                                        }{" "}
                                        -{" "}
                                        {
                                          item.produto_nome
                                        }
                                      </TableCell>

                                      <TableCell align="center">
                                        {
                                          item.quantidade
                                        }
                                      </TableCell>

                                      <TableCell align="right">
                                        R${" "}
                                        {Number(
                                          item.preco_unitario
                                        ).toFixed(
                                          2
                                        )}
                                      </TableCell>

                                      <TableCell align="center">
                                        {
                                          item.percentual_comissao
                                        }
                                        %
                                      </TableCell>

                                      <TableCell align="right">
                                        R${" "}
                                        {Number(
                                          item.valor_comissao
                                        ).toFixed(
                                          2
                                        )}
                                      </TableCell>
                                    </TableRow>
                                  )
                                )}
                              </TableBody>
                            </Table>
                          </Box>
                        </Collapse>
                      </TableCell>
                    </TableRow>
                  </Fragment>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </>
      ) : (
        <>
          <Typography
            variant="h5"
            sx={{
              color: "#00585e",
              fontWeight: 700,
              mb: 3,
            }}
          >
            {modoEdicao
              ? "Editar Venda"
              : "Cadastrar Nova Venda"}
          </Typography>

          {mensagemComissao && (
            <Alert
              severity="warning"
              sx={{ mb: 2 }}
            >
              {mensagemComissao}
            </Alert>
          )}

          <Grid
            container
            spacing={2}
          >
            <Grid
              item
              xs={12}
              md={7}
            >
              <Box
                sx={{
                  display: "flex",
                  gap: 2,
                  mb: 2,
                }}
              >
                <Autocomplete
                  fullWidth
                  options={produtos}
                  value={
                    produtoSelecionado
                  }
                  onChange={(
                    event,
                    newValue
                  ) =>
                    setProdutoSelecionado(
                      newValue
                    )
                  }
                  getOptionLabel={(
                    option
                  ) =>
                    `${option.codigo} - ${option.descricao}`
                  }
                  renderInput={(
                    params
                  ) => (
                    <TextField
                      {...params}
                      label="Produto"
                      size="small"
                    />
                  )}
                />

                <TextField
                  label="Quantidade"
                  type="number"
                  value={quantidade}
                  onChange={(e) =>
                    setQuantidade(
                      Number(
                        e.target.value
                      )
                    )
                  }
                  size="small"
                  sx={{
                    width: 140,
                  }}
                />

                <Button
                  variant="contained"
                  onClick={
                    handleAddItem
                  }
                  sx={{
                    backgroundColor:
                      "#00585e",
                  }}
                >
                  Inserir
                </Button>
              </Box>

              <TableContainer
                component={Paper}
              >
                <Table size="small">
                  <TableHead>
                    <TableRow>
                      <TableCell>
                        Código
                      </TableCell>

                      <TableCell>
                        Produto
                      </TableCell>

                      <TableCell align="center">
                        Quantidade
                      </TableCell>

                      <TableCell align="right">
                        Unitário
                      </TableCell>

                      <TableCell align="center">
                        %
                      </TableCell>

                      <TableCell align="right">
                        Comissão
                      </TableCell>

                      <TableCell align="right">
                        Total
                      </TableCell>

                      <TableCell align="center">
                        Ações
                      </TableCell>
                    </TableRow>
                  </TableHead>

                  <TableBody>
                    {itens.map(
                      (
                        item,
                        index
                      ) => (
                        <TableRow
                          key={index}
                        >
                          <TableCell>
                            {
                              item.codigo
                            }
                          </TableCell>

                          <TableCell>
                            {
                              item.produto_nome
                            }
                          </TableCell>

                          <TableCell align="center">
                            {
                              item.quantidade
                            }
                          </TableCell>

                          <TableCell align="right">
                            R${" "}
                            {Number(
                              item.preco_unitario
                            ).toFixed(2)}
                          </TableCell>

                          <TableCell align="center">
                            {
                              item.percentual_comissao
                            }
                            %
                          </TableCell>

                          <TableCell align="right">
                            R${" "}
                            {Number(
                              item.valor_comissao
                            ).toFixed(2)}
                          </TableCell>

                          <TableCell align="right">
                            R${" "}
                            {Number(
                              item.total
                            ).toFixed(2)}
                          </TableCell>

                          <TableCell align="center">
                            <IconButton
                              color="error"
                              onClick={() =>
                                handleDeleteItem(
                                  index
                                )
                              }
                            >
                              <DeleteIcon />
                            </IconButton>
                          </TableCell>
                        </TableRow>
                      )
                    )}
                  </TableBody>
                </Table>
              </TableContainer>
            </Grid>

            <Grid
              item
              xs={12}
              md={5}
            >
              <Paper
                sx={{
                  p: 3,
                }}
              >
                <Typography
                  variant="h6"
                  sx={{
                    mb: 2,
                    color: "#00585e",
                    fontWeight: 700,
                  }}
                >
                  Dados da Venda
                </Typography>

                <FormControl
                  fullWidth
                  size="small"
                  sx={{
                    mb: 2,
                  }}
                >
                  <InputLabel>
                    Cliente
                  </InputLabel>

                  <Select
                    value={cliente}
                    label="Cliente"
                    onChange={(e) =>
                      setCliente(
                        e.target.value
                      )
                    }
                  >
                    {clientes.map(
                      (item) => (
                        <MenuItem
                          key={item.id}
                          value={item.id}
                        >
                          {item.nome}
                        </MenuItem>
                      )
                    )}
                  </Select>
                </FormControl>

                <FormControl
                  fullWidth
                  size="small"
                >
                  <InputLabel>
                    Vendedor
                  </InputLabel>

                  <Select
                    value={vendedor}
                    label="Vendedor"
                    onChange={(e) =>
                      setVendedor(
                        e.target.value
                      )
                    }
                  >
                    {vendedores.map(
                      (item) => (
                        <MenuItem
                          key={item.id}
                          value={item.id}
                        >
                          {item.nome}
                        </MenuItem>
                      )
                    )}
                  </Select>
                </FormControl>

                <Typography
                  variant="h6"
                  sx={{
                    mt: 3,
                    color: "#00585e",
                    fontWeight: 700,
                  }}
                >
                  Valor Total: R${" "}
                  {valorTotal.toFixed(
                    2
                  )}
                </Typography>

                <Box
                  sx={{
                    mt: 3,
                    display: "flex",
                    gap: 2,
                  }}
                >
                  <Button
                    variant="outlined"
                    onClick={() => {
                      setShowForm(false);

                      setModoEdicao(false);

                      setVendaEditandoId(null);

                      setItens([]);

                      setCliente("");

                      setVendedor("");

                      setProdutoSelecionado(
                        null
                      );

                      setQuantidade(1);

                      setMensagemComissao(
                        ""
                      );
                    }}
                  >
                    Cancelar
                  </Button>

                  <Button
                    variant="contained"
                    onClick={
                      handleFinalizar
                    }
                    disabled={
                      itens.length ===
                      0 ||
                      !cliente ||
                      !vendedor
                    }
                    sx={{
                      backgroundColor:
                        "#00585e",
                    }}
                  >
                    {modoEdicao
                      ? "Salvar Alterações"
                      : "Finalizar"}
                  </Button>
                </Box>
              </Paper>
            </Grid>
          </Grid>
        </>
      )}
    </Box>
  );
}

export default Vendas;