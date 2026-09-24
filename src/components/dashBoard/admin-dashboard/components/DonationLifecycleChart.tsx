"use client";

import React from "react";
import ReactECharts from "echarts-for-react";
import CustomText from "@/commonUI/Text";

interface DonationLifecycleChartProps {
  data: {
    name: string;
    value: number;
    color: string;
  }[];
}

const DonationLifecycleChart: React.FC<DonationLifecycleChartProps> = ({
  data,
}) => {
  const option = {
    // title: {
    //   text: "Donation Life Cycle",
    //   textStyle: {
    //     fontSize: 18,
    //     fontWeight: "600",
    //     color: "#023e8a",
    //   },
    //   left: "center",
    //   top: "10px",
    // },
    tooltip: {
      trigger: "item",
      formatter: "{a} <br/>{b}: {c} ({d}%)",
      backgroundColor: "rgba(255, 255, 255, 0.95)",
      borderColor: "#e2e2e2",
      borderWidth: 1,
      textStyle: {
        color: "#333",
        top: 10,
      },
    },
    legend: {
      orient: "horizontal",
      bottom: 0,
      textStyle: {
        color: "#666",
        fontSize: 12,
      },
      itemWidth: 12,
      itemHeight: 12,
    },
    series: [
      {
        name: "Equipment Status",
        type: "pie",
        radius: ["45%", "65%"],
        center: ["50%", "55%"],
        avoidLabelOverlap: false,
        itemStyle: {
          borderRadius: 4,
          borderColor: "#fff",
          borderWidth: 2,
        },
        label: {
          show: false,
          position: "center",
        },
        emphasis: {
          label: {
            show: true,
            fontSize: 16,
            fontWeight: "bold",
            color: "#023e8a",
          },
          itemStyle: {
            shadowBlur: 10,
            shadowOffsetX: 0,
            shadowColor: "rgba(0, 0, 0, 0.5)",
          },
        },
        labelLine: {
          show: false,
        },
        data: data.map((item) => ({
          value: item.value,
          name: item.name,
          itemStyle: {
            color: item.color,
          },
        })),
      },
    ],
  };

  // Calculate total for center display
  const total = data.reduce((sum, item) => sum + item.value, 0);

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-100">
      <div className="border-b border-gray-200 mb-4 p-4">
        <CustomText className="text-lg font-semibold">
          Contributions Life Cycle
        </CustomText>
      </div>
      <div className="relative">
        <ReactECharts
          option={option}
          style={{ height: "350px", width: "100%" }}
          // style={{ height: "100%", width: "100%" }}
          opts={{ renderer: "canvas" }}
        />
        {/* Center text overlay */}
        <div className="absolute inset-0 flex gap-5 flex-col items-center justify-center pointer-events-none mt-8">
          <CustomText className="text-3xl font-bold text-textPrimary">
            {total.toLocaleString()}
          </CustomText>
          <CustomText className="text-sm text-gray-500">
            Total Items
          </CustomText>
        </div>
      </div>
    </div>
  );
};

export default DonationLifecycleChart;
