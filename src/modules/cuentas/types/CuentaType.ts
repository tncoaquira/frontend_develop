import type { ReactNode } from "react"

export interface ListCuentaType {
    nro_cuenta: string
    saldo: number
    cod_moneda: string
    tipo: string
    nombre: string
    action?:ReactNode
}

export interface CrearCuentaType {
    nro_cuenta?: string
    saldo?: number
    cod_moneda: string
    tipo?: string
    nombre: string
    costo: number
}
