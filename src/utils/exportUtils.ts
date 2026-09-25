// Export utilities for DataGrid component
import { saveAs } from "file-saver";
import * as XLSX from "xlsx";
// import jsPDF from 'jspdf';
// import autoTable from 'jspdf-autotable';
import {
  ExportData,
  ExcelExportOptions,
  PDFExportOptions,
  ExportResult,
  ExportColumn,
} from "@/types";
import { dateFormater } from "./helpers";

/**
 * Converts hex color to RGB format for Excel
 */
const hexToRgb = (hex: string): string => {
  // Remove # if present
  hex = hex.replace("#", "");

  // Convert 3-digit hex to 6-digit
  if (hex.length === 3) {
    hex = hex
      .split("")
      .map((char) => char + char)
      .join("");
  }

  return hex.toUpperCase();
};

/**
 * Formats data value based on column type and formatter
 */
const formatCellValue = (value: any, column: ExportColumn): string | number => {
  // if (column.formatter) {
  //   return column.formatter(value);
  // }

  if (value === null || value === undefined) {
    return "";
  }

  switch (column.type) {
    case "date":
      return dateFormater(value) || "";
    case "boolean":
      return value ? "Yes" : "No";
    case "number":
      return typeof value === "number" ? value : parseFloat(value) || 0;
    default:
      return String(value);
  }
};

type PrimitiveOrArray =
  | string
  | number
  | boolean
  | null
  | undefined
  | PrimitiveOrArray[];

const extractValue = (item: any): PrimitiveOrArray => {
  // If item is null/undefined, return as is
  if (item == null) return item;

  // If item is a React element object with props.children
  if (typeof item === "object" && "props" in item && "children" in item.props) {
    return extractValue(item.props.children); // recursively unwrap
  }

  // If item is an array, map recursively
  if (Array.isArray(item)) {
    return item.map(extractValue);
  }

  // Otherwise, return the primitive value
  return item;
};

/**
 * Gets nested property value from object using dot notation
 */
const getNestedValue = (obj: any, path: string): any => {
  return path.split(".").reduce((current, prop) => current?.[prop], obj);
};

/**
 * Filters columns based on visibility and export options
 */
const getExportColumns = (
  columns: ExportColumn[],
  selectedColumnsOnly: boolean = true
): ExportColumn[] => {
  if (!columns || !Array.isArray(columns)) {
    console.warn("Invalid columns provided to getExportColumns");
    return [];
  }

  const result = columns.filter((column) => {
    return selectedColumnsOnly ? column.show : true;
  });

  // console.log('getExportColumns: filtered', result.length, 'columns from', columns.length, 'total');
  return result;
};

/**
 * Prepares data for export based on columns and options
 */
const prepareExportData = (
  data: any[],
  columns: ExportColumn[],
  selectedRowsOnly: boolean = false,
  selectedRecords: any[] = []
): any[][] => {
  // Validate inputs
  if (!data || !Array.isArray(data)) {
    console.warn("Invalid data array provided to prepareExportData");
    return [];
  }

  if (!columns || !Array.isArray(columns) || columns.length === 0) {
    console.warn("Invalid columns array provided to prepareExportData");
    return [];
  }

  const exportData =
    selectedRowsOnly && selectedRecords && selectedRecords.length > 0
      ? selectedRecords
      : data;

  if (exportData.length === 0) {
    console.warn("No data to export");
    return [];
  }

  const result = exportData.map((row) => {
    return columns.map((column) => {
      const value = getNestedValue(row, column.fieldName);

      if (column.formatter) {
        // pass row + context
        //@ts-ignore
        return column.formatter(row, "export");
      }

      return formatCellValue(value, column);
    });
  });

  const finalResult: any = result.map((row) => extractValue(row));

  // console.log('prepareExportData: processed', let finalRlength, 'rows with', columns.length, 'columns');
  return finalResult;
};

/**
 * Exports data to Excel format
 */
