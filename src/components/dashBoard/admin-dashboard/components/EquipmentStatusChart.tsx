"use client";

import React from "react";
import ReactECharts from "echarts-for-react";
import CustomText from "@/commonUI/Text";

interface EquipmentStatusChartProps {
  data: {
    categories: string[];
    pending: number[];
    completed: number[];
    changed: number[];
  };
}

const EquipmentStatusChart: React.FC<EquipmentStatusChartProps> = ({ data }) => {
  const option = {
    title: {
      text: "Equipment Status Overview",
      textStyle: {
        fontSize: 16,
        fontWeight: "600",
        color: "#023e8a",
      },
      left: "left",
    },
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
      data: ["Pending Requests", "Completed", "Changed Decisions"],
      top: "30px",
      textStyle: {
        color: "#666",
      },
    },
    grid: {
      left: "3%",
      right: "4%",
      bottom: "3%",
      containLabel: true,
    },
    xAxis: {
      type: "category",
      data: data.categories,
      axisLine: {
        lineStyle: {
          color: "#e2e2e2",
        },
      },
      axisLabel: {
        color: "#666",
        rotate: 0,
      },
    },
    yAxis: {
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
    series: [
      {
        name: "Pending Requests",
        type: "bar",
        stack: "total",
        emphasis: {
          focus: "series",
        },
        itemStyle: {
          color: "#ff9800",
          borderRadius: [0, 0, 0, 0],
        },
        data: data.pending,
      },
      {
        name: "Completed",
        type: "bar",
        stack: "total",
        emphasis: {
          focus: "series",
        },
        itemStyle: {
          color: "#52b788",
          borderRadius: [0, 0, 0, 0],
        },
        data: data.completed,
      },
      {
        name: "Changed Decisions",
        type: "bar",
        stack: "total",
        emphasis: {
          focus: "series",
        },
        itemStyle: {
          color: "#023e8a",
          borderRadius: [4, 4, 0, 0],
        },
        data: data.changed,
      },
    ],
  };

  return (
    <div className="bg-white rounded-xl p-6 shadow-sm border border-accent">
      <ReactECharts
        option={option}
        style={{ height: "400px", width: "100%" }}
        opts={{ renderer: "canvas" }}
      />
      
      {/* Summary stats */}
      <div className="mt-4 grid grid-cols-3 gap-4 pt-4 border-t border-accent">
        <div className="text-center">
          <CustomText className="text-lg font-bold text-orange-600">
            {data.pending.reduce((a, b) => a + b, 0)}
          </CustomText>
          <CustomText className="text-sm text-gray-600">
            Total Pending
          </CustomText>
        </div>
        <div className="text-center">
          <CustomText className="text-lg font-bold text-green-600">
            {data.completed.reduce((a, b) => a + b, 0)}
          </CustomText>
          <CustomText className="text-sm text-gray-600">
            Total Completed
          </CustomText>
        </div>
        <div className="text-center">
          <CustomText className="text-lg font-bold text-primary">
            {data.changed.reduce((a, b) => a + b, 0)}
          </CustomText>
          <CustomText className="text-sm text-gray-600">
            Total Changed
          </CustomText>
        </div>
      </div>
    </div>
  );
};

export default EquipmentStatusChart;
