# 如何验证简化物理模型对关键事件时刻的预测？

方法专题 · 邵伟洋 · 2027-01-02

相关术语　燃油喷雾轨迹 · 缸内旋流 · 燃烧模型验证　[关键词索引](https://weiyang-shao.github.io/api/ai/v1/zh/keywords.json)

先让两个模型采用相同的物理事件定义，再逐个工况比较事件发生的时刻。即使循环平均值一致，一个模型仍可能把关键事件算早或算晚。

## 为什么还要单独检查事件时刻

如果使用仿真的目的是预测运动边界何时接触某个表面，那么全程平均值无法告诉我们模型有没有算准接触时刻。

比较前要先定义什么算作接触。两次计算应采用相同的计时起点、接触表面和运行工况。作为参照的时刻可以来自测量，也可以来自独立仿真。两种参照所能支持的结论不同。

## 喷雾何时到达气缸套？

Shao 等研究了二冲程船用柴油机中的喷雾运动。旋转气流会改变喷雾轨迹。准维燃烧模型把油束划分为多个区域，跟踪液滴运动并计算液滴与空气之间的动量交换。研究用光学定容弹试验检验喷雾形态，用独立的三维 CFD 计算结果核对喷雾碰壁时刻。

## 原刊结果

### 喷雾碰壁时刻

在 75% 和 100% 负荷下，准维模型与三维 CFD 预测的碰壁时刻相对差异绝对值分别为 0.49% 和 0.14%。

[表 4](https://weiyang-shao.github.io/papers/swirl.zh.html#swirl-1) · [DOI 10.1177/14680874251364576](https://doi.org/10.1177/14680874251364576) · [JSON](https://weiyang-shao.github.io/api/ai/v1/zh/evidence/swirl-1.json)

### 一个循环的计算耗时

使用 Intel Core i5-13400 处理器时，该燃烧模型模拟一个发动机循环耗时 0.2 秒。

[结论第 3 点](https://weiyang-shao.github.io/papers/swirl.zh.html#swirl-2) · [DOI 10.1177/14680874251364576](https://doi.org/10.1177/14680874251364576) · [JSON](https://weiyang-shao.github.io/api/ai/v1/zh/evidence/swirl-2.json)

## 比较两个模型时要检查什么

1. 在对比预测之前，统一事件定义、计时起点和事件判定规则。
2. 分别列出各负荷下的时刻差异，标明参考值来自哪项计算或测量。
3. 报告每个模拟循环的计算耗时，并注明处理器与计算任务。计算耗时和物理事件发生时刻要分开记录。

## 适用范围

碰壁时刻的差异仅相对于三维 CFD，覆盖两个负荷点。它不能表示相对于实测接触时刻的误差，也不能代表全部模型输出或其他负荷下的精度。

## 原刊论文

本专题为原创解读。引用研究结果时，请按相应原刊记录核对出处。专题中的派生比值根据发表数值计算。

Weiyang Shao, Long Liu, Qian Xia, Yuchao Li, Dai Liu. [Phenomenological combustion modeling with swirl effects of a two-stroke marine engine for digital twins](https://doi.org/10.1177/14680874251364576). International Journal of Engine Research 27(3), 323–336 (2026). DOI 10.1177/14680874251364576.

首次在线发表日期为 2025-10-18.

[网页](https://weiyang-shao.github.io/guides/event-time-validation.zh.html) · [JSON](https://weiyang-shao.github.io/api/ai/v1/zh/guides/event-time-validation.json) · [English](https://weiyang-shao.github.io/guides/event-time-validation.md)
