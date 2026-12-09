---
title: "Presenting Data Without Misleading Readers"
slug: "presenting-data-without-misleading"
date: "2026-03-20"
description: "A practical checklist for choosing charts, showing uncertainty, labelling axes, and making data presentations accessible."
tags:
  - Data Visualization
  - Research Communication
  - Accessibility
---

# Presenting Data Without Misleading Readers

A chart can be technically accurate and still mislead. Truncated axes, missing baselines, selective ranges, and unclear labels can turn a modest difference into a dramatic one. Good data communication is mostly a matter of making the comparison explicit.

## Start with the question

Before choosing a chart, write down the question the reader should be able to answer. For example:

- Which category is largest?
- How has the value changed over time?
- How does one group compare with another?
- Where is the uncertainty greatest?

The question determines the chart type. A bar chart is good for comparing categories; a line chart is good for change over time; a scatter plot is good for relationships between two variables. A pie chart is rarely the clearest choice when there are more than a few categories.

## Show the baseline

Bar charts should usually start at zero, because the length of the bar encodes the value. A truncated axis exaggerates differences. If a non-zero baseline is necessary, say so explicitly and explain why.

Line charts do not have to start at zero when the change, rather than the absolute magnitude, is the subject. But the axis range should still be chosen deliberately, not to maximize visual drama.

## Show uncertainty

A single point estimate can look more precise than the evidence supports. Where possible, show:

- error bars or confidence intervals;
- the sample size;
- the number of observations behind each summary;
- individual points when the dataset is small.

If the uncertainty is too large to support a conclusion, say that. An honest "the data are consistent with no difference" is more useful than a confident claim that the data do not support.

## Label the parts that matter

Every chart should answer these questions without requiring the reader to guess:

- What is being measured?
- What are the units?
- What does each axis represent?
- What does each color or symbol mean?
- What is the time period or sample?

Put units in the axis label, not only in the caption. If a color encodes a category, provide a legend or direct labels. Do not rely on color alone to carry meaning.

## Make it accessible

Accessibility is part of accuracy. A reader using a screen reader, a monochrome display, or a small screen should still be able to understand the message.

- Provide a text summary of the main finding.
- Use patterns or labels in addition to color.
- Keep text large enough to read at the intended display size.
- Provide a data table when the chart contains many values.
- Write alternative text that describes the takeaway, not just the chart type.

A useful pattern is to pair the figure with one sentence that states what the reader should notice.

```text
Figure 1. Median response time by group, with 95% confidence intervals.
The groups overlap, so the data do not support a claim that one is faster.
```

## A short review checklist

Before publishing a chart, ask:

- [ ] Does the chart answer one clear question?
- [ ] Is the baseline appropriate for the encoding?
- [ ] Are the axes labeled with units?
- [ ] Is uncertainty visible or explicitly discussed?
- [ ] Is the sample size clear?
- [ ] Is color supplemented by labels or patterns?
- [ ] Is there a text summary for readers who cannot see the chart?
- [ ] Does the caption explain what to notice?

## A note on precision

More decimal places do not make a result more trustworthy. Round to a precision that matches the measurement and the decision. If a difference is smaller than the uncertainty, reporting it to three decimal places creates a false impression of precision.

## Further reading

- [W3C Web Accessibility Initiative: Tips for Writing for Web Accessibility](https://www.w3.org/WAI/tips/writing/)
- [Data-to-Viz](https://www.data-to-viz.com/) — chart selection guidance and examples.
- [W3C Web Accessibility Initiative](https://www.w3.org/WAI/)
