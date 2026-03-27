

export interface TransferenciaCuentasType {
    nro_cuenta_origen?: string
    nro_cuenta_destino: string
    importe: number
}

export interface CrearOperacionCuentaType {
    nro_cuenta?: string
    tipo_operacion: string
    importe: number
    cod_moneda?: string
}