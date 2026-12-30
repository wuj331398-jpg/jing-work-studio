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

## CMOS物理特性

![image-20261230141550741](assets/image-20261230141550741.png)
MOSFET结构：P型衬底为body层，Ldrawn为特征尺寸>=0.18um，Leff为有效尺寸。

- 设计参数：Ldrawn=length栅长，W=width栅宽

- 工艺参数：tox=氧化膜厚度（影响栅），Nsub=衬底掺杂浓度

模型化简如下：

![image-20261230142621280](assets/image-20261230142621280.png)
由于MOS管是对称器件，因此source和drain可以进行交换，二者的判断由电位决定，对NMOS高电压Drain，低电压Source；PMOS高电压Source，低电压Drain，而BJT是非对称器件，因此集电极和发射极无法交换。

NMOS的P衬底接低电位，反之PMOS的N衬底接高电位。

double-wellCMOS（双阱工艺）：标准CMOS工艺

![image-20261230152646146](assets/image-20261230152646146.png)
Q1:双阱工艺有两个NMOS，能将body端接不同电位吗？

A1：不能，NMOS都是做在P衬底上，因此所有的body端的电位连在一起。

Q2:不同的PMOS的body端可以接不同电位吗？

A2:可以，P衬底上可以制作多个N阱，一个N阱里的body端接一个电位，不同N阱的body端可以接不同电位，PMOS的body可以隔离。

![image-20261230153538792](assets/image-20261230153538792.png)
串扰：因为NMOS的P衬底存在一定的电阻，因此NMOS的body端均接同一个电位时，不同的NMOS会相互影响。

如何解决？--深N阱工艺，在深N阱中做不同的P阱使得NMOS的body端可以接不同的电位，NMOS with separate bulks

![image-20261230153849574](assets/image-20261230153849574.png)

其中，深N阱中的n+要接最高电位，保证正常工作。

- 优点：减少串扰reduced cross-talks、NMOS有单独的bulk
- 缺点：更大的芯片面积、更高制造成本（多一层掩膜）

### MOS symbols

![image-20261230162757626](assets/image-20261230162757626.png)
CMOS功能：

- 开关+电容，Gate绝缘
- VCCS，电压控制的电流源（栅压如何控制电流？）I-V特性
### CMOS工艺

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

---



## MOS管I-V特性

  ![image-20261230163532983](assets/image-20261230163532983.png)

1. 判断source和drain电位
2. Vg=0时，MOS管截止，无电流
3. Vg增加了一点点，gate端表面耗尽，但此时仍MOS截止没有电流
4. Vg继续增加至Vth，表面耗尽层持续扩大，形成两个电容（栅氧化层电容Cox、耗尽区电容Cdep），此时栅和衬底之间为两个电容串联，形成沟道，MOS开启
5. Vg继续增加，Vd>Vs=0，形成电流Id

**阈值电压Vth：表面反型电荷的浓度和衬底掺杂浓度相等的时候，对应的栅压为Vth**，阈值电压与掺杂浓度和氧化膜厚度成正比，随温度而变化。

**PVT**：P工艺、V电源、T温度。
$$
V_{T H}=\Phi_{\mathrm{MS}}+2 \Phi_{\mathrm{F}}+\frac{Q_{d e p}}{C_{o x}^{-}}
$$
其中，Cox为栅氧化层电容,
$$
C_{o x}=\varepsilon_{sio_{2}}*\varepsilon_{0}/t_{o x}
$$

工艺可提供：
- Nnormal NMOS
- M-Vth MOS
- L-Vth MOS
- Native MOS
