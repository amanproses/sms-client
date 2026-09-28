"use client";

import { Resizable } from "react-resizable";
import useColumns from "./columnHook";
import { Fragment, useEffect, useMemo, useRef, useState } from "react";
import Pagination from "./components/pagination";
import api from "@/utils/api";
import { GoArrowDown, GoPlusCircle } from "react-icons/go";
import { GoArrowUp } from "react-icons/go";
import CustomButton from "@/commonUI/Button";
import { LuArrowUpDown } from "react-icons/lu";
import CustomText from "@/commonUI/Text";
import CustomInput from "@/commonUI/Input";
import { FaEllipsisV, FaPlus, FaRegFilePdf } from "react-icons/fa";
import Link from "next/link";
import {
  RiEqualizerLine,
  RiFilter2Line,
  RiLayoutColumnLine,
} from "react-icons/ri";
import { HiEllipsisVertical } from "react-icons/hi2";
import useSWR from "swr";
import CustomLoading from "@/commonUI/Loading";
import CustomReactSelect from "@/commonUI/ReactSelect";
import { IoClose } from "react-icons/io5";
import { dateFormater } from "@/utils/helpers";
import clsx from "clsx";
import DeleteConfirmBox from "@/commonUI/DeleteConfirmBox";
import Modal from "@/commonUI/Modal";
import { useDebounce } from "@/hooks";
import CustomCheckbox from "@/commonUI/CheckBox";
import { FaFileExport, FaRegFileExcel } from "react-icons/fa6";
import { TbFileExport } from "react-icons/tb";
import { ExportData, ExportColumn } from "@/types";
import { useExport } from "@/hooks/useExport";
import { MdOutlineFilterAltOff } from "react-icons/md";
import { ImFileText2 } from "react-icons/im";
import { IoMdAdd } from "react-icons/io";
import StatusModal from "./statusModal";
import { GrStatusInfo } from "react-icons/gr";
import { BsInfoCircle } from "react-icons/bs";

// TYPE DEFINITIONS AND INTERFACES

type gridProps = {
  headerList: any[];
  apiEndPoint?: string;
  actionButtons?: any[];
  checkbox?: boolean; // Optional prop with a default value
  footer?: any;
  bordered?: boolean;
  clickOnAction?: any;
  emitChange?: (config: any) => void;
  loading?: boolean;
  ExportExcelUrl?: string;
  disableExport?: boolean;
  refreshKey?: any;
  permission?: any;
  toggleForm?: (pageType: any) => void;
  pageName?: string;
  tableDataList?: any;
  showAddButton?: boolean;
  height?: string;
  btnCondition?: boolean;
  dueFilter?: boolean;
  showSerialNumber?: boolean; // New prop to control serial number display
  actionShowHandler?: (action: string, data: any) => boolean;
  showFilters?: boolean;
  showClearFilter?: boolean;
  onSelectionChange?: (selectedRecords: any[]) => void; // New prop to emit selected records
  selectedRecords?: any[]; // New prop to control selection from parent
  extraFilters?: any;
  showColumn?: boolean;
  showExport?: boolean;
  showPagination?: boolean;
  onRowClick?: (row: any) => void;
  showStatusInfoBtn?: boolean;
};

type SelectionState = {
  allSelected: boolean;
  excludedEntries: number[];
  includedEntries: number[];
};

// API FETCHER FUNCTION

const fetcher = async (
  url: string,
  page: number,
  limit: number | "All",
  gridsSearchFilter: any,
  sortOrder: any,
) =>
  api
    .get(url, {
      params: {
        filters: gridsSearchFilter ? JSON.stringify(gridsSearchFilter) : false,
        limit: limit,
        sort: sortOrder?.name
          ? JSON.stringify({ [sortOrder.name]: sortOrder.sort })
          : false,
        page: page,
      },
    })
    .then((res) => res?.data?.data);

// MAIN DATAGRID COMPONENT

