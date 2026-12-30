---
title: 模拟IC
description: Allen CMOS
tags:
  - learning
date: 2026-12-29
---
[IC圣经练习题库](https://analog-bibles.tokenzhang.com)

[100模型榜单](https://razavi-bench.tokenzhang.com)

## IC生产过程

- Ideas> system design >schematic design>circuit simulation>layout design >layout verification>mixed-signal integration>tapeout>package and testing

  拥有自己的生产线：IDM，包括三星,AMD，Intel，TI

  Fabless：TSMC/UMC/SMIC

  Ananlog IC design :ADC/DAC/PLL/Power/LDO/

  Digital IC design:RTL coding \Synthesis \place and route\timing analysis

  射频RF信号：<1mv，2GHZ：需要进行变频和信号放大（混频和高频放大器）

  传感器（加速器）：acceleration>MEMS accelerometer>C/Vconversion（将电容转换为电压)>Amplification>A/D Conversion>DSP>digital output

  optical receivers：

  模拟信号>【滤波和放大>A/D】（还包括power和clk）>数字信号

  模拟设计：

  - 链接数字与模拟信号
  - 对原始信号进行处理和放大
  - 高速数字电路设计
  - 混合信号电路和SOC

## Unit1 CMOS工艺

- 光刻

  晶圆尺寸以8英寸和12英寸为主

  ---

  

- 氧化

- 离子注入

  目的是对晶片做选择性掺杂，其中倾斜注入可避免沟道效应

  ![image-20261229145831405](assets/image-20261229145831405.png)

  ---

  

- 沉积

- 刻蚀

- 化学机械抛光

- 浅槽隔离

- 自对准硅化物技术

## MOS器件物理特性

  

