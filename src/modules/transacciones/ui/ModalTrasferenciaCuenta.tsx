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
  InputAdornment,
} from "@mui/material";
import { useEffect, useState } from "react";
import { useForm, Controller } from "react-hook-form";
import axios from "axios";
import { Check, Close } from "@mui/icons-material";
import type { ListCuentaType } from "../../cuentas/types/CuentaType";
import type { TransferenciaCuentasType } from "../Types/TransaccionType";
import { getErrorMessage } from "../../../common/Utils";

export const ModalTrasferenciaCuenta = ({
  open,
  handleClose,
}: {
  open: boolean;
  handleClose: () => void;
}) => {
  const [loading, setLoading] = useState<boolean>(false);
  const [dataCuentas, setdataCuentas] = useState<ListCuentaType[]>([]);
  const [cuentaSeleccionada, setcuentaSeleccionada] = useState(null as ListCuentaType | null);
  const {
    handleSubmit,
    control,
    formState: { errors },
    watch,
  } = useForm<TransferenciaCuentasType>({
    defaultValues: {
      nro_cuenta_destino: "",
      nro_cuenta_origen: "",
      importe: 0,
    },
  });
  const guardarMovimiento = async (data: TransferenciaCuentasType) => {
    try {
      setLoading(true);
      await axios.post(
        `${import.meta.env.VITE_BACKEND_HOST}/movimientos/transferencia`,
        data
      );
      handleClose();
      alert(
        `Se realizo correctamente la tranferencia correctamente
        `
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

  useEffect(() => {
    if (watch("nro_cuenta_origen")) {
      const cuentaSeleccionada = dataCuentas.find(
        (cuenta) => cuenta.nro_cuenta === watch("nro_cuenta_origen")
      );
      if (cuentaSeleccionada) {
        setcuentaSeleccionada(cuentaSeleccionada);
      }
    }
  }, [watch("nro_cuenta_origen")]);

  useEffect(() => {
    obtenerCuentasPeticion();
  }, []);

  return (
    <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
      <form onSubmit={handleSubmit(guardarMovimiento)}>
        <DialogTitle>
          <Typography variant="h6">{"Operacion"}</Typography>
        </DialogTitle>
        <DialogContent dividers>
          <Typography variant="subtitle2" fontWeight="bold" color="darkblue">
            CUENTA ORIGEN
          </Typography>
          <Box component="div" sx={{ mx: 4 }}>
            <Box sx={{ display: "flex", gap: 2 }}>
              <Controller
                name={"nro_cuenta_origen"}
                control={control}
                rules={{ required: "Campo requerido" }}
                render={({ field }) => (
                  <FormControl
                    fullWidth
                    margin="normal"
                    error={!!errors.nro_cuenta_origen}
                  >
                    <InputLabel>cuenta</InputLabel>
                    <Select
                      {...field}
                      label="Cuenta"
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
                    {errors.nro_cuenta_origen && (
                      <Box
                        component="span"
                        sx={{ color: "error.main", fontSize: "0.75rem" }}
                      >
                        {errors.nro_cuenta_origen.message}
                      </Box>
                    )}
                  </FormControl>
                )}
              />
            </Box>
            <TextField
              label="Saldo"
              variant="standard"
              fullWidth
              margin="normal"
              value={cuentaSeleccionada?.saldo || ""}

              InputProps={{
                readOnly: true,
                endAdornment: (
                  <InputAdornment position="end">
                    {cuentaSeleccionada?.cod_moneda || ""}
                  </InputAdornment>
                )
              }}
              disabled
            />
          </Box>
          <Box height={"20px"} />
          <Typography variant="subtitle2" fontWeight="bold" color="darkblue">
            CUENTA DESTINO
          </Typography>
          <Box component="div" sx={{ mx: 4 }}>
            <Box sx={{ display: "flex", gap: 2 }}>
              <Controller
                name={"nro_cuenta_destino"}
                control={control}
                rules={{ required: "Campo requerido" }}
                render={({ field }) => (
                  <FormControl
                    fullWidth
                    margin="normal"
                    error={!!errors.nro_cuenta_destino}
                  >
                    <InputLabel>cuenta</InputLabel>
                    <Select
                      {...field}
                      label="Cuenta"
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
                    {errors.nro_cuenta_destino && (
                      <Box
                        component="span"
                        sx={{ color: "error.main", fontSize: "0.75rem" }}
                      >
                        {errors.nro_cuenta_destino.message}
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
          </Box>
        </DialogContent>
        <DialogActions
          sx={{
            my: 1,
            mx: 2,
          }}
        >
          <Button variant={"contained"} disabled={loading} type={"submit"}>
            Aceptar <Check fontSize="medium" />
          </Button>
          <Button variant={"outlined"} disabled={loading} onClick={handleClose}>
            Cancelar <Close fontSize="medium" />
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
};
