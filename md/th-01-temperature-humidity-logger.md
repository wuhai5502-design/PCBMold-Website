# TH-01 Temperature and Humidity Logger

A desktop logger concept for offices and storage rooms, with an e-paper display, a vented sensor compartment and USB-C data export.

Concept only. Specifications require prototype testing.

## Read the room at a glance

The proposed e-paper screen pairs current temperature and relative humidity with a trend line. A single front button would switch the graph between the last hour and the last day.

## Keep heat away from the sensor

The front vents expose the sensor to room air. The board layout would separate it from the power circuitry. Before tooling, compare readings against a reference instrument with USB power connected and disconnected.

## Take readings offline

The proposed firmware would store timestamped measurements locally and export CSV files over USB-C. For example, a five-minute interval produces 288 records per day, or 8,640 records in 30 days. Storage capacity and battery life depend on the final configuration.

## Plan your OEM version

Specify the operating range, accuracy target, recording interval and order quantity. Options to review include a wall mount, branded faceplate, custom display units and a different enclosure finish.
