"use client";

import React, { useEffect, useState } from "react";
import ReactECharts from "echarts-for-react";
import CustomText from "@/commonUI/Text";
import api from "@/utils/api";
import { handleServerError } from "@/utils/helpers";
import CustomReactSelect from "@/commonUI/ReactSelect";
import { getDashboardPeriodList } from "@/utils/constants";
import CustomLoading from "@/commonUI/Loading";

interface NewAppUserChartProps {
  title?: string;
  selectedPeriod?: string;
  handlePeriodChange: any;
  period: any;
  graphData: any;
  loader: any;
}

const NewAppUserChart: React.FC<NewAppUserChartProps> = ({
  title = "Statistics:",
  selectedPeriod,
  handlePeriodChange,
  period,
  graphData,
  loader,
}) => {
  // Mock data for different periods
  const getData = (period: string) => {
    const baseData = {
      "This Week": {
        categories: [
          "Jan",
          "Feb",
          "Mar",
          "Apr",
          "May",
          "Jun",
          "Jul",
          "Aug",
          "Sep",
          "Oct",
          "Nov",
          "Dec",
        ],
        series1: [14.5, 15.2, 16.8, 15.9, 17.2, 16.5, 17.8],
        series2: [15.8, 16.1, 17.5, 16.8, 18.1, 17.2, 18.5],
        series3: [15.4, 16.2, 17.6, 16.1, 18.6, 17.3, 18.2],
      },
      // "This Month": {
      //   categories: ["Week 1", "Week 2", "Week 3", "Week 4"],
      //   series1: [15.2, 16.8, 17.5, 18.2],
      //   series2: [16.5, 17.8, 18.5, 19.1],
      //   series3: [15.4, 16.2, 17.6, 16.1],
      // },
      // "This Year": {
      //   categories: ["Q1", "Q2", "Q3", "Q4"],
      //   series1: [16.2, 17.5, 18.1, 18.8],
      //   series2: [17.1, 18.2, 18.9, 19.5],
      //   series3: [15.4, 16.2, 17.6, 16.1],
      // },
    };
    return baseData[period as keyof typeof baseData] || baseData["This Week"];
  };
  const data = getData(period);

  const option = {
    grid: {
      left: "3%",
      right: "4%",
      bottom: "8%",
      top: "15%",
      containLabel: true,
    },
    xAxis: {
      type: "category",
      data: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
      boundaryGap: false,
      axisLine: {
        show: false,
      },
      axisTick: {
        show: false,
      },
      axisLabel: {
        color: "#6B7280",
        fontSize: 11,
        fontFamily: "Inter, sans-serif",
      },
      splitLine: {
        show: false,
      },
    },
    yAxis: {
      type: "value",
      min: 0,
      max: 4000,
      interval: 1000,
      axisLine: {
        show: false,
      },
      axisTick: {
        show: false,
      },
      axisLabel: {
        color: "#6B7280",
        fontSize: 11,
        fontFamily: "Inter, sans-serif",
        formatter: (value: number) => {
          if (value >= 1000) return `${value / 1000}k`;
          return value.toString();
        }
      },
      splitLine: {
        show: true,
        lineStyle: {
          color: "#F3F4F6",
          width: 1,
          type: "solid",
        },
      },
    },
    series: [
      {
        name: "Active Listings",
        type: "line",
        data: [1000, 1200, 2000, 2200, 1800, 1400, 1200, 2000, 3800, 3600, 3400, 4000],
        smooth: true,
        lineStyle: {
          color: "#3B82F6",
          width: 3,
        },
        itemStyle: {
          color: "#3B82F6",
        },
        symbol: "none",
        areaStyle: {
          color: {
            type: "linear",
            x: 0,
            y: 0,
            x2: 0,
            y2: 1,
            colorStops: [
              {
                offset: 0,
                color: "rgba(59, 130, 246, 0.1)",
              },
              {
                offset: 1,
                color: "rgba(59, 130, 246, 0.01)",
              },
            ],
          },
        },
      },
      {
        name: "Contributions",
        type: "line",
        data: [800, 1000, 1500, 3000, 3000, 2800, 3200, 3400, 3600, 3800, 3600, 4000],
        smooth: true,
        lineStyle: {
          color: "#10B981",
          width: 3,
        },
        itemStyle: {
          color: "#10B981",
        },
        symbol: "none",
        areaStyle: {
          color: {
            type: "linear",
            x: 0,
            y: 0,
            x2: 0,
            y2: 1,
            colorStops: [
              {
                offset: 0,
                color: "rgba(16, 185, 129, 0.1)",
              },
              {
                offset: 1,
                color: "rgba(16, 185, 129, 0.01)",
              },
            ],
          },
        },
      },
    ],
    tooltip: {
      trigger: "axis",
      backgroundColor: "rgba(0, 0, 0, 0.8)",
      borderColor: "transparent",
      textStyle: {
        color: "#fff",
        fontSize: 12,
      },
    },
    legend: {
      show: true,
      top: 0,
      itemGap: 20,
      textStyle: {
        color: "#6B7280",
        fontSize: 12,
      },
    },
  };

  return (
    <div className="mb-6 p-4 border border-border rounded-lg bg-white">
      <div className="flex justify-between items-center gap-4 mb-4">
        <CustomText className="text-sm font-semibold text-primary">
          {title}
        </CustomText>
        <div className="flex items-center gap-2">
          <CustomReactSelect
            value={period}
            items={getDashboardPeriodList}
            bindName="label"
            bindValue="value"
            onChange={(selectedOption) => {
              handlePeriodChange(selectedOption?.value);
            }}
            defaultValue={selectedPeriod}
          />
          {/* <select
            className="text-xs border border-gray-300 rounded px-2 py-1 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            value={period}
            onChange={(e) => handlePeriodChange(e.target.value)}
          >
            <option value="This Week">This Week</option>
            <option value="This Month">This Month</option>
            <option value="This Year">This Year</option>
          </select> */}
        </div>
      </div>

      <div className="h-64">
        {loader ? (
          <div>
            <CustomLoading />
          </div>
        ) : (
          <ReactECharts
            option={option}
            style={{ height: "100%", width: "100%" }}
            opts={{ renderer: "canvas" }}
          />
        )}
      </div>
    </div>
  );
};

export default NewAppUserChart;
