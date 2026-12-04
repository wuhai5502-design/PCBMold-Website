---
title: "PCB Assembly Files: A Checklist Before You Request a Quote"
description: "A checklist for PCB assembly files: Gerber and drill data, BOM details, pick-and-place data, assembly drawings, revision control and common mistakes."
url: https://www.pcbmold.com/pcb-assembly-files.html
updated: 2026-12-02
---

# PCB Assembly Files: A Checklist Before You Request a Quote

The fabrication, BOM and placement data an assembly quote depends on, and the file mistakes that cause requotes.

Last updated: December 1, 2026 · PCBMold

![Populated circuit board with connectors, components and test pads](https://www.pcbmold.com/assets/images/pcb-assembly-800.webp)

A PCB assembly quote is built from data. When the fabrication files, the bill of materials and the placement file agree with each other, the quote can be specific about parts, processes and tests. When they do not, the gaps turn into assumptions, questions or a requote after the order.

This checklist covers the file package for a turnkey or consigned assembly, and the details that are most often missing.

## 1. Fabrication data

The fabrication package defines the bare board. It should be complete enough to build the board without interpretation.

- **Gerber files** for every copper layer, solder mask, silkscreen and the board outline. Gerber X2 adds useful metadata such as layer function and net names.
- **Drill data** in Excellon format, with plated and non-plated holes identified and the drill table included.
- **Stack-up** with layer count, copper weight, dielectric thickness and any impedance requirements.
- **Surface finish** and solder mask colour, especially where the finish affects assembly or inspection.
- **Fabrication notes** for tolerances, testing, marking and any special process such as blind or buried vias.

Check that the board outline is closed and that the drill file uses the same origin as the Gerber data. A small offset between the two is easy to create and expensive to discover after the panels are made.

## 2. Bill of materials

The BOM is where most quote differences begin. A line that says only "100nF capacitor" leaves the package, voltage, dielectric and manufacturer open.

- Manufacturer name and manufacturer part number for each line, plus a clear description.
- Reference designators and quantity per board.
- Package or footprint so the part can be checked against the placement data.
- Do-not-populate (DNP) markings, so unpopulated parts are not quoted or fitted by mistake.
- Approved alternates or a statement that none are acceptable.
- Sourcing model: parts supplied by you (consigned) or sourced as part of the quote (turnkey).
- Any part with a long lead time, a lifecycle risk or a mandatory authorized source.

A BOM that has been checked against the schematic catches missing reference designators and duplicated lines before the quote stage. It is a five-minute check that prevents a common class of assembly error.

## 3. Pick-and-place data

The placement file tells the assembly line where each component goes. It is sometimes called a centroid, position or XY file.

- Reference designator, X and Y position, rotation and board side for every placed part.
- Units and origin stated explicitly. Mixed units are an avoidable source of placement errors.
- Consistency with the BOM: every placed reference in the BOM should appear in the file and vice versa.
- Panel or single-board coordinates, matching the fabrication panel.
- Fiducials defined and included in the fabrication data if the assembly needs them.

Rotation conventions differ between CAD tools. If the file is generated from a library with a different zero rotation, the assembly house may need to correct it, so state the convention or include a drawing.

## 4. Assembly drawings and test requirements

Some requirements do not fit neatly in a Gerber or BOM file. An assembly drawing is the right place for them.

- Polarity and orientation of connectors, LEDs, diodes and polarized capacitors.
- Connector mating direction and any cable or harness routing.
- Torque values, adhesives, conformal coating and masking requirements.
- Test points, programming headers, firmware version and configuration.
- Acceptance criteria and the tests the finished assembly must pass.

## 5. Keep one revision across every file

The most expensive file problem is a revision mismatch. A Gerber set from revision C with a BOM from revision B can produce a board that is built correctly and still does not work.

- Put the revision in every file name and in the title block of every drawing.
- Keep one change log that lists what changed and why.
- Send one complete package per revision, not a mix of new and old files.
- State which revision the quote should be based on.

## Common file mistakes

- Gerber and drill data generated from different board revisions.
- BOM lines without manufacturer part numbers, or with a part number that no longer matches the footprint.
- Placement rotation that does not match the footprints used on the board.
- Missing DNP markings, so parts are quoted and fitted that should be left off.
- No assembly drawing for polarity, connectors or test points.
- Panel dimensions that do not match the panel used for fabrication.

Most of these are visible in a quick cross-check: compare the reference designators in the BOM with the placement file, confirm the revision in the file names, and read the fabrication notes as if you were the person building the board.

## What to send with the quote request

- Gerber and drill files, plus the stack-up and fabrication notes.
- BOM with manufacturer part numbers and approved alternates.
- Pick-and-place file with units and origin stated.
- Assembly drawing and test requirements, if they exist.
- Quantity for the prototype, pilot and production build you are planning.
- Any file-sharing or NDA requirements, so the package can be handled accordingly.

If some of the package is still in progress, send what is ready and say what is missing. A quote that states its assumptions is more useful than one that silently fills the gaps.

For the housing side of the same project, the [enclosure checklist for an existing PCB](https://www.pcbmold.com/design-enclosure-for-existing-pcb.html) follows the same principle: define the interfaces before the tooling decision.

## Ready to quote a board and assembly?

Send the file package with quantities and test requirements. We will review the fabrication, sourcing and assembly points before quoting.

[Request a Quote →](https://www.pcbmold.com/request-a-quote.html)

[See PCB assembly services →](https://www.pcbmold.com/pcb-assembly.html)

## Frequently asked questions

Short answers for the decisions that come up before a quote.

### What is the minimum file set for a PCB assembly quote?

Gerber files, drill data, a BOM with manufacturer part numbers and a pick-and-place file cover most assemblies. Assembly drawings, test requirements and approved alternates reduce the questions that come back before quoting.

### Should the BOM include approved substitutes?

Yes. Listing approved alternates, or stating that none are allowed, avoids delays when a part is short or obsolete. Mark the parts where the exact manufacturer and part number are mandatory.

### What is a pick-and-place file?

A file that lists each component reference, its X and Y position, rotation and board side. It is sometimes called a centroid or position file. The format and units should be stated.

### Can you work from a partial file package?

Often yes, but the missing information becomes an assumption or a question. Send what you have and mark what is still in progress so the quote can state its basis.

## Related guides and comparisons

[Enclosure for an existing PCB →](https://www.pcbmold.com/design-enclosure-for-existing-pcb.html)

[3D printing, CNC or injection molding →](https://www.pcbmold.com/enclosure-manufacturing-process.html)

[Turnkey vs consigned assembly →](https://www.pcbmold.com/turnkey-vs-consigned-assembly.html)
