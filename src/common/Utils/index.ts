export function getErrorMessage(err: any): string {
    const detail = err?.response?.data?.detail;
    
    if (Array.isArray(detail)) {
      return detail.map((item: any) => item.msg).join("\n");
    }
  
    if (typeof detail === "string") {
      return detail;
    }
  
    if (err?.response?.data?.message) {
      return err.response.data.message;
    }
  
    if (err?.message) {
      return err.message;
    }
  
    return "Ocurrió un error al realizar la operación";
  }
  