export const exportToExcel = async (
  exportData: ExportData,
  options: ExcelExportOptions = {}
): Promise<ExportResult> => {
  try {
    const {
      filename = "export",
      sheetName = "Sheet1",
      includeHeader = true,
      selectedColumnsOnly = true,
      selectedRowsOnly = false,
      includeTimestamp = true,
      autoWidth = true,
    } = options;

    // console.log('Starting Excel export with', exportData?.data?.length || 0, 'rows and', exportData?.columns?.length || 0, 'columns');

    // Validate input data
    if (!exportData || !exportData.columns || !exportData.data) {
      return {
        success: false,
        error: "Invalid export data: missing columns or data",
      };
    }

    if (exportData.data.length === 0) {
      return {
        success: false,
        error: "No data available for export",
      };
    }

    // console.log(exportData.columns,"exportData.columns")

    // Filter columns
    const exportColumns = getExportColumns(
      exportData.columns,
      selectedColumnsOnly
    );

    if (exportColumns.length === 0) {
      return {
        success: false,
        error: "No columns selected for export",
      };
    }

    // Prepare data
    const data = prepareExportData(
      exportData.data,
      exportColumns,
      selectedRowsOnly,
      exportData.selectedRecords
    );

    if (data.length === 0) {
      return {
        success: false,
        error: "No data rows prepared for export",
      };
    }

    // Create workbook
    const wb = XLSX.utils.book_new();

    // Prepare worksheet data
    const wsData: any[][] = [];

    // Add headers if required
    if (includeHeader) {
      wsData.push(exportColumns.map((col) => col.name));
    }

    // Add data rows
    wsData.push(...data);

    // console.log('Worksheet Data prepared:', wsData.length, 'rows');

    // Create worksheet
    const ws = XLSX.utils.aoa_to_sheet(wsData);

    // Auto-size columns
    // const colWidths = exportColumns.map((col) => ({
    //   wch: Math.max(col.name.length, col.width || 15),
    // }));
    // Auto calculate column widths based on header + data
    const colWidths = exportColumns.map((col, colIndex) => {
      // Start with header width
      let maxLength = col.name ? col.name.toString().length : 10;

      // Compare with data in this column
      data.forEach((row) => {
        const value = row[colIndex];
        if (value !== undefined && value !== null) {
          const cellLength = value.toString().length;
          if (cellLength > maxLength) maxLength = cellLength;
        }
      });

      // Set width with some padding
      return { wch: Math.min(maxLength + 5, 50) }; // Limit to max 50 chars width
    });
    ws["!cols"] = colWidths;

    // Apply styling to cells
    if (includeHeader && wsData.length > 0) {
      // console.log('Applying styling to Excel cells...');

      try {
        // Style header row
        for (let col = 0; col < exportColumns.length; col++) {
          const cellAddress = XLSX.utils.encode_cell({ r: 0, c: col });
          if (!ws[cellAddress]) {
            // Create cell if it doesn't exist
            ws[cellAddress] = { v: exportColumns[col].name, t: "s" };
          }

          try {
            // Create a new cell object to avoid extensibility issues
            const cellValue = ws[cellAddress].v;
            const cellType = ws[cellAddress].t || "s";

            ws[cellAddress] = {
              v: cellValue,
              t: cellType,
              s: {
                fill: {
                  fgColor: { rgb: "F3F4F6" }, // Light gray background for headers
                },
                font: {
                  bold: true,
                  color: { rgb: "1F2937" }, // Dark gray text
                },
                border: {
                  top: { style: "thin", color: { rgb: "D1D5DB" } },
                  bottom: { style: "thin", color: { rgb: "D1D5DB" } },
                  left: { style: "thin", color: { rgb: "D1D5DB" } },
                  right: { style: "thin", color: { rgb: "D1D5DB" } },
                },
                alignment: {
                  horizontal: "center",
                  vertical: "center",
                },
              },
            };
          } catch (error) {
            console.warn(`Error styling header cell ${cellAddress}:`, error);
          }
        }

        // Style data rows with alternating colors
        const startRow = includeHeader ? 1 : 0;
        for (let row = startRow; row < wsData.length; row++) {
          const isEvenRow = (row - startRow) % 2 === 0;
          const bgColor = isEvenRow ? "FFFFFF" : "F9FAFB"; // White and very light gray alternating

          for (let col = 0; col < exportColumns.length; col++) {
            const cellAddress = XLSX.utils.encode_cell({ r: row, c: col });
            if (!ws[cellAddress]) {
              // Create cell if it doesn't exist
              const dataValue =
                wsData[row] && wsData[row][col] !== undefined
                  ? wsData[row][col]
                  : "";
              ws[cellAddress] = {
                v: dataValue,
                t: typeof dataValue === "number" ? "n" : "s",
              };
            }

            try {
              // Create a new cell object to avoid extensibility issues
              const cellValue = ws[cellAddress].v;
              const cellType = ws[cellAddress].t || "s";

              ws[cellAddress] = {
                v: cellValue,
                t: cellType,
                s: {
                  fill: {
                    fgColor: { rgb: bgColor },
                  },
                  font: {
                    color: { rgb: "1F2937" }, // Dark gray text
                  },
                  border: {
                    top: { style: "thin", color: { rgb: "E5E7EB" } },
                    bottom: { style: "thin", color: { rgb: "E5E7EB" } },
                    left: { style: "thin", color: { rgb: "E5E7EB" } },
                    right: { style: "thin", color: { rgb: "E5E7EB" } },
                  },
                  alignment: {
                    horizontal: "left",
                    vertical: "center",
                  },
                },
              };
            } catch (error) {
              console.warn(`Error styling data cell ${cellAddress}:`, error);
            }
          }
        }

        // console.log('Cell styling applied successfully to', wsData.length, 'rows');
      } catch (error) {
        console.warn("Error applying cell styling:", error);
        // Continue without styling if there's an error
      }
    }

    // Add worksheet to workbook
    XLSX.utils.book_append_sheet(wb, ws, sheetName);

    // Generate filename with timestamp
    const timestamp = includeTimestamp
      ? `_${new Date().toISOString().slice(0, 19).replace(/:/g, "-")}`
      : "";
    const finalFilename = `${filename}${timestamp}.xlsx`;

    // Save file
    const wbout = XLSX.write(wb, { bookType: "xlsx", type: "array" });
    const blob = new Blob([wbout], { type: "application/octet-stream" });
    saveAs(blob, finalFilename);

    return {
      success: true,
      message: "Excel file exported successfully",
      filename: finalFilename,
    };
  } catch (error) {
    console.error("Excel export error:", error);
    return {
      success: false,
      error:
        error instanceof Error ? error.message : "Failed to export Excel file",
    };
  }
};

