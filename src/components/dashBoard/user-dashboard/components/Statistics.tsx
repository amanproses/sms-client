"use client";

import React from "react";
import ReactECharts from "echarts-for-react";
import CustomText from "@/commonUI/Text";

interface StatisticsData {
  months: string[];
  myContributions: number[];
  requestsReceived: number[];
}

interface StatisticsProps {
  data?: StatisticsData;
}

const Statistics: React.FC<StatisticsProps> = ({
  data = {
    months: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
    myContributions: [5200, 3600, 6000, 3600, 5400, 3600, 5200, 6000, 3600, 6400, 5400, 5400],
    requestsReceived: [3000, 2000, 3800, 2000, 3000, 2000, 3000, 3800, 2000, 3800, 3000, 3000]
  }
}) => {
  const option = {
    tooltip: {
      trigger: "axis",
      axisPointer: {
        type: "shadow",
      },
      backgroundColor: "rgba(255, 255, 255, 0.95)",
      borderColor: "#e2e2e2",
      borderWidth: 1,
      textStyle: {
        color: "#333",
      },
    },
    legend: {
      data: ["My Contributions", "Requests Received"],
      top: 0,
      right: 20,
      textStyle: {
        color: "#666",
        fontSize: 12,
      },
      itemWidth: 12,
      itemHeight: 12,
      icon: "circle",
    },
    grid: {
      left: "3%",
      right: "4%",
      bottom: "3%",
      top: "20%",
      containLabel: true,
    },
    xAxis: {
      type: "category",
      data: data.months,
      axisLine: {
        lineStyle: {
          color: "#e2e2e2",
        },
      },
      axisLabel: {
        color: "#666",
        fontSize: 11,
      },
      axisTick: {
        show: false,
      },
    },
    yAxis: {
      type: "value",
      axisLine: {
        show: false,
      },
      axisLabel: {
        color: "#666",
        fontSize: 11,
        formatter: (value: number) => {
          if (value >= 1000) {
            return `${value / 1000}k`;
          }
          return value.toString();
        },
      },
      splitLine: {
        lineStyle: {
          color: "#f0f0f0",
          type: "solid",
        },
      },
      axisTick: {
        show: false,
      },
    },
    series: [
      {
        name: "My Contributions",
        type: "bar",
        data: data.myContributions,
        itemStyle: {
          color: "#3B82F6",
          borderRadius: [4, 4, 0, 0],
        },
        barWidth: "35%",
        emphasis: {
          focus: "series",
        },
      },
      {
        name: "Requests Received",
        type: "bar",
        data: data.requestsReceived,
        itemStyle: {
          color: "#10B981",
          borderRadius: [4, 4, 0, 0],
        },
        barWidth: "35%",
        emphasis: {
          focus: "series",
        },
      },
    ],
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-100">
      <div className="border-b border-gray-200 p-4">
        <CustomText className="text-lg font-semibold text-textPrimary">
          Statistics
        </CustomText>
      </div>
      <div className="p-4 -mt-14">
        <ReactECharts
          option={option}
          style={{ height: "350px", width: "100%" }}
          opts={{ renderer: "canvas" }}
        />
      </div>
    </div>
  );
};

export default Statistics;
