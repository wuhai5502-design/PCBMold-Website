---
title: "PCB, PCBA and Injection Molding Glossary"
description: "A practical glossary of PCB, PCBA, enclosure and injection molding terms used in custom electronics manufacturing, from Gerber and BOM to T1 and DFM."
url: https://www.pcbmold.com/pcb-manufacturing-glossary.html
updated: 2026-12-02
---

# PCB, PCBA and Injection Molding Glossary

Reference · Glossary

The terms that appear in a file package, a fabrication drawing, a tooling review and a quote, explained in the way a project uses them.

Last updated: December 2, 2026 · PCBMold

![Glossary of PCB, PCBA and injection molding terms](https://www.pcbmold.com/assets/images/guide-glossary.png)

_A shared vocabulary shortens the review: the same word should mean the same thing to design, fabrication, tooling and assembly._

## Key takeaways

- Most misunderstandings come from a term being used at the wrong stage, not from a missing definition.
- A file term, a process term and a commercial term can sound similar but answer different questions.
- Use the glossary with the guide that covers the decision, not as a substitute for the drawing or the quote.

## Files and documents

- **Gerber:** The image data for each copper, mask, silkscreen and drill layer. It describes geometry, not the stack-up or the finish.
- **Drill file:** The hole positions, diameters and plating information, usually in Excellon format.
- **BOM:** Bill of materials: the approved parts, reference designators, quantities and manufacturer part numbers for an assembly.
- **Pick-and-place:** Also called centroid or POS file: the X/Y position, rotation and side of each component for the assembly machine.
- **Assembly drawing:** The drawing that shows connector positions, polarity, assembly notes, torque and any part that is not obvious from the BOM.
- **STEP:** A 3D CAD exchange format used to check the board, housing, connectors and cable clearance together.
- **DFM:** Design for manufacturability: the review that checks whether the design can be built repeatably at the intended process and volume.
- **DFA:** Design for assembly: the review of access, orientation, fasteners, cable routing and the sequence used to put the unit together.
- **Revision:** The controlled version of a file set. A build should point to one revision, and a change should create a new one.
- **ECO:** Engineering change order: the record of a change, its reason, its approval and the files or parts it affects.

## PCB fabrication

- **Stack-up:** The order and thickness of copper, prepreg and core layers, including the target impedance and the total board thickness.
- **Prepreg:** Partially cured resin-impregnated glass cloth used to bond layers during lamination.
- **Core:** A fully cured laminate with copper on both sides; it forms the rigid centre of many multilayer boards.
- **FR-4:** A family of glass-reinforced epoxy laminates. “FR-4” alone does not define Tg, CTI or electrical performance; the grade does.
- **Tg:** Glass transition temperature: the point where the laminate softens and its properties change. Higher Tg helps with thermal exposure but is not the only property to compare.
- **CTI:** Comparative tracking index: a measure of resistance to surface electrical tracking, relevant to creepage and clearance.
- **Copper weight:** The copper thickness, usually stated in ounces per square foot. One ounce is about 35 µm.
- **Solder mask:** The protective coating over the copper, with openings at pads and test points. It is not a substitute for proper spacing.
- **Silkscreen:** The printed legend: reference designators, polarity marks, warnings and connector labels.
- **Surface finish:** The coating that protects exposed copper and provides a solderable surface, such as HASL, ENIG or OSP.
- **HASL:** Hot air solder levelling: a tin-lead or lead-free solder finish, economical and robust, with less flat pads than ENIG.
- **ENIG:** Electroless nickel immersion gold: a flat finish used for fine pitch, BGAs and long storage.
- **OSP:** Organic solderability preservative: a thin organic finish with a shorter shelf life and sensitivity to handling.
- **Via:** A plated hole that connects layers. A via may be through, blind or buried, and may be tented, plugged or filled.
- **Annular ring:** The copper ring around a drilled hole. Too small a ring increases the risk of breakout and plating defects.
- **Panelisation:** Arranging boards in a panel with rails, fiducials, tooling holes and a breakaway method for fabrication and assembly.
- **Fiducial:** A visual reference mark used by the placement or inspection machine to align the board.
- **Controlled impedance:** A trace geometry designed to hit a target impedance, defined with the reference layer and the stack-up.
- **V-score:** A scoring method for separating boards, leaving a controlled web that snaps after assembly.

## PCBA and assembly

- **SMT:** Surface-mount technology: parts are placed on pads and joined by reflowing solder paste.
- **THT:** Through-hole technology: leads pass through the board and are soldered, often by wave or selective soldering.
- **Stencil:** A thin metal template that deposits solder paste on the pads before placement.
- **Solder paste:** A mixture of solder powder and flux that becomes the joint during reflow.
- **Reflow:** The thermal profile that melts the paste and forms the solder joints. The profile depends on the board, the parts and the paste.
- **Wave soldering:** A bulk soldering method for through-hole parts, using a standing wave of molten solder.
- **AOI:** Automated optical inspection: a camera-based check for placement, polarity, solder and visible defects.
- **X-ray:** Inspection through the board, used for BGA, QFN and other hidden joints that AOI cannot see.
- **ICT:** In-circuit test: a bed-of-nails or flying-probe test of nets and component values on an assembled board.
- **FCT:** Functional circuit test: a test of the board or unit against its intended behaviour, often with a fixture and firmware.
- **Conformal coating:** A thin protective film applied to a assembled board to resist moisture, contamination or corrosion.
- **Rework:** Repair or replacement of a component or joint after the initial assembly.
- **DNP:** Do not populate: a BOM or drawing instruction that a reference designator is intentionally left unplaced.
- **Turnkey:** A sourcing model where the assembler buys the components and delivers the populated board.
- **Consigned:** A sourcing model where the customer supplies the components and the assembler provides the process.

## Enclosure and tooling

- **Draft:** The taper on a vertical wall that lets the part release from the tool. Too little draft causes drag marks and ejection damage.
- **Wall thickness:** The nominal thickness of a moulded wall. It affects fill, cooling, stiffness, sink and warpage.
- **Gate:** The small opening where plastic enters the cavity. Its position and size affect flow, weld lines and appearance.
- **Runner:** The channel that carries plastic from the sprue to the gate.
- **Sprue:** The main channel from the machine nozzle into the mould.
- **Cooling:** The channels and process that remove heat from the part. Cooling time is often the largest part of the cycle.
- **Ejector pin:** A pin that pushes the finished part out of the cavity. Its position can leave a visible mark.
- **Slide:** A moving tool component that forms an undercut or a side feature. Slides add cost, wear and maintenance.
- **Insert:** A metal or other part placed into the mould and bonded into the plastic during moulding.
- **Cavitation:** The number of parts a tool produces per cycle. More cavities raise tool cost and output.
- **Tool steel:** The steel grade used for the cavity and core. It is selected for wear, polishability, corrosion and production life.
- **T1:** The first trial of a new tool, used to check fill, dimensions, cosmetics and fit before production.
- **First article:** The part or assembly checked against the drawing before full production; T1 is the moulding example.
- **Flash:** Excess plastic at the parting line or an opening, caused by tool fit, pressure or wear.
- **Sink:** A visible depression caused by uneven cooling or a thick section shrinking away from the surface.
- **Warpage:** Distortion after moulding caused by uneven shrinkage, cooling or fibre orientation.
- **Texture:** The surface pattern applied to the tool or the part, specified by a plaque or a standard.
- **Gasket:** A compressible seal between two surfaces. The joint design, compression and material decide whether it seals.
- **IP rating:** Ingress protection rating for dust and water. It is a system result, not a single material property.
- **CNC:** Computer numerical control machining: cutting a part from stock, useful for prototypes and low volume without a mould.
- **3D printing:** Additive manufacturing used for fit checks and low-volume parts; the process and material affect strength and finish.

## Commercial terms

- **NRE:** Non-recurring engineering: the one-time cost of tooling, fixtures, programming, setup and engineering review.
- **Tooling:** The mould, fixture or program needed to make a part. It is usually a one-time cost with its own ownership terms.
- **Unit price:** The recurring price per accepted unit, excluding one-time costs unless the quote says otherwise.
- **Lead time:** The time from a defined start point to a defined delivery point. Always ask which start and end the number refers to.
- **MOQ:** Minimum order quantity: the smallest quantity a process can economically accept, set by panel, reel, tool, setup or material minimums.
- **Incoterms:** Standard trade terms that define who arranges and pays for freight, insurance and customs.
- **Pilot build:** A small production run used to validate the process, fixtures, test and yield before mass production.
- **Mass production:** Repeatable production at the planned volume, using the approved revision, process and test plan.

## Not sure which term applies to your file?

Send the file or the drawing and tell us what stage you are at. We will use the same vocabulary in the review and the quote.

[Request a Quote →](https://www.pcbmold.com/request-a-quote.html)

[All engineering guides →](https://www.pcbmold.com/engineering-guides.html)

## Glossary questions

Three terms that are often confused, and one commercial question.

### What is the difference between DFM and DFA?

DFM checks whether the design can be manufactured repeatably: stack-up, tolerances, tooling, panel and process. DFA checks whether the product can be assembled and serviced: access, orientation, fasteners, cable routing and sequence.

### What is a T1 sample?

T1 is the first trial of a new injection mould. It is used to check fill, dimensions, cosmetics and fit before the tool is adjusted for production.

### What is the difference between turnkey and consigned?

In a turnkey build the assembler buys the components; in a consigned build the customer supplies them. The sourcing model changes who owns part risk, lead time and substitution approval.

### What does MOQ mean in practice?

It is the smallest quantity a process can economically accept. It is driven by panel size, component reels, tool cavitation, setup and material minimums, so it changes with the project rather than being one company-wide number.

Read next

## Put the vocabulary to work

The manufacturing series follows one board from fabrication to assembly and the tool.

- **Part 1** — [PCB fabrication: stack-up, materials and DFM](https://www.pcbmold.com/pcb-fabrication-guide.html)

- **Guide** — [What actually drives PCB and enclosure cost](https://www.pcbmold.com/pcb-enclosure-cost-guide.html)

## Related capabilities

[All engineering guides →](https://www.pcbmold.com/engineering-guides.html)

[PCB fabrication & assembly →](https://www.pcbmold.com/pcb-assembly.html)

[Request a quote →](https://www.pcbmold.com/request-a-quote.html)
