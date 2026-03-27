import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  CircularProgress,
  Card,
  CardContent,
  Box,
  Typography,
} from "@mui/material";
import { useEffect, useState } from "react";
import axios from "axios";
import type { CrearCuentaType } from "../types/CuentaType";
import {
  DataTableDesktop,
  type Column,
} from "../../../common/componentes/ui/datatable/DataTableDesktop";
import { Field } from "../../../common/componentes/ui/Fields/CustomFields";
import type { ListMovimientoType } from "../types/ListMovimientoType";
import { tipoOperacion } from "../../../common/constants";
import { getErrorMessage } from "../../../common/Utils";

export const ModalListDetalleCuenta = ({
  cuenta,
  open,
  handleClose,
}: {
  cuenta: CrearCuentaType | null;
  open: boolean;
  handleClose: () => void;
}) => {
  const [loading, setLoading] = useState<boolean>(false);
  const [dataMovimiento, setDataMovimiento] = useState<ListMovimientoType[]>(
    []
  );

  const columns: Column[] = [
    {
      fieldName: "fecha",
      label: "Fecha",
      minWidth: 170,
      format: (row: any) => (
        <Typography variant="subtitle2" color="darkblue">
          {new Date(row.fecha).toLocaleString("es-BO", {
            day: "2-digit",
            month: "2-digit",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit",
          })}
        </Typography>
      ),
    },
    {
      fieldName: "importe",
      label: "Importe",
      minWidth: 170,
      format: (row: any) => (
        <Typography
          variant="subtitle2"
          color={row.tipo == tipoOperacion.deposito.codigo ? "darkblue" : "red"}
        >
          {row.tipo == tipoOperacion.deposito.codigo
            ? `+ ${row.importe.toLocaleString("es-BO")}`
            : `- ${row.importe.toLocaleString("es-BO")}`}
        </Typography>
      ),
    },
  ];

  const obtenerMovPeticion = async () => {
    try {
      setLoading(true);
      const response = await axios.get(
        `${import.meta.env.VITE_BACKEND_HOST}/movimientos?nro_cuenta=${
          cuenta?.nro_cuenta
        }`
      );
      setDataMovimiento(response.data.datos);
      console.warn(
        `Movimientos de la cuenta ${cuenta?.nro_cuenta} obtenidos correctamente`
      );
    } catch (err: any) {
      alert(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };
  const cerrarCuentaDetalle = () => {
    handleClose();
    setDataMovimiento([]);
  };
  useEffect(() => {
    obtenerMovPeticion();
  }, []);

  return (
    <Dialog open={open} onClose={cerrarCuentaDetalle} maxWidth="sm" fullWidth>
      <DialogTitle>{"Detalle cuenta"}</DialogTitle>
      <DialogContent dividers>
        <Card variant="elevation">
          <CardContent>
            <Box width="100%" maxWidth={400}>
              <Field
                efectDeactive={true}
                label="Cuenta"
                value={cuenta?.nro_cuenta}
              />
              <Field
                efectDeactive={true}
                label="Nombre Cta"
                value={cuenta?.nombre}
              />
              <Field
                efectDeactive={false}
                label="Saldo"
                value={cuenta?.saldo?.toLocaleString("es-BO", {
                  style: "currency",
                  currency: "BOB",
                })}
              />
              <Field
                efectDeactive={true}
                label="Moneda"
                value={cuenta?.cod_moneda}
              />
            </Box>
          </CardContent>
        </Card>
        {!loading ? (
          <DataTableDesktop
            keyTable="list-detail-cuenta-basic"
            rows={dataMovimiento}
            columns={columns}
          />
        ) : (
          <CircularProgress />
        )}
      </DialogContent>
      <DialogActions
        sx={{
          my: 1,
          mx: 2,
        }}
      >
        <Button
          variant={"outlined"}
          disabled={loading}
          onClick={cerrarCuentaDetalle}
        >
          Cerrar
        </Button>
      </DialogActions>
    </Dialog>
  );
};
