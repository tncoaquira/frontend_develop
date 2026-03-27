import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  TextField,
  MenuItem,
  Select,
  FormControl,
  InputLabel,
  Typography,
} from "@mui/material";
import { useEffect, useState } from "react";
import { useForm, Controller } from "react-hook-form";
import axios from "axios";
import { tipoOperacion } from "../../../common/constants";
import { Check, Close } from "@mui/icons-material";
import type { ListCuentaType } from "../../cuentas/types/CuentaType";
import type { CrearOperacionCuentaType } from "../Types/TransaccionType";
import { getErrorMessage } from "../../../common/Utils";
import type { ListMonedaType } from "../../cuentas/types/MonedaType";

export const ModalOperacionCuenta = ({
  open,
  handleClose,
}: {
  open: boolean;
  handleClose: () => void;
}) => {
  const [loading, setLoading] = useState<boolean>(false);
  const [tipoOperacionEst, setTipoOperacion] = useState<string | null>(null);
  const [dataCuentas, setdataCuentas] = useState<ListCuentaType[]>([]);
  const [dataMoneda, setDataMoneda] = useState<ListMonedaType[]>([]);
  const {
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<CrearOperacionCuentaType>({
    defaultValues: {
      nro_cuenta: "",
      importe: 0,
    },
  });
  const guardarMovimiento = async (data: CrearOperacionCuentaType) => {
    const datosEnviar = {
      ...data,
      tipo_operacion: tipoOperacionEst,
    };

    try {
      setLoading(true);
      await axios.post(
        `${import.meta.env.VITE_BACKEND_HOST}/movimientos`,
        datosEnviar
      );
      handleClose();
      alert(
        `Se realizo correctamente el ${
          tipoOperacionEst == tipoOperacion.deposito.codigo
            ? tipoOperacion.deposito.nombre
            : tipoOperacion.retiro.nombre
        }`
      );
    } catch (err: any) {
      alert(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  const obtenerCuentasPeticion = async () => {
    try {
      setLoading(true);
      const response = await axios.get(
        `${import.meta.env.VITE_BACKEND_HOST}/cuentas?page=${1}&page_size=${10}`
      );
      setdataCuentas(response.data.datos);
    } catch (err: any) {
      alert(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  const obtenerMonedasPeticion = async () => {
    try {
      setLoading(true);
      const response = await axios.get(
        `${import.meta.env.VITE_BACKEND_HOST}/monedas`
      );
      setDataMoneda(response.data.datos);
    } catch (err: any) {
      alert(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    obtenerMonedasPeticion();
    obtenerCuentasPeticion();
  }, []);

  return (
    <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
      <form onSubmit={handleSubmit(guardarMovimiento)}>
        <DialogTitle>
          <Typography variant="h6">{"Operacion"}</Typography>
        </DialogTitle>
        <DialogContent dividers>
          <Box component="div">
            <Box sx={{ display: "flex", gap: 2 }}>
              <Controller
                name={"nro_cuenta"}
                control={control}
                rules={{ required: "Campo requerido" }}
                render={({ field }) => (
                  <FormControl
                    fullWidth
                    margin="normal"
                    error={!!errors.nro_cuenta}
                  >
                    <InputLabel>cuenta</InputLabel>
                    <Select
                      {...field}
                      label="cuenta"
                      variant="standard"
                      disabled={loading}
                      renderValue={(value) => {
                        const cuenta = dataCuentas.find(
                          (c) => c.nro_cuenta === value
                        );
                        return cuenta
                          ? `${cuenta.nro_cuenta}  (${cuenta.cod_moneda})`
                          : value;
                      }}
                      fullWidth
                    >
                      {dataCuentas.map((cuenta) => (
                        <MenuItem
                          key={cuenta.nro_cuenta}
                          value={cuenta.nro_cuenta}
                        >
                          {cuenta.nro_cuenta}
                        </MenuItem>
                      ))}
                    </Select>

                    {errors.nro_cuenta && (
                      <Box
                        component="span"
                        sx={{ color: "error.main", fontSize: "0.75rem" }}
                      >
                        {errors.nro_cuenta.message}
                      </Box>
                    )}
                  </FormControl>
                )}
              />
            </Box>
            <Controller
              name={"importe"}
              control={control}
              rules={{
                required: "Campo requerido",
              }}
              render={({ field }) => (
                <TextField
                  {...field}
                  label="Importe"
                  variant="standard"
                  fullWidth
                  margin="normal"
                  error={!!errors.importe}
                  helperText={errors.importe ? errors.importe.message : ""}
                />
              )}
            />
            <Controller
              name={"cod_moneda"}
              control={control}
              rules={{ required: "Campo requerido" }}
              render={({ field }) => (
                <FormControl
                  fullWidth
                  margin="normal"
                  error={!!errors.cod_moneda}
                >
                  <InputLabel>Moneda</InputLabel>
                  <Select
                    {...field}
                    label="Moneda"
                    variant="standard"
                    disabled={loading}
                    fullWidth
                  >
                    {dataMoneda.map((moneda) => (
                      <MenuItem
                        key={moneda.cod_moneda}
                        value={moneda.cod_moneda}
                      >
                        {moneda.nombre} ({moneda.cod_moneda})
                      </MenuItem>
                    ))}
                  </Select>
                  {errors.cod_moneda && (
                    <Box
                      component="span"
                      sx={{ color: "error.main", fontSize: "0.75rem" }}
                    >
                      {errors.cod_moneda.message}
                    </Box>
                  )}
                </FormControl>
              )}
            />
          </Box>
        </DialogContent>
        <DialogActions
          sx={{
            my: 1,
            mx: 2,
          }}
        >
          <Button
            variant={"contained"}
            disabled={loading}
            onClick={() => setTipoOperacion(tipoOperacion.deposito.codigo)}
            type={"submit"}
          >
            Depositar <Check fontSize="medium" />
          </Button>
          <Button
            variant={"contained"}
            disabled={loading}
            onClick={() => setTipoOperacion(tipoOperacion.retiro.codigo)}
            type={"submit"}
          >
            Retirar <Check fontSize="medium" />
          </Button>
          <Button variant={"outlined"} disabled={loading} onClick={handleClose}>
            Cancelar <Close fontSize="medium" />
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
};
