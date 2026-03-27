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
import type { CrearCuentaType } from "../types/CuentaType";
import { tipoCuenta } from "../../../common/constants";
import type { ListMonedaType } from "../types/MonedaType";
import { Check, Close } from "@mui/icons-material";
import { getErrorMessage } from "../../../common/Utils";

export const ModalCuenta = ({
  cuenta,
  obtenerCuentasPeticion,
  open,
  handleClose,
}: {
  cuenta: CrearCuentaType | null;
  obtenerCuentasPeticion: () => void;
  open: boolean;
  handleClose: () => void;
}) => {
  const [loading, setLoading] = useState<boolean>(false);
  const [dataMoneda, setDataMoneda] = useState<ListMonedaType[]>([]);
  const {
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<CrearCuentaType>({
    defaultValues: {
      nro_cuenta: cuenta?.nro_cuenta,
      tipo: cuenta?.tipo,
      cod_moneda: cuenta?.cod_moneda,
      nombre: cuenta?.nombre,
    },
  });

  const obtenerTipoCuenta = (nro_cuenta: string | undefined): string | null => {
    if (!nro_cuenta) return null;
    if (nro_cuenta.length === 14) {
      return tipoCuenta.CUENTA_AHORRO;
    }
    if (nro_cuenta.length === 13) {
      return tipoCuenta.CUENTA_CORRIENTE;
    }
    return null;
  };

  const guardarCuentaPeticion = async (data: CrearCuentaType) => {
    const tipoCalculado = obtenerTipoCuenta(data?.nro_cuenta);

    if (!tipoCalculado) {
      alert("ocurrio un error al obtener el tipo de cuenta");
      return;
    }
    const datosEnviar = {
      ...data,
      tipo: tipoCalculado,
    };

    try {
      let response;
      if (cuenta?.nro_cuenta) {
        response = await axios.patch(
          `${import.meta.env.VITE_BACKEND_HOST}/cuentas/${cuenta?.nro_cuenta}`,
          datosEnviar
        );
      } else {
        response = await axios.post(
          `${import.meta.env.VITE_BACKEND_HOST}/cuentas`,
          datosEnviar
        );
      }
      obtenerCuentasPeticion();
      handleClose();
      alert("Se guardo correctamente la cuenta");
    } catch (err: any) {
      alert(getErrorMessage(err));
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
  }, []);

  return (
    <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
      <form onSubmit={handleSubmit(guardarCuentaPeticion)}>
        <DialogTitle>
        <Typography variant="h6" >
          {cuenta?.nro_cuenta ? "Actualizar datos cuenta" : "Registar cuenta"}
          </Typography>
        </DialogTitle>
        <DialogContent dividers>
          <Box component="div">
            <Box sx={{ display: "flex", gap: 2 }}>
              <Controller
                name={"nro_cuenta"}
                control={control}
                rules={{
                  required: "Campo requerido",
                  minLength: {
                    value: 13,
                    message: "Debe tener al menos 13 caracteres",
                  },
                  maxLength: {
                    value: 14,
                    message: "Debe tener como máximo 14 caracteres",
                  },
                }}
                render={({ field }) => (
                  <TextField
                    {...field}
                    label="Nro de cuenta"
                    variant="standard"
                    fullWidth
                    margin="normal"
                    error={!!errors.nro_cuenta}
                    helperText={
                      errors.nro_cuenta ? errors.nro_cuenta.message : ""
                    }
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
            <Controller
              name={"nombre"}
              control={control}
              rules={{
                required: "Campo requerido",
                minLength: {
                  value: 5,
                  message: "Debe tener al menos 5 caracteres",
                },
                maxLength: {
                  value: 40,
                  message: "Debe tener como máximo 40 caracteres",
                },
              }}
              render={({ field }) => (
                <TextField
                  {...field}
                  label="Titular"
                  variant="standard"
                  fullWidth
                  margin="normal"
                  error={!!errors.nombre}
                  helperText={errors.nombre ? errors.nombre.message : ""}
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
          <Button variant={"outlined"} disabled={loading} onClick={handleClose}>
            Cancelar <Close fontSize="medium"  />
          </Button>
          <Button variant={"contained"} disabled={loading} type={"submit"}>
            Aceptar <Check fontSize="medium"  />
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
};
