import { useState, useEffect } from "react";
const useColumns = (initialColumns: any[], defaultwidth: number) => {
  const [columns, setColumns] = useState<any>([]);
  useEffect(() => {
    setColumns(
      initialColumns.map((col) => ({
        ...col,
        width: col.width || defaultwidth,
        show: col.show !== undefined ? col.show : true,
      }))
    );
  }, [initialColumns, defaultwidth]);

  const handleResize = (name: string, width: number) => {
    const updatedColumns = [...columns];
    const foundColumnIndex = updatedColumns.findIndex(
      ({ name: columnName }) => columnName === name
    );
    if (foundColumnIndex === -1) {
      return;
    }
    updatedColumns[foundColumnIndex].width = Math.floor(width);
    setColumns(updatedColumns);
  };

  const getColumnWidth = (name: string): number => {
    const foundColumn = columns.find((item: any) => item.name === name);
    if (foundColumn) {
      return foundColumn.width ? foundColumn.width : 350;
    }
    return defaultwidth;
  };

  // 🔑 toggle handler
  const handleColumnToggle = (fieldName: string) => {
    setColumns((prev: any) =>
      prev.map((col: any) =>
        col.fieldName === fieldName ? { ...col, show: !col.show } : col
      )
    );
  };

  return {
    columns,
    setColumns,
    handleResize,
    getColumnWidth,
    handleColumnToggle,
  };
};

export default useColumns;