function DataGrid({
  headerList,
  actionButtons,
  checkbox = false, // Default value
  apiEndPoint,
  bordered,
  clickOnAction,
  emitChange,
  loading,
  ExportExcelUrl,
  disableExport = false,
  refreshKey,
  permission,
  toggleForm = () => {},
  pageName,
  tableDataList,
  showAddButton = true,
  height,
  btnCondition = true,
  dueFilter = false,
  showSerialNumber = true, // Default to true to show serial numbers
  actionShowHandler = () => true,
  showFilters = true,
  showClearFilter = true,
  onSelectionChange,
  selectedRecords: externalSelectedRecords = [],
  extraFilters = null,
  showColumn = false,
  showExport = true,
  showPagination = true,
  onRowClick,
  showStatusInfoBtn,
}: gridProps) {
  // CUSTOM HOOKS AND COMPONENT STATE

  const { columns, handleResize, getColumnWidth, handleColumnToggle } =
    useColumns(headerList, 100);

  // Export hook
  const { exportData: exportDataHook, isExporting } = useExport({
    defaultFilename: pageName
      ? pageName.toLowerCase().replace(/\s+/g, "_")
      : "export",
    defaultTitle: pageName || "Data Export",
  });

  // Pagination state
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState<number | "All">(10);

  // Sorting state
  const [sortOrder, setSortOrder] = useState<any>(false);

  // Selection state
  const [allSelected, setAllSelected] = useState(false);
  const [excludedEntries, setExcludedEntries] = useState<number[]>([]);
  const [includedEntries, setIncludedEntries] = useState<number[]>([]);
  const [allSelectedRecords, setAllSelectedRecords] = useState<any[]>([]);
  const [userInteracted, setUserInteracted] = useState(false);
  const [showColumnsDropdown, setShowColumnsDropdown] = useState(false);

  // Filter state - separate input and actual filter values
  const [inputFilters, setInputFilters] = useState<any>(extraFilters || {});
  const [gridsSearchFilter, setGridsSearchFilter] = useState<any>(
    extraFilters || false,
  );
  const [showFilter, setShowFilter] = useState(false);

  // Debounce the input filters with 500ms delay
  const debouncedFilters = useDebounce(inputFilters, 500);

  // Modal and dialog state
  const [selectedDeleteData, setSelectedDeleteData] = useState(null);
  const [open, setOpen] = useState(false);
  const [isDialogOpen, setisDialogOpen] = useState(false);

  const [showModal, setShowModal] = useState(false);

  const showModalOpen = () => setShowModal(true);
  const showModalClose = () => setShowModal(false);
  // References
  const dropdownRef = useRef<HTMLDivElement>(null);
  const showModalRef = useRef<HTMLDivElement>(null);

  // SORTING HANDLERS

  const handleSorting = (keyName: string) => {
    setSortOrder((prev: any) =>
      prev.name === keyName
        ? prev.sort === "asc"
          ? { name: keyName, sort: "desc" }
          : prev.sort === "desc"
            ? false
            : { name: keyName, sort: "asc" }
        : { name: keyName, sort: "asc" },
    );
  };

  // PAGINATION HANDLERS

  const onPageChange = (page: number) => {
    setPage(page);
  };

  const onLimitChange = (newLimit: number | "All") => {
    setLimit(newLimit);
    setPage(1); // Reset to first page when limit changes
  };

  // SELECTION HANDLERS

  const handleDataCheck = (id: number, record: any) => {
    if (!checkbox) return; // Only handle if checkbox is enabled

    setUserInteracted(true); // Mark as user interaction

    if (allSelected) {
      setExcludedEntries((prev) => [...prev, id]);
      // Remove from allSelectedRecords when excluded
      setAllSelectedRecords((prev) => prev.filter((r) => r.id !== id));
    } else {
      setIncludedEntries(toggleInArray(includedEntries, id));
      // Add or remove from allSelectedRecords
      setAllSelectedRecords((prev) => {
        const exists = prev.find((r) => r.id === id);
        if (exists) {
          return prev.filter((r) => r.id !== id);
        } else {
          return [...prev, record];
        }
      });
    }
  };

  const dataChecked = (id: number): boolean => {
    if (allSelected && !excludedEntries.includes(id)) {
      return true;
    }
    if (!allSelected && includedEntries.includes(id)) {
      return true;
    }
    return false;
  };

  const toggleInArray = (array: number[], id: number): number[] => {
    if (array.includes(id)) {
      return array.filter((item) => item !== id);
    }
    return [...array, id];
  };

  const toggleSelectAll = (isChecked: boolean) => {
    if (!checkbox) return; // Only handle if checkbox is enabled

    setUserInteracted(true); // Mark as user interaction

    setAllSelected(isChecked);
    if (isChecked) {
      setExcludedEntries([]);
      // Add all current page records to allSelectedRecords
      setAllSelectedRecords((prev) => {
        const currentIds = prev.map((r) => r.id);
        const newRecords = dataList.filter(
          (record: any) => !currentIds.includes(record.id),
        );
        return [...prev, ...newRecords];
      });
    } else {
      setIncludedEntries([]);
      // Remove all current page records from allSelectedRecords
      setAllSelectedRecords((prev) => {
        const currentPageIds = dataList.map((record: any) => record.id);
        return prev.filter((r) => !currentPageIds.includes(r.id));
      });
    }
  };

  // FILTER HANDLERS

  const handleFilter_Search = (name: string, value: string) => {
    setInputFilters((prev: any) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Process filters to remove empty values
  const processFilters = (filters: any) => {
    if (!filters || Object.keys(filters).length === 0) {
      return {};
    }

    let selectedObj: any = {};
    for (const key in filters) {
      if (filters.hasOwnProperty(key)) {
        let val = filters[key];
        if (val !== null && val !== undefined && val !== "") {
          selectedObj[key] = val;
        }
      }
    }

    return Object.keys(selectedObj).length > 0 ? selectedObj : {};
  };

  // Effect to sync debounced filters with actual search filter
  useEffect(() => {
    const processedFilters = processFilters(debouncedFilters);
    setGridsSearchFilter(processedFilters);
    setPage(1); // Reset to first page when filters change
  }, [debouncedFilters]);

  const handleClickFilter = () => {
    setShowFilter((prev) => !prev); // Toggle the value
  };

  const handleClickClearFilter = () => {
    handleClickFilter();
    setInputFilters({}); // Clear input filters
    setGridsSearchFilter(null); // Clear actual filter data
  };

  const swrKey = {
    url: apiEndPoint,
    page,
    limit,
    gridsSearchFilter: gridsSearchFilter || {},
    sortOrder: sortOrder || {},
  };

  // DATA FETCHING WITH SWR
  const { data, error, isLoading, mutate } = useSWR(
    swrKey,
    ({ url, page, limit, gridsSearchFilter, sortOrder }) =>
      fetcher(url!, page, limit, gridsSearchFilter, sortOrder),
    {
      isPaused: () => !apiEndPoint,
      revalidateOnFocus: true,
      shouldRetryOnError: false,
    },
  );
  const totalCount = data?.count || tableDataList?.length || 0;
  const dataList = data?.rows || tableDataList || [];

  // SIDE EFFECTS AND USEEFFECT HOOKS

  // Handle external filters
  useEffect(() => {
    if (extraFilters) {
      setInputFilters((prev: any) => ({
        ...(prev || {}),
        ...(extraFilters || {}),
      }));
      setGridsSearchFilter((prev: any) => ({
        ...(prev || {}),
        ...(extraFilters || {}),
      }));
    } else {
      setInputFilters({});
      setGridsSearchFilter(false);
    }
  }, [extraFilters]);

  // Handle refresh key changes
  useEffect(() => {
    refreshKey > 0 && mutate();
  }, [refreshKey]);

  // Sync external selected records with internal state
  useEffect(() => {
    if (checkbox && onSelectionChange && externalSelectedRecords.length >= 0) {
      const externalIds = externalSelectedRecords.map((record) => record.id);

      // Update the persistent selected records directly without triggering callback
      setAllSelectedRecords(externalSelectedRecords);

      // Reset selection state
      setAllSelected(false);
      setExcludedEntries([]);

      // Set included entries based on external selection
      setIncludedEntries(externalIds);

      // Reset user interaction flag
      setUserInteracted(false);
    }
  }, [externalSelectedRecords, checkbox, onSelectionChange]);

  // Update parent when internal selection state changes
  useEffect(() => {
    // Only call onSelectionChange if checkbox is enabled, callback exists, we have data, and user has interacted
    if (checkbox && onSelectionChange && dataList && userInteracted) {
      onSelectionChange(allSelectedRecords);
      setUserInteracted(false); // Reset flag after callback
    }
  }, [
    allSelected,
    excludedEntries,
    includedEntries,
    userInteracted,
    checkbox,
    onSelectionChange,
  ]);

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event: any) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const dropdown = document.querySelector(".dropdown-content");
      const button = document.querySelector(".columns-button");

      if (
        dropdown &&
        !dropdown.contains(event.target as Node) &&
        button &&
        !button.contains(event.target as Node)
      ) {
        setShowColumnsDropdown(false);
      }
    };

    if (showColumnsDropdown) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [showColumnsDropdown]);

  // CONSTANTS AND CONFIGURATION

  const def_value = "--";

  // EXPORT HANDLERS

  const prepareExportData = (): ExportData => {
    // Convert columns to export format
    const exportColumns: ExportColumn[] = columns.map((col: any) => ({
      fieldName: col.fieldName,
      name: col.name,
      show: col.show !== false, // Default to true if not explicitly false
      type: col.type || "text",
      formatter: col.formatter,
      width: getColumnWidth(col.name),
    }));

    // Ensure at least some columns are visible for export
    const visibleColumns = exportColumns.filter((col) => col.show);
    if (visibleColumns.length === 0) {
      console.warn(
        "No visible columns found, marking all columns as visible for export",
      );
      exportColumns.forEach((col) => (col.show = true));
    }

    const exportData = {
      columns: exportColumns,
      data: dataList || [], // Ensure data is always an array
      filters: gridsSearchFilter,
      totalCount: totalCount,
      selectedRecords: allSelectedRecords || [],
    };

    // console.log(
    //   "Prepared export data:",
    //   exportData.data.length,
    //   "rows,",
    //   exportData.columns.length,
    //   "columns"
    // );
    return exportData;
  };

  const handleExport = async (format: "excel" | "pdf") => {
    const exportData = prepareExportData();

    // Validate export data before proceeding
    if (!exportData.data || exportData.data.length === 0) {
      console.error("No data available for export");
      return;
    }

    if (!exportData.columns || exportData.columns.length === 0) {
      console.error("No columns available for export");
      return;
    }

    const options = {
      selectedColumnsOnly: true, // Now safe to use true since we ensure columns are visible
      selectedRowsOnly: false, // Can be made configurable
      includeTimestamp: true,
    };

    if (format === "excel") {
      const excelOptions = {
        ...options,
        sheetName: pageName || "Data",
        includeHeader: true,
        autoWidth: true,
        title: pageName || "Data Export",
      };
      await exportDataHook("excel", exportData, excelOptions);
    } else {
      const pdfOptions = {
        ...options,
        pageOrientation: "landscape" as const,
        fontSize: 8,
      };
      await exportDataHook("pdf", exportData, pdfOptions);
    }
  };

  // COMPONENT RENDER
  console.log(dataList, "dataList>>>>>>>>>>>>>>>>>>>>>>>>");
  return (
    <>
      <div className="p-0">
        {/* HEADER SECTION - Title and Action Buttons */}

        <div
          className={`${
            pageName && permission?.add ? "justify-end " : ""
          } header-section bg-pageBackground/0 flex items-end `}
        >
          {pageName ? (
            <div className="text-start items-start my-1">
              <CustomText className="text-secondary!">{pageName}</CustomText>
            </div>
          ) : (
            <div></div>
          )}
          <div className="flex justify-between  ">
            <div className={`flex justify-between items-end gap-2 `}>
              {showStatusInfoBtn && (
                <div className="tooltip tooltip-left " data-tip="Status Info">
                  <CustomButton
                    className="flex px-2 text-primary! normal-case bg-white border! border-stroke-color "
                    onClick={() => showModalOpen()}
                  >
                    Status Info
                    <BsInfoCircle className="text-primary text-xl" />
                    {/* <RiLayoutColumnLine className="text-primary text-xl" /> */}
                  </CustomButton>
                </div>
              )}

              {showExport && (
                <div className="tooltip tooltip-left " data-tip="Export">
                  <CustomButton
                    className="flex px-2 text-primary normal-case bg-white border! border-stroke-color "
                    onClick={() => handleExport("excel")}
                    disabled={isExporting}
                  >
                    <FaRegFileExcel className="text-primary" size={18} />
                    {isExporting && <span>Exporting...</span>}
                  </CustomButton>
                </div>
              )}
              {showFilters ? (
                <>
                  {showFilter ? (
                    <div className="tooltip tooltip-left" data-tip="Filter">
                      <CustomButton
                        className="flex px-2 text-primary! normal-case bg-white border! border-stroke-color "
                        onClick={handleClickClearFilter}
                      >
                        <MdOutlineFilterAltOff className="text-primary! text-xl" />
                      </CustomButton>
                    </div>
                  ) : (
                    <div className="tooltip tooltip-left" data-tip="Filter">
                      <CustomButton
                        className="flex px-2 text-primary normal-case bg-white border! border-stroke-color "
                        onClick={handleClickFilter}
                      >
                        <RiFilter2Line className="text-primary text-xl" />
                      </CustomButton>
                    </div>
                  )}
                </>
              ) : null}
              <div className="relative">
                {showColumn && (
                  <div className="tooltip tooltip-left " data-tip="Columns">
                    <CustomButton
                      className="flex px-2 text-primary normal-case bg-white border! border-stroke-color "
                      onClick={() => setShowColumnsDropdown(true)}
                    >
                      <RiLayoutColumnLine className="text-primary text-xl" />
                    </CustomButton>
                  </div>
                )}

                {showColumnsDropdown && (
                  <>
                    <div className="dropdown-content menu bg-white rounded-box w-60 py-4 px-0 shadow absolute right-0 top-full mt-1 z-100 ">
                      <button
                        className="btn btn-xs btn-circle btn-ghost absolute right-2 top-2"
                        onClick={() => setShowColumnsDropdown(false)}
                        type="button"
                      >
                        ✕
                      </button>
                      <div className="font-semibold mb-3 px-4">Column</div>
                      <div className="space-y-2 overflow-y-auto max-h-[50vh] px-4 flex flex-col">
                        {columns.map((header: any, index: number) => (
                          <label className="label my-2 break-all" key={index}>
                            <input
                              type="checkbox"
                              className="checkbox checkbox-sm checkbox-primary border-gray-500 before:bg-white checked:border-info "
                              checked={header.show}
                              onChange={() =>
                                handleColumnToggle(header.fieldName)
                              }
                            />
                            <span className="text-sm pl-1 text-black wrap-break-word break-all whitespace-normal ">
                              {header.name}
                            </span>
                          </label>
                        ))}
                      </div>
                    </div>
                  </>
                )}
              </div>
            </div>
            <div>
              {permission?.add && showAddButton ? (
                <CustomButton
                  className={`text-sm my-0 flex items-center text-white ${
                    pageName === "Staff" ? "ml-2" : "ml-0"
                  }`}
                  onClick={(e) => {
                    toggleForm("add");
                  }}
                >
                  <FaPlus /> <span className="">Add {pageName}</span>
                </CustomButton>
              ) : null}
            </div>
          </div>
        </div>

        <div
          className={`${
            showExport || showFilters
              ? "border-0 bg-white border-border rounded-xl mx-3 md:mx-0"
              : ""
          } `}
        >
          {/* <div
            className={`flex justify-end items-end gap-2 ${
              showExport || showFilters ? "p-4" : ""
            }`}
          >
            {showExport && (
              <div className="tooltip tooltip-left " data-tip="Export">
                <CustomButton
                  className="flex px-2 text-primary normal-case bg-transparent border! border-stroke-color "
                  onClick={() => handleExport("excel")}
                  disabled={isExporting}
                >
                  <FaRegFileExcel className="text-green-500" size={18} />
                  {isExporting && <span>Exporting...</span>}
                </CustomButton>
              </div>
            )}
            <div className="dropdown dropdown-bottom dropdown-end">
            <div className="tooltip tooltip-left" data-tip="Export">
              <CustomButton
                  tabIndex={0}
                  className="flex px-2 text-primary normal-case bg-transparent border-[1px] border-stroke-color "
                >
                  <TbFileExport className="text-secondary text-xl" />
                </CustomButton>
            </div>
            <ul
                tabIndex={0}
                className="dropdown-content menu bg-base-100 rounded-box z-[1] w-32 p-2 shadow-lg"
              >
                <li>
                  <button
                    className="flex items-center gap-2 px-3 py-2 hover:bg-gray-100 rounded disabled:opacity-50"
                    onClick={() => handleExport("excel")}
                    disabled={isExporting}
                  >
                    <FaRegFileExcel className="text-green-500" />
                    <span>{isExporting ? "Exporting..." : "Excel"}</span>
                  </button>
                </li>
              </ul>
            </div>
            {showFilters ? (
              <>
                {showFilter ? (
                  <div className="tooltip tooltip-left" data-tip="Filter">
                    <CustomButton
                      className="flex px-2 text-primary normal-case bg-transparent border! border-stroke-color "
                      onClick={handleClickClearFilter}
                    >
                      <MdOutlineFilterAltOff className="text-secondary text-xl" />
                    </CustomButton>
                  </div>
                ) : (
                  <div className="tooltip tooltip-left" data-tip="Filter">
                    <CustomButton
                      className="flex px-2 text-primary normal-case bg-transparent border! border-stroke-color "
                      onClick={handleClickFilter}
                    >
                      <RiFilter2Line className="text-secondary text-xl" />
                    </CustomButton>
                  </div>
                )}
              </>
            ) : null}
            <div className="relative">
              {showColumn && (
                <div className="tooltip tooltip-left " data-tip="Columns">
                  <CustomButton
                    className="flex px-2 text-primary normal-case bg-transparent border border-stroke-color "
                    onClick={() => setShowColumnsDropdown(true)}
                  >
                    <RiLayoutColumnLine className="text-primary text-xl" />
                  </CustomButton>
                </div>
              )}

              {showColumnsDropdown && (
                <>
                  <div className="dropdown-content menu bg-white rounded-box w-60 py-4 px-0 shadow absolute right-0 top-full mt-1 z-100">
                    <button
                      className="btn btn-xs btn-circle btn-ghost absolute right-2 top-2"
                      onClick={() => setShowColumnsDropdown(false)}
                      type="button"
                    >
                      ✕
                    </button>
                    <div className="font-semibold mb-3 px-4">Column</div>
                    <div className="space-y-2 overflow-y-auto max-h-[50vh] px-4 flex flex-col">
                      {columns.map((header: any, index: number) => (
                        <label className="label my-2" key={index}>
                          <input
                            type="checkbox"
                            className="checkbox checkbox-sm checkbox-primary border-gray-500 before:bg-white checked:border-info"
                            checked={header.show}
                            onChange={() =>
                              handleColumnToggle(header.fieldName)
                            }
                          />
                          <span className="text-sm text-black">
                            {header.name}
                          </span>
                        </label>
                      ))}
                    </div>
                  </div>
                </>
              )}
            </div>
          </div> */}

          {/* TABLE CONTAINER */}
          <div className={`${showExport || showFilters ? "sm:px-0 pb-0" : ""}`}>
            <div className="border border-gray-100 rounded-xl sm:overflow-hidden mt-5">
              <div
                className={`tableContainer tableshadow  ${
                  height ? height : "xl:h-[calc(100vh-230px)]"
                }`}
              >
                <table className={`table table-pin-rows w-full text-sm`}>
                  {/* TABLE HEADER */}

                  <thead>
                    <tr className="font-base table-title bg-transparent">
                      {/* Checkbox column for row selection */}
                      {checkbox && dataList?.length > 0 ? (
                        <th className="sticky z-20 datagridCheckbox left-0 flex-1 w-[45px]! min-w-[45px]! max-w-[45px]! text-center justify-center cursor-pointer align-top! px-4 pr-2 py-3 border-gray-100 rounded-tl-xl bg-[#F7F7F7] ">
                          <CustomCheckbox
                            checked={
                              allSelected && excludedEntries.length === 0
                            }
                            onChange={(e: any) =>
                              toggleSelectAll(e.target.checked)
                            }
                            className="checkbox "
                          />
                        </th>
                      ) : null}

                      {/* Additional checkbox column */}
                      {/* <th className="w-[60px] min-w-[60px] max-w-[60px] text-center !align-top px-6 py-4 border-gray-100">
                  <CustomCheckbox className="checkbox" />
                </th> */}

                      {/* Dynamic column headers with resizing, sorting, and filtering */}
                      {columns.map((header: any, index: number) => {
                        const filterField = header?.fieldName;

                        if (!header.show) return null; // 🚀 અહીં handle કરો

                        return (
                          <Resizable
                            key={`heder${index}`}
                            width={getColumnWidth(header.name)}
                            height={0}
                            handle={
                              <span className="absolute right-0 top-0 h-full w-px cursor-col-resize bg-white/50" />
                            }
                            onResize={(_: any, item: any) => {
                              handleResize(header.name, item.size.width);
                            }}
                            draggableOpts={{ enableUserSelectHack: false }}
                          >
                            <th
                              style={{ width: getColumnWidth(header.name) }}
                              className={`relative overflow-hidden whitespace-nowrap px-2 pl-4 py-3  border-stroke-color align-top! bg-[#F7F7F7]`}
                            >
                              {/* Header title and sorting controls */}
                              <span className="flex justify-start gap-2">
                                <CustomText className=" tableTitle">
                                  {header.name}
                                </CustomText>
                                {header?.sorting && (
                                  <div
                                    className="flex items-center justify-between gap-2 font-normal leading-none opacity-70 cursor-pointer"
                                    onClick={() =>
                                      handleSorting(header.fieldName)
                                    }
                                  >
                                    {sortOrder.name == header.fieldName ? (
                                      sortOrder.sort == "asc" ? (
                                        <GoArrowDown
                                          size={15}
                                          className="text-black"
                                        />
                                      ) : sortOrder.sort == "desc" ? (
                                        <GoArrowUp
                                          size={15}
                                          className="text-black"
                                        />
                                      ) : (
                                        <LuArrowUpDown
                                          size={15}
                                          className="text-black"
                                        />
                                      )
                                    ) : (
                                      <LuArrowUpDown
                                        size={15}
                                        className="text-black"
                                      />
                                    )}
                                  </div>
                                )}
                              </span>

                              {/* Filter input for each column */}
                              {showFilter && header?.filter && (
                                <>
                                  <div className="mt-1">
                                    {header?.dropdownList?.length > 0 ? (
                                      <CustomReactSelect
                                        items={header?.dropdownList}
                                        placeholder={`Select ${header?.name}`}
                                        name={filterField}
                                        value={inputFilters?.[filterField]}
                                        bindName={header?.bindName}
                                        bindValue={header?.bindValue}
                                        onChange={(selected) => {
                                          handleFilter_Search(
                                            filterField,
                                            selected?.[header?.bindValue],
                                          );
                                        }}
                                        className={
                                          "text-sm w-full min-w-36 text-black customSelect bg-white"
                                        }
                                        isClearable={true}
                                      />
                                    ) : (
                                      <>
                                        <div className="flex items-center gap-2">
                                          <CustomInput
                                            type={header?.type}
                                            name={filterField}
                                            value={
                                              inputFilters?.[filterField] || ""
                                            }
                                            className={`min-w-28 ${
                                              header?.type === "date"
                                                ? "min-w-36"
                                                : ""
                                            }`}
                                            onChange={(e) =>
                                              handleFilter_Search(
                                                e.target.name,
                                                e.target.value,
                                              )
                                            }
                                            placeholder="Search"
                                            icon={
                                              inputFilters &&
                                              inputFilters[filterField] && (
                                                <IoClose
                                                  className="leading-none opacity-70 cursor-pointer"
                                                  size={15}
                                                  onClick={() =>
                                                    handleFilter_Search(
                                                      filterField,
                                                      "",
                                                    )
                                                  }
                                                />
                                              )
                                            }
                                          />
                                        </div>
                                      </>
                                    )}
                                  </div>
                                </>
                              )}
                            </th>
                          </Resizable>
                        );
                      })}

                      {/* Actions column */}
                      {actionButtons && actionButtons?.length > 0 ? (
                        <th
                          className=" w-[100px] min-w-[100px] max-w-[100px] lg:right-0 p-3 transition-colors rounded-tr-lg border-0 border-t-0 align-top! bg-[#F7F7F7] 
                    sticky top-0 z-10 "
                        >
                          <CustomText
                            className={`flex items-center tableTitle  ${actionButtons?.length > 1 ? "justify-start" : "justify-center"} `}
                          >
                            Action
                          </CustomText>
                        </th>
                      ) : null}
                    </tr>
                  </thead>

                  {/* TABLE BODY */}

                  <tbody>
                    {isLoading ? (
                      <tr>
                        <td
                          className="text-center font-semibold text-gray-500 py-4"
                          colSpan={
                            columns.length +
                            (checkbox ? 1 : 0) +
                            (showSerialNumber ? 1 : 0) +
                            (actionButtons && actionButtons.length > 0 ? 1 : 0)
                          }
                        >
                          <CustomLoading />
                        </td>
                      </tr>
                    ) : dataList && dataList?.length > 0 ? (
                      <>
                        {/* Data rows */}
                        {dataList.length > 0 &&
                          dataList.map((d: any, index: number) => {
                            const isLast = index === totalCount - 1;
                            const classes = isLast
                              ? "p-4 border-l"
                              : "p-4 border-0 border-blue-gray-900 border-l-0";

                            return (
                              <tr
                                className="border-b border-b-gray-200 "
                                key={`data${index}`}
                              >
                                {/* Selection checkbox */}
                                {checkbox && (
                                  <td className="sticky datagridCheckbox flex-1 bg-white left-0 w-[45px]! min-w-[45px]! max-w-[45px]! right-0 p-4 pr-0 justify-center pointer text-center transition-colors rounded-tr-lg border-0 border-t-0 align-top! bg-boxfield   pointer border-r-0 border-l-0 border-gray-100">
                                    <CustomCheckbox
                                      checked={dataChecked(d.id)}
                                      onChange={() => handleDataCheck(d.id, d)}
                                      className="checkbox"
                                    />
                                  </td>
                                )}

                                {/* Dynamic data columns */}
                                {columns.map((header: any, index: number) => {
                                  const dataField = header?.fieldName;
                                  // Handle nested properties like "role.roleName"
                                  const value = dataField.includes(".")
                                    ? dataField
                                        .split(".")
                                        .reduce(
                                          (obj: any, prop: string) =>
                                            obj?.[prop],
                                          d,
                                        )
                                    : d?.[dataField];

                                  let tooltip = header?.tooltip
                                    ? header?.tooltip
                                    : false;

                                  if (!header.show) return null;

                                  return (
                                    <td
                                      className={`${clsx(
                                        header?.className,
                                      )} pr-2 ${
                                        onRowClick ? "cursor-pointer" : ""
                                      }`}
                                      key={`${header.fieldName}-${index} `}
                                      onClick={() =>
                                        onRowClick && onRowClick(d)
                                      }
                                    >
                                      <div
                                        className={`inline-block innerTableText ${
                                          header.dataClass
                                            ? header.dataClass(d)
                                            : ""
                                        } ${
                                          tooltip
                                            ? "  line-clamp-1 max-w-60 truncate"
                                            : ""
                                        }`}
                                        title={
                                          tooltip ? value || def_value : ""
                                        }
                                      >
                                        {header?.formatter
                                          ? header?.formatter(d) || def_value
                                          : header?.type === "date"
                                            ? dateFormater(value) || def_value
                                            : value || def_value}
                                      </div>
                                    </td>
                                  );
                                })}

                                {/* Action buttons */}
                                {actionButtons && actionButtons?.length > 0 ? (
                                  <td
                                    className={`transition-colors bg-white lg:sticky lg:z-0 lg:right-0 w-[170px] min-w-[170px] max-w-[100px] border-blue-gray-50 px-2`}
                                  >
                                    <div
                                      className={`flex gap-2 ${actionButtons?.length > 1 ? "justify-start" : "justify-center"}`}
                                    >
                                      {actionButtons?.map((btn, index) => {
                                        // const value = actionShowHandler(
                                        //   btn?.title,
                                        //   d
                                        // );
                                        const showButton =
                                          typeof btn.show === "function"
                                            ? btn.show(d)
                                            : btn.show;

                                        // const showButton =
                                        //   value || value === undefined || btn?.show;

                                        return showButton ? (
                                          <div
                                            key={index}
                                            className="cursor-pointer"
                                            title={btn?.tooltip}
                                          >
                                            <a
                                              className="flex items-center gap-2"
                                              onClick={() => {
                                                if (btn?.title == "Delete") {
                                                  setSelectedDeleteData(d);
                                                  setisDialogOpen(true);
                                                } else {
                                                  clickOnAction?.(
                                                    btn?.title,
                                                    d,
                                                  );
                                                }
                                              }}
                                            >
                                              <div
                                                className={`text-lg ${
                                                  btn?.title === "Delete"
                                                    ? "text-red-500"
                                                    : "text-secondary"
                                                } border rounded-md p-1 border-stroke-color`}
                                              >
                                                {btn.icon}
                                              </div>
                                            </a>
                                          </div>
                                        ) : null;
                                      })}
                                    </div>
                                  </td>
                                ) : null}
                              </tr>
                            );
                          })}
                      </>
                    ) : (
                      <tr>
                        <td
                          className="text-center py-16"
                          colSpan={
                            columns.length +
                            (checkbox ? 1 : 0) +
                            (actionButtons && actionButtons?.length > 0 ? 1 : 0)
                          }
                        >
                          <div className="flex flex-col items-center gap-3 animate-[emptyFadeIn_0.4s_ease-out]">
                            <div className="relative flex items-center justify-center w-16 h-16 rounded-full bg-gray-100">
                              <div className="absolute inset-0 rounded-full border border-gray-200 scale-[1.35] opacity-60" />
                              <ImFileText2 className="text-2xl text-gray-400" />
                            </div>

                            <div className="flex flex-col items-center gap-1">
                              <span className="text-sm font-medium text-gray-600">
                                No data found
                              </span>
                              <span className="text-xs text-gray-400">
                                Nothing to show here yet — try adjusting your
                                filters or check back later.
                              </span>
                            </div>
                          </div>

                          <style jsx>{`
                            @keyframes emptyFadeIn {
                              from {
                                opacity: 0;
                                transform: translateY(4px);
                              }
                              to {
                                opacity: 1;
                                transform: translateY(0);
                              }
                            }
                          `}</style>
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>

              {/* PAGINATION SECTION */}
              {showPagination && (
                <div className="my-3 mx-3">
                  <Pagination
                    totalCount={totalCount}
                    limit={limit}
                    page={page}
                    onPageChange={onPageChange}
                    onLimitChange={onLimitChange}
                    selectedCount={
                      checkbox ? allSelectedRecords?.length : undefined
                    }
                  />
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* DELETE CONFIRMATION MODAL */}

      <Modal
        isOpen={isDialogOpen}
        onClose={() => setisDialogOpen(false)}
        subTitle={"Are you sure you want to delete?"}
        warning={"Delete"}
      >
        <DeleteConfirmBox
          onClose={() => setisDialogOpen(false)}
          onConfirm={() => {
            clickOnAction?.("Delete", selectedDeleteData);
            setisDialogOpen(false);
          }}
        />
      </Modal>
      {/* STATUS INFO  MODAL */}
      {showModal && (
        <div id="my_modal_1" className="modal modal-open" ref={showModalRef}>
          <StatusModal showCloseModal={showModalClose} />
        </div>
      )}
    </>
  );
}

export default DataGrid;
