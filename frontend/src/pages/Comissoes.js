import React, {
  useState,
} from "react";

import axios from "axios";

import {
  Alert,
  Box,
  Button,
  CircularProgress,
  Paper,
  Snackbar,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Typography,
} from "@mui/material";

import SearchIcon from "@mui/icons-material/Search";

function Comissoes() {
  const [dataInicio, setDataInicio] =
    useState("");

  const [dataFim, setDataFim] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  const [comissoes, setComissoes] =
    useState([]);

  const [mensagem, setMensagem] =
    useState("");

  const [tipoMensagem, setTipoMensagem] =
    useState("success");

  const [openMensagem, setOpenMensagem] =
    useState(false);

  const API_VENDAS =
    process.env.REACT_APP_API_URL
      ? `${process.env.REACT_APP_API_URL}/api/vendas/`
      : "http://localhost:8000/api/vendas/";

  const API_PARAMETROS =
    process.env.REACT_APP_API_URL
      ? `${process.env.REACT_APP_API_URL}/api/parametros-comissao/`
      : "http://localhost:8000/api/parametros-comissao/";

  const abrirMensagem = (
    texto,
    tipo = "success"
  ) => {
    setMensagem(texto);

    setTipoMensagem(tipo);

    setOpenMensagem(true);
  };

  const fecharMensagem = () => {
    setOpenMensagem(false);
  };

  const arredondar = (valor) => {
    return Number(
      Number(valor || 0).toFixed(2)
    );
  };

  const formatarMoeda = (valor) => {
    return Number(valor || 0).toLocaleString(
      "pt-BR",
      {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      }
    );
  };

  const obterNomeDiaSemana = (
    dataString
  ) => {
    const data = new Date(dataString);

    const dias = [
      "Domingo",
      "Segunda Feira",
      "Terça Feira",
      "Quarta Feira",
      "Quinta Feira",
      "Sexta Feira",
      "Sábado",
    ];

    return dias[data.getDay()];
  };

  const calcularComissaoComRegra = (
    percentualProduto,
    totalItem,
    regraDia
  ) => {
    let percentualAplicado =
      Number(percentualProduto);

    if (regraDia) {
      const min = Number(
        regraDia.min_percentual
      );

      const max = Number(
        regraDia.max_percentual
      );

      if (percentualAplicado < min) {
        percentualAplicado = min;
      }

      if (percentualAplicado > max) {
        percentualAplicado = max;
      }
    }

    return arredondar(
      totalItem *
        (percentualAplicado / 100)
    );
  };

  const handleBuscar = async () => {
    if (!dataInicio || !dataFim) {
      abrirMensagem(
        "Informe a data inicial e final.",
        "warning"
      );

      return;
    }

    try {
      setLoading(true);

      const [
        responseVendas,
        responseParametros,
      ] = await Promise.all([
        axios.get(API_VENDAS),
        axios.get(API_PARAMETROS),
      ]);

      const vendas =
        responseVendas.data || [];

      const parametros =
        responseParametros.data || [];

      // FILTRO DE DATAS
      const vendasFiltradas =
        vendas.filter((venda) => {
          const dataVenda =
            new Date(venda.data_hora);

          const inicio = new Date(
            `${dataInicio}T00:00:00`
          );

          const fim = new Date(
            `${dataFim}T23:59:59`
          );

          return (
            dataVenda >= inicio &&
            dataVenda <= fim
          );
        });

      const agrupado = {};

      vendasFiltradas.forEach(
        (venda) => {
          const vendedorId =
            venda.vendedor;

          // CRIA O AGRUPAMENTO
          if (
            !agrupado[vendedorId]
          ) {
            agrupado[vendedorId] = {
              vendedor_id:
                vendedorId,

              nome:
                venda.vendedor_nome,

              // QUANTIDADE DE VENDAS
              total_vendas: 0,

              // VALOR TOTAL VENDIDO
              valor_total_vendido: 0,

              // TOTAL COMISSÕES
              total_comissao: 0,
            };
          }

          // SOMA QUANTIDADE DE VENDAS
          agrupado[
            vendedorId
          ].total_vendas += 1;

          // SOMA VALOR TOTAL VENDIDO
          agrupado[
            vendedorId
          ].valor_total_vendido +=
            arredondar(
              venda.valor_total || 0
            );

          // DIA DA SEMANA
          const diaSemana =
            obterNomeDiaSemana(
              venda.data_hora
            );

          // REGRA CONFIGURADA
          const regraDia =
            parametros.find(
              (p) =>
                p.dia_semana ===
                diaSemana
            );

          // SOMA COMISSÕES DE TODOS OS ITENS
          venda.itens.forEach(
            (item) => {
              const totalItem =
                arredondar(
                  Number(
                    item.quantidade
                  ) *
                    Number(
                      item.preco_unitario
                    )
                );

              const percentualProduto =
                Number(
                  item.percentual_comissao
                );

              const valorComissao =
                calcularComissaoComRegra(
                  percentualProduto,
                  totalItem,
                  regraDia
                );

              agrupado[
                vendedorId
              ].total_comissao =
                arredondar(
                  agrupado[
                    vendedorId
                  ].total_comissao +
                    valorComissao
                );
            }
          );
        }
      );

      const resultado =
        Object.values(agrupado);

      setComissoes(resultado);

      if (resultado.length === 0) {
        abrirMensagem(
          "Nenhum resultado encontrado.",
          "info"
        );
      } else {
        abrirMensagem(
          "Comissões calculadas com sucesso."
        );
      }
    } catch (error) {
      console.error(
        "Erro ao buscar comissões",
        error
      );

      abrirMensagem(
        "Erro ao calcular comissões.",
        "error"
      );
    } finally {
      setLoading(false);
    }
  };

  // TOTAL DE VENDAS = QUANTIDADE DE VENDAS
  const totalQuantidadeVendas =
    comissoes.reduce(
      (acc, item) =>
        acc +
        Number(
          item.total_vendas || 0
        ),
      0
    );

  // TOTAL VENDIDO
  const totalValorVendido =
    comissoes.reduce(
      (acc, item) =>
        acc +
        Number(
          item.valor_total_vendido ||
            0
        ),
      0
    );

  // TOTAL COMISSÕES
  const totalComissoes =
    comissoes.reduce(
      (acc, item) =>
        acc +
        Number(
          item.total_comissao || 0
        ),
      0
    );

  return (
    <Box
      sx={{
        width: "100%",
      }}
    >
      {/* ALERTA */}
      <Snackbar
        open={openMensagem}
        autoHideDuration={4000}
        onClose={fecharMensagem}
        anchorOrigin={{
          vertical: "top",
          horizontal: "right",
        }}
      >
        <Alert
          severity={tipoMensagem}
          onClose={fecharMensagem}
          variant="filled"
        >
          {mensagem}
        </Alert>
      </Snackbar>

      {/* HEADER */}
      <Box
        sx={{
          display: "flex",
          justifyContent:
            "space-between",

          alignItems: "center",

          mb: 3,

          gap: 2,

          flexWrap: "wrap",
        }}
      >
        <Typography
          variant="h5"
          sx={{
            color: "#00585e",
            fontWeight: 700,
          }}
        >
          Relatório de Comissões
        </Typography>

        {/* FILTROS */}
        <Box
          sx={{
            display: "flex",
            gap: 2,
            alignItems: "center",
            flexWrap: "wrap",
          }}
        >
          <TextField
            label="Data Início"
            type="date"
            value={dataInicio}
            onChange={(e) =>
              setDataInicio(
                e.target.value
              )
            }
            InputLabelProps={{
              shrink: true,
            }}
            size="small"
          />

          <TextField
            label="Data Fim"
            type="date"
            value={dataFim}
            onChange={(e) =>
              setDataFim(
                e.target.value
              )
            }
            InputLabelProps={{
              shrink: true,
            }}
            size="small"
          />

          <Button
            variant="contained"
            onClick={handleBuscar}
            disabled={
              !dataInicio ||
              !dataFim
            }
            sx={{
              backgroundColor:
                "#00585e",

              minWidth: "40px",

              width: "40px",

              height: "40px",

              "&:hover": {
                backgroundColor:
                  "#00454a",
              },
            }}
          >
            <SearchIcon />
          </Button>
        </Box>
      </Box>

      {/* LOADING */}
      {loading && (
        <Box
          sx={{
            display: "flex",
            justifyContent:
              "center",

            mt: 4,
          }}
        >
          <CircularProgress />
        </Box>
      )}

      {/* TABELA */}
      {!loading &&
        comissoes.length > 0 && (
          <TableContainer
            component={Paper}
            sx={{
              width: "100%",
              boxShadow: 1,
            }}
          >
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell
                    sx={{
                      fontWeight: 700,
                    }}
                  >
                    Cod
                  </TableCell>

                  <TableCell
                    sx={{
                      fontWeight: 700,
                    }}
                  >
                    Vendedor
                  </TableCell>

                  <TableCell
                    align="center"
                    sx={{
                      fontWeight: 700,
                    }}
                  >
                    Qtde Vendas
                  </TableCell>

                  <TableCell
                    align="right"
                    sx={{
                      fontWeight: 700,
                    }}
                  >
                    Valor Vendido
                  </TableCell>

                  <TableCell
                    align="right"
                    sx={{
                      fontWeight: 700,
                    }}
                  >
                    Total Comissões
                  </TableCell>
                </TableRow>
              </TableHead>

              <TableBody>
                {comissoes.map(
                  (item) => (
                    <TableRow
                      key={
                        item.vendedor_id
                      }
                      hover
                    >
                      <TableCell>
                        {
                          item.vendedor_id
                        }
                      </TableCell>

                      <TableCell>
                        {item.nome}
                      </TableCell>

                      <TableCell align="center">
                        {
                          item.total_vendas
                        }
                      </TableCell>

                      <TableCell align="right">
                        R${" "}
                        {formatarMoeda(
                          item.valor_total_vendido
                        )}
                      </TableCell>

                      <TableCell align="right">
                        R${" "}
                        {formatarMoeda(
                          item.total_comissao
                        )}
                      </TableCell>
                    </TableRow>
                  )
                )}

                {/* TOTAL GERAL */}
                <TableRow
                  sx={{
                    backgroundColor:
                      "#f1f1f1",
                  }}
                >
                  <TableCell
                    colSpan={2}
                    sx={{
                      fontWeight: 700,
                      color: "#00585e",
                    }}
                  >
                    TOTAL GERAL
                  </TableCell>

                  <TableCell
                    align="center"
                    sx={{
                      fontWeight: 700,
                      color: "#00585e",
                    }}
                  >
                    {
                      totalQuantidadeVendas
                    }
                  </TableCell>

                  <TableCell
                    align="right"
                    sx={{
                      fontWeight: 700,
                      color: "#00585e",
                    }}
                  >
                    R${" "}
                    {formatarMoeda(
                      totalValorVendido
                    )}
                  </TableCell>

                  <TableCell
                    align="right"
                    sx={{
                      fontWeight: 700,
                      color: "#00585e",
                    }}
                  >
                    R${" "}
                    {formatarMoeda(
                      totalComissoes
                    )}
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </TableContainer>
        )}

      {/* SEM RESULTADO */}
      {!loading &&
        comissoes.length === 0 && (
          <Typography
            sx={{
              mt: 4,
              color: "#666",
            }}
          >
            Nenhum resultado encontrado.
          </Typography>
        )}
    </Box>
  );
}

export default Comissoes;