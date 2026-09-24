"use client";

import React from "react";
import ReactECharts from "echarts-for-react";
import CustomText from "@/commonUI/Text";

interface StatisticsChartProps {
  data: {
    months: string[];
    activeListings: number[];
    donations: number[];
  };
}

const StatisticsChart: React.FC<StatisticsChartProps> = ({ data }) => {
  const option = {
    // title: {
    //   text: "Statistics",
    //   textStyle: {
    //     fontSize: 18,
    //     fontWeight: "600",
    //     color: "#023e8a",
    //   },
    //   left: "20px",
    //   top: "10px",
    // },
    tooltip: {
      trigger: "axis",
      axisPointer: {
        type: "cross",
        label: {
          backgroundColor: "#6a7985",
        },
      },
      backgroundColor: "rgba(255, 255, 255, 0.95)",
      borderColor: "#e2e2e2",
      borderWidth: 1,
      textStyle: {
        color: "#333",
      },
    },
    legend: {
      data: ["Active Listings", "Contributions"],
      top: 0,
      // right: "20px",
      textStyle: {
        color: "#666",
        fontSize: 12,
      },
    },
    toolbox: {
      // feature: {
      //   saveAsImage: {
      //     title: "Save as Image",
      //   },
      // },
      right: "20px",
      top: "10px",
    },
    grid: {
      left: "3%",
      right: "4%",
      bottom: "3%",
      containLabel: true,
    },
    xAxis: [
      {
        type: "category",
        boundaryGap: false,
        data: data.months,
        axisLine: {
          lineStyle: {
            color: "#e2e2e2",
          },
        },
        axisLabel: {
          color: "#666",
        },
      },
    ],
    yAxis: [
      {
        type: "value",
        axisLine: {
          lineStyle: {
            color: "#e2e2e2",
          },
        },
        axisLabel: {
          color: "#666",
        },
        splitLine: {
          lineStyle: {
            color: "#f0f0f0",
          },
        },
      },
    ],
    series: [
      {
        name: "Active Listings",
        type: "line",
        stack: "Total",
        smooth: true,
        lineStyle: {
          width: 3,
          color: "#023e8a",
        },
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
                color: "rgba(2, 62, 138, 0.3)",
              },
              {
                offset: 1,
                color: "rgba(2, 62, 138, 0.05)",
              },
            ],
          },
        },
        emphasis: {
          focus: "series",
        },
        data: data.activeListings,
      },
      {
        name: "Contributions",
        type: "line",
        stack: "Total",
        smooth: true,
        lineStyle: {
          width: 3,
          color: "#52b788",
        },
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
                color: "rgba(82, 183, 136, 0.3)",
              },
              {
                offset: 1,
                color: "rgba(82, 183, 136, 0.05)",
              },
            ],
          },
        },
        emphasis: {
          focus: "series",
        },
        data: data.donations,
      },
    ],
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-100">
      <div className="border-b border-gray-200 mb-4 p-4">
        <CustomText className="text-lg font-semibold">Statistics</CustomText>
      </div>
      <ReactECharts
        option={option}
        style={{ height: "400px", width: "100%" }}
        opts={{ renderer: "canvas" }}
      />
    </div>
  );
};

export default StatisticsChart;
