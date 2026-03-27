import type { ReactNode } from "react";
import {
  Box,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";

export interface Column {
  id?: string;
  fieldName: string;
  label: string;
  minWidth?: number;
  align?: "right";
  order?: boolean;
  format?: (value: any) => ReactNode;
  action?: (value: any) => ReactNode;
}

export const DataTableDesktop = ({
  keyTable,
  columns,
  rows,
  pagination,
}: {
  keyTable: string;
  columns: Column[];
  rows: any[];
  pagination?: ReactNode;
}) => {
  return (
    <>
      <TableContainer component={Paper}>
        <Table
          sx={{ minWidth: 500 }}
          size="small"
          stickyHeader
          aria-label="a dense table"
        >
          <TableHead>
            <TableRow key={`row-head-${keyTable}-0`}>
              {columns.map((column, index) => (
                <TableCell
                  key={`row-head-cell${keyTable}-${index}`}
                  align={column.align}
                  style={{ minWidth: column.minWidth }}
                >
                  <strong> {column.label}</strong>
                </TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {rows ? (
              rows.length > 0 ? (
                rows.map((row, index) => {
                  return (
                    <TableRow
                      hover
                      role="checkbox"
                      tabIndex={-1}
                      key={`row-${keyTable}-${index}`}
                    >
                      {columns.map((column: Column, index) => {
                        const value = row[column.fieldName];
                        return column.fieldName === "action" &&
                          column.action ? (
                          <TableCell
                            align={column.align}
                            key={`row-cell-${keyTable}-${index}-${index}`}
                          >
                            {column.action(row)}
                          </TableCell>
                        ) : (
                          <TableCell
                            align={column.align}
                            key={`row-cell-${keyTable}-${index}-${index}`}
                          >
                            {column.format ? column.format(row) : value}
                          </TableCell>
                        );
                      })}
                    </TableRow>
                  );
                })
              ) : (
                <TableRow>
                  <TableCell colSpan={columns.length} align="center">
                    <Typography variant="subtitle2" color="gray">
                      Sin registros
                    </Typography>
                  </TableCell>
                </TableRow>
              )
            ) : (
              <TableRow>
                <TableCell colSpan={columns.length} align="center">
                  <Typography variant="subtitle2" color="gray">
                    Ocurrio un error al obtener los datos
                  </Typography>
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>
      {pagination && (
        <Box sx={{ display: 'flex', justifyContent: 'center'}} margin={2}>{pagination}</Box> 
      )}
    </>
  );
};
