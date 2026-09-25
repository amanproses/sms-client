// Export-related type definitions

/**
 * Column configuration for export operations
 */
export interface ExportColumn {
  /** Field name in the data object */
  fieldName: string;
  /** Display name for the column */
  name: string;
  /** Whether the column should be included in export */
  show: boolean;
  /** Data type of the column */
  type?: 'text' | 'number' | 'date' | 'boolean';
  /** Custom formatter function for the column value */
  formatter?: (value: any) => string | number;
  /** Column width for display/export */
  width?: number;
}

/**
 * Data structure for export operations
 */
export interface ExportData {
  /** Array of column configurations */
  columns: ExportColumn[];
  /** Array of data rows to export */
  data: any[];
  /** Current filters applied to the data */
  filters?: any;
  /** Total count of records (before filtering) */
  totalCount?: number;
  /** Array of selected records for partial export */
  selectedRecords?: any[];
}

/**
 * Base options for all export formats
 */
export interface BaseExportOptions {
  /** Output filename (without extension) */
  filename?: string;
  /** Whether to include only selected columns */
  selectedColumnsOnly?: boolean;
  /** Whether to include only selected rows */
  selectedRowsOnly?: boolean;
  /** Whether to include timestamp in filename */
  includeTimestamp?: boolean;
}

/**
 * Excel-specific export options
 */
export interface ExcelExportOptions extends BaseExportOptions {
  /** Excel sheet name */
  sheetName?: string;
  /** Whether to include header row */
  includeHeader?: boolean;
  /** Whether to auto-size columns */
  autoWidth?: boolean;
  /** Title for the export (used in some contexts) */
  title?: string;
}

/**
 * PDF-specific export options
 */
export interface PDFExportOptions extends BaseExportOptions {
  /** Document title */
  title?: string;
  /** Page orientation */
  pageOrientation?: 'portrait' | 'landscape';
  /** Font size for the content */
  fontSize?: number;
  /** Header background color */
  headerColor?: string;
  /** Alternate row background color */
  alternateRowColor?: string;
}

/**
 * Result of an export operation
 */
export interface ExportResult {
  /** Whether the export was successful */
  success: boolean;
  /** Success message (when successful) */
  message?: string;
  /** Error message (when failed) */
  error?: string;
  /** Generated filename (when successful) */
  filename?: string;
}