/**
 * Exports data to PDF format
 */
export const exportToPDF = async (
  exportData: ExportData,
  options: PDFExportOptions = {}
): Promise<ExportResult> => {
  try {
    const {
      filename = "export",
      title = "Data Export",
      pageOrientation = "landscape",
      fontSize = 8,
      selectedColumnsOnly = true,
      selectedRowsOnly = false,
      includeTimestamp = true,
      headerColor = "#f3f4f6",
      alternateRowColor = "#f9fafb",
    } = options;

    // Filter columns
    const exportColumns = getExportColumns(
      exportData.columns,
      selectedColumnsOnly
    );

    if (exportColumns.length === 0) {
      return {
        success: false,
        error: "No columns selected for export",
      };
    }

    // Prepare data
    const data = prepareExportData(
      exportData.data,
      exportColumns,
      selectedRowsOnly,
      exportData.selectedRecords
    );

    // // Create PDF
    // const doc = new jsPDF({
    //   orientation: pageOrientation,
    //   unit: 'mm',
    //   format: 'a4'
    // });

    // // Add title
    // doc.setFontSize(16);
    // doc.text(title, 14, 20);

    // // Add timestamp
    // if (includeTimestamp) {
    //   doc.setFontSize(10);
    //   doc.text(`Generated on: ${new Date().toLocaleString()}`, 14, 30);
    // }

    // // Create table
    // autoTable(doc, {
    //   head: [exportColumns.map(col => col.name)],
    //   body: data,
    //   startY: includeTimestamp ? 35 : 25,
    //   styles: {
    //     fontSize: fontSize,
    //     cellPadding: 2
    //   },
    //   headStyles: {
    //     fillColor: headerColor,
    //     textColor: '#374151',
    //     fontStyle: 'bold'
    //   },
    //   alternateRowStyles: {
    //     fillColor: alternateRowColor
    //   },
    //   columnStyles: exportColumns.reduce((acc, col, index) => {
    //     acc[index] = {
    //       cellWidth: col.width ? col.width / 4 : 'auto'
    //     };
    //     return acc;
    //   }, {} as any)
    // });

    // Generate filename with timestamp
    const timestamp = includeTimestamp
      ? `_${new Date().toISOString().slice(0, 19).replace(/:/g, "-")}`
      : "";
    const finalFilename = `${filename}${timestamp}.pdf`;

    // Save file
    // doc.save(finalFilename);

    return {
      success: true,
      message: "PDF file exported successfully",
      filename: finalFilename,
    };
  } catch (error) {
    console.error("PDF export error:", error);
    return {
      success: false,
      error:
        error instanceof Error ? error.message : "Failed to export PDF file",
    };
  }
};

/**
 * Generic export function that handles both Excel and PDF
 */
export const exportData = async (
  format: "excel" | "pdf",
  exportData: ExportData,
  options: ExcelExportOptions | PDFExportOptions = {}
): Promise<ExportResult> => {
  switch (format) {
    case "excel":
      return exportToExcel(exportData, options as ExcelExportOptions);
    // case 'pdf':
    //   return exportToPDF(exportData, options as PDFExportOptions);
    default:
      return {
        success: false,
        error: "Unsupported export format",
      };
  }
};
