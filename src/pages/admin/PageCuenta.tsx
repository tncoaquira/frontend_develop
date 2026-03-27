import {
  Box,
  Button,
  Card,
  CardContent,
  CircularProgress,
  IconButton,
  Pagination,
  Stack,
  Typography,
} from "@mui/material";
import { useEffect, useState } from "react";
import Container from "@mui/material/Container";
import axios from "axios";
import type {
  CrearCuentaType,
  ListCuentaType,
} from "../../modules/cuentas/types/CuentaType";
import {
  DataTableDesktop,
  type Column,
} from "../../common/componentes/ui/datatable/DataTableDesktop";
import { ModalCuenta } from "../../modules/cuentas/ui/ModalCuenta";
import { ModalListDetalleCuenta } from "../../modules/cuentas/ui/ModalListDetalleCuenta";
import { CurrencyExchange } from "@mui/icons-material";

export const PageCuenta = () => {
  const [dataCuenta, setDataCuentas] = useState<ListCuentaType[]>([]);
  const [cuenta, setCuenta] = useState<CrearCuentaType | null>(null);
  const [loading, setLoading] = useState(false);
  const [openModalCuenta, setOpenModalCuenta] = useState(false);
  const [openModalDetalleCuenta, setOpenDetalleCuenta] = useState(false);

  const [page, setPage] = useState(1);
  const [nroPage, setNroPage] = useState(1);
  const limitPage = 5;

  const columns: Column[] = [
    { fieldName: "tipo", label: "Tipo", minWidth: 170 },
    { fieldName: "nro_cuenta", label: "Cuenta", minWidth: 170 },
    { fieldName: "nombre", label: "Titular", minWidth: 170 },
    {
      fieldName: "saldo",
      label: "Saldo",
      minWidth: 170,
      align: "right",
      format: (row: any) => <>{row.saldo.toLocaleString("es-BO")}</>,
    },
    {
      fieldName: "action",
      label: "Movimientos",
      action: (object: CrearCuentaType) => (
        <Box
          sx={{ display: "flex", alignItems: "center", textAlign: "center" }}
        >
          <IconButton
            aria-label="ver-mov"
            color="primary"
            onClick={() => {
              verMovimiento(object);
            }}
          >
            <CurrencyExchange fontSize="inherit" />
          </IconButton>
        </Box>
      ),
    },
  ];

  const verMovimiento = (cuenta: CrearCuentaType) => {
    setCuenta(cuenta);
    setOpenDetalleCuenta(true);
  };

  const obtenerCuentasPeticion = async () => {
    try {
      setLoading(true);
      const response = await axios.get(
        `${
          import.meta.env.VITE_BACKEND_HOST
        }/cuentas?page=${page}&page_size=${limitPage}`
      );
      setDataCuentas(response.data.datos);
      const nroPage = Math.ceil(response.data.total / limitPage);
      setNroPage(nroPage);
    } catch (err: any) {
      alert(
        err.response?.data?.detail ||
          err.response?.data?.message ||
          err.message ||
          "ocurrio un error al obtener los destinos"
      );
    } finally {
      setLoading(false);
    }
  };
  const handleChange = (event: React.ChangeEvent<unknown>, value: number) => {
    setPage(value);
  };
  const crearCuenta = () => {
    setCuenta(null);
    setOpenModalCuenta(true);
  };

  const CerraModalCuenta = () => {
    setOpenModalCuenta(false);
  };

  const CerrarModalCuentaDet = () => {
    setOpenDetalleCuenta(false);
  };
  useEffect(() => {
    obtenerCuentasPeticion();
  }, [page]);

  return (
    <Container maxWidth="xl">
      <Box height={"40px"} />
      <Typography variant="h5" gutterBottom>
        Cuentas
      </Typography>
      <Typography variant="subtitle2" color="gray">
        Gestiona cuentas registrados en el sistema, consulta o crea registros.
      </Typography>
      <Box height="10px" />
      <Box sx={{ display: "flex", justifyContent: "end" }}>
        <div>
          <Button variant={"contained"} type={"submit"} onClick={crearCuenta}>
            Registrar cuenta
          </Button>
        </div>
      </Box>
      <Box height="10px" />
      {!loading ? (
        <Card variant="outlined">
          <CardContent>
            <DataTableDesktop
              keyTable="list-cuenta-basic"
              rows={dataCuenta}
              columns={columns}
              pagination={
                <Stack spacing={2}>
                  <Pagination
                    count={nroPage}
                    shape="rounded"
                    size="small"
                    onChange={handleChange}
                  />
                </Stack>
              }
            />
          </CardContent>
        </Card>
      ) : (
        <CircularProgress />
      )}
      {openModalCuenta && (
        <ModalCuenta
          cuenta={cuenta}
          obtenerCuentasPeticion={obtenerCuentasPeticion}
          open={openModalCuenta}
          handleClose={CerraModalCuenta}
        />
      )}
      {openModalDetalleCuenta && (
        <ModalListDetalleCuenta
          cuenta={cuenta}
          open={openModalDetalleCuenta}
          handleClose={CerrarModalCuentaDet}
        />
      )}
    </Container>
  );
};
export default PageCuenta;
