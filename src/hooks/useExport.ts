import { useState, useCallback } from "react";
import { exportToExcel } from "@/utils/exportUtils";
import {
  ExportData,
  ExcelExportOptions,
  PDFExportOptions,
  ExportResult,
} from "@/types";
import toast from "react-hot-toast";

interface UseExportOptions {
  defaultFilename?: string;
  defaultTitle?: string;
  onExportStart?: () => void;
  onExportComplete?: (result: ExportResult) => void;
  onExportError?: (error: string) => void;
}

interface ExportState {
  isExporting: boolean;
  lastExportResult: ExportResult | null;
}

export const useExport = (options: UseExportOptions = {}) => {
  const {
    defaultFilename = "export",
    defaultTitle = "Data Export",
    onExportStart,
    onExportComplete,
    onExportError,
  } = options;

  const [exportState, setExportState] = useState<ExportState>({
    isExporting: false,
    lastExportResult: null,
  });

  const exportExcel = useCallback(
    async (
      data: ExportData,
      customOptions: Partial<ExcelExportOptions> = {},
    ): Promise<ExportResult> => {
      setExportState((prev) => ({ ...prev, isExporting: true }));
      onExportStart?.();

      try {
        const options: ExcelExportOptions = {
          filename: defaultFilename,
          title: defaultTitle,
          sheetName: defaultTitle,
          includeHeader: true,
          autoWidth: true,
          selectedColumnsOnly: true,
          includeTimestamp: true,
          ...customOptions,
        };

        const result = await exportToExcel(data, options);

        setExportState({
          isExporting: false,
          lastExportResult: result,
        });

        if (result.success) {
          toast.success(result.message || "Excel exported successfully");
          onExportComplete?.(result);
        } else {
          toast.error(result.error || "Failed to export Excel");
          onExportError?.(result.error || "Export failed");
        }

        return result;
      } catch (error) {
        const errorMessage =
          error instanceof Error ? error.message : "Export failed";
        const result: ExportResult = {
          success: false,
          error: errorMessage,
        };

        setExportState({
          isExporting: false,
          lastExportResult: result,
        });

        toast.error(errorMessage);
        onExportError?.(errorMessage);
        return result;
      }
    },
    [
      defaultFilename,
      defaultTitle,
      onExportStart,
      onExportComplete,
      onExportError,
    ],
  );

  const exportPDF = useCallback(
    async (
      data: ExportData,
      customOptions: Partial<PDFExportOptions> = {},
    ): Promise<ExportResult> => {
      setExportState((prev) => ({ ...prev, isExporting: true }));
      onExportStart?.();

      try {
        const options: PDFExportOptions = {
          filename: defaultFilename,
          title: defaultTitle,
          pageOrientation: "landscape",
          fontSize: 8,
          selectedColumnsOnly: true,
          includeTimestamp: true,
          headerColor: "#f3f4f6",
          alternateRowColor: "#f9fafb",
          ...customOptions,
        };

        // PDF export is currently disabled
        const result: ExportResult = {
          success: false,
          error: "PDF export is currently not available",
        };

        setExportState({
          isExporting: false,
          lastExportResult: result,
        });

        if (result.success) {
          toast.success(result.message || "PDF exported successfully");
          onExportComplete?.(result);
        } else {
          toast.error(result.error || "Failed to export PDF");
          onExportError?.(result.error || "Export failed");
        }

        return result;
      } catch (error) {
        const errorMessage =
          error instanceof Error ? error.message : "Export failed";
        const result: ExportResult = {
          success: false,
          error: errorMessage,
        };

        setExportState({
          isExporting: false,
          lastExportResult: result,
        });

        toast.error(errorMessage);
        onExportError?.(errorMessage);
        return result;
      }
    },
    [
      defaultFilename,
      defaultTitle,
      onExportStart,
      onExportComplete,
      onExportError,
    ],
  );

  const exportData = useCallback(
    async (
      format: "excel" | "pdf",
      data: ExportData,
      customOptions: Partial<ExcelExportOptions | PDFExportOptions> = {},
    ): Promise<ExportResult> => {
      if (format === "excel") {
        return exportExcel(data, customOptions as Partial<ExcelExportOptions>);
      } else {
        return exportPDF(data, customOptions as Partial<PDFExportOptions>);
      }
    },
    [exportExcel, exportPDF],
  );

  return {
    exportExcel,
    exportPDF,
    exportData,
    isExporting: exportState.isExporting,
    lastExportResult: exportState.lastExportResult,
  };
};
