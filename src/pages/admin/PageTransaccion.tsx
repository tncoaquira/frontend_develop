import { Box, Container, Grid, Typography } from "@mui/material";
import { TransaccionCard } from "../../modules/transacciones/ui/CardTrasaccion";
import { useState } from "react";
import { ModalOperacionCuenta } from "../../modules/transacciones/ui/ModalOperacionCuenta";
import { ModalTrasferenciaCuenta } from "../../modules/transacciones/ui/ModalTrasferenciaCuenta";

export const PageTransaccion = () => {
  const [openModalOperacion, setOpenModalOperacion] = useState(false);
  const [openModalTrasferencia, setOpenModalTrasferencia] = useState(false);

  const CerraModalOperacion = () => {
    setOpenModalOperacion(false);
  };
  const showModalOperacion = () => {
    setOpenModalOperacion(true);
  };
  const CerrarModalTransferencia = () => {
    setOpenModalTrasferencia(false);
  };
  const showModalTransferencia = () => {
    setOpenModalTrasferencia(true);
  };
  return (
    <Container maxWidth="xl">
      <Box height={40} />
      <Typography variant="h5" gutterBottom>
        Transacciones
      </Typography>
      <Typography variant="subtitle2" color="text.secondary" gutterBottom>
        Realizar diferentes transacciones a cuentas.
      </Typography>
      <Box height={40} />
      <Grid container spacing={3} mt={1}>
        <TransaccionCard
          title="Depósitos / Retiros de cuentas"
          description="Realizar depósitos o retiros a las diferentes cuentas"
          onClick={showModalOperacion}
        />
        <TransaccionCard
          title="Transferencias entre cuentas"
          description="Realizar transferencias entre diferentes cuentas"
          onClick={showModalTransferencia}
        />
      </Grid>
      {openModalOperacion && (
        <ModalOperacionCuenta
          open={openModalOperacion}
          handleClose={CerraModalOperacion}
        />
      )}
      {openModalTrasferencia && (
        <ModalTrasferenciaCuenta
          open={openModalTrasferencia}
          handleClose={CerrarModalTransferencia}
        />
      )}
    </Container>
  );
};

export default PageTransaccion;
