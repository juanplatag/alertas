
export async function  downloadFile(
    urlData: string,
    archivourl: string
  ): void {
    
    const fileUrl = urlData; // URL del archivo
    const response = await fetch(fileUrl);
    const blob = await response.blob();
    const url = window.URL.createObjectURL(blob);
    
    const a = document.createElement("a");
    a.href = url;
    a.download = archivourl; // Nombre con el que se guardará
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
  
  }
  