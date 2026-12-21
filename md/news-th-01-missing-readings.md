---
title: "TH-01 Design Note: How to Tell a Missing Reading from Zero"
description: "A proposed USB-C export for the TH-01 pairs each reading with a status field so a gap in the record stays visible."
url: https://www.pcbmold.com/news-th-01-missing-readings.html
updated: 2026-12-21
---

# TH-01 Design Note: How to Tell a Missing Reading from Zero

A proposed USB-C export for the TH-01 pairs each reading with a status field so a gap in the record stays visible.

December 21, 2026

· PCBMold

## One minute, two different records

Imagine opening a CSV file and seeing 0 ppm in the carbon monoxide column at 09:00. At 09:01 the sensor returns no sample. If the software writes another zero, the two rows look identical. A reviewer can no longer tell which minute produced a measurement.

## A proposed format for the export

The TH-01 design already calls for separate columns for temperature, humidity, oxygen, carbon monoxide and hydrogen sulfide. Our proposed change gives each channel a matching status field. A valid zero stays numeric. A missing sample leaves the number blank and records “missing” in the adjacent field. The other four channels can keep their own readings and status.

Simulated CO export

| Time | CO (ppm) | CO status |
| --- | --- | --- |
| 09:00 | 0 | valid |
| 09:01 | (blank) | missing |
| 09:02 | 2 | valid |

## What should appear on the device?

In the same example, the display would replace the CO value with a dash and a short “No data” label. The previous value would still be available in the log with its original timestamp. The proposed screen would show a new number only when the channel delivers a fresh, valid sample.

## A check for the first prototype

A bench test could replay three simulated inputs in sequence: a valid zero, a missing sample and a valid nonzero value. The reviewer would compare the screen with the corresponding CSV rows, then open the file in the customer’s spreadsheet software to see whether the empty field survives import. This is a proposed software test. It does not establish sensor accuracy or alarm performance.

The TH-01 is a design concept. All readings shown are simulated. Do not rely on it for personal protection or safety decisions.

## Planning a custom monitor?

[Explore the TH-01 →](https://www.pcbmold.com/th-01-temperature-humidity-logger.html) [Discuss a prototype →](https://www.pcbmold.com/request-a-quote.html?service=full&product=th01)

## Related news

[TH-01 Concept Adds Oxygen, CO and H₂S to the Display](https://www.pcbmold.com/news-th-01-five-readings.html) [All news →](https://www.pcbmold.com/news.html)
