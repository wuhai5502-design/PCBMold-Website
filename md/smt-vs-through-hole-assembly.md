---
title: "SMT vs Through-Hole Assembly: Choosing the Process"
description: "How SMT and through-hole assembly differ in density, cost, thermal and mechanical requirements, and why most boards use both."
url: https://www.pcbmold.com/smt-vs-through-hole-assembly.html
updated: 2026-12-04
---

# SMT vs Through-Hole Assembly: Choosing the Process

Comparison guide · Assembly

The choice is usually made per part, not per board. Density, current, mechanical load and rework decide which process fits.

Last updated: December 4, 2026 · PCBMold

![PCB cross-section showing an SMT part on pads and a through-hole part with leads](https://www.pcbmold.com/assets/images/compare-smt-tht.png)

_The process decision is per part; the board usually needs both._

## Key takeaways

- SMT places parts on pads and reflows them; through-hole parts have leads that pass through the board.
- SMT suits dense, small, fine-pitch parts; through-hole suits connectors, transformers, high-power and mechanically loaded parts.
- Most production boards are mixed, and the cost of hand or selective soldering belongs in the comparison.
- The layout decision affects pads, apertures, hole size, annular ring, panel design and test access.

## Two processes, one board

Surface-mount technology (SMT) places components on pads and joins them by reflowing solder paste. Through-hole technology (THT) inserts leads through drilled holes and solders them, often by wave or selective soldering. Both can be used on the same board, and most production boards are mixed.

The useful question is not “SMT or THT?” but “which process does this part need?”. A fine-pitch sensor and a locking connector can live on the same board and should.

## Side by side

| Dimension | SMT | Through-hole |
| --- | --- | --- |
| Density | High; small packages and fine pitch | Lower; the hole and lead take space |
| Mechanical strength | Good for light parts; large parts may need adhesive or extra support | Strong for connectors, transformers and parts under load |
| Thermal path | Good with thermal pads and vias | Good for high-power leads and heat-generating parts |
| Assembly | Stencil, paste, placement, reflow | Insertion plus wave, selective or hand soldering |
| Rework | Hot air or infrared; fine pitch needs skill | Desoldering and reflow; often easier for large leads |
| Inspection | AOI, X-ray for hidden joints | Visual and X-ray for barrel fill |

## Where SMT wins

SMT is the default for dense digital and mixed-signal boards. It allows small packages, fine pitch, double-sided assembly and a compact outline. A reflow oven handles many parts in one pass, which is why SMT is usually the lower-cost process at volume for the parts it can place.

- Fine-pitch ICs, passives, sensors and modules.
- Double-sided assemblies where one side must stay clear.
- Thermal pads and exposed pads that need a controlled reflow profile.
- Products where board area is the constraint.

SMT is not automatically right for a large connector. A heavy part can be damaged by a cable pull or a drop; a through-hole or a reinforced mounting may be the better choice.

## Where through-hole wins

Through-hole is still the right process for parts that carry mechanical load, high current or a lot of heat. A connector that is plugged and unplugged repeatedly, a transformer, a relay or a terminal block often benefits from a lead that passes through the board and a solder joint with a visible barrel fill.

- Connectors, terminals and parts under cable or drop load.
- Power components and parts that need a strong thermal path.
- Parts that are easier to service or replace with a soldering iron.
- Designs where the mechanical interface matters more than density.

Through-hole does not mean “old”. A modern mixed board uses SMT for the dense logic and through-hole for the interfaces that must survive handling.

## Mixed assembly and the cost of the second process

A mixed board usually goes through SMT first, then through-hole insertion and soldering. The second process adds setup, handling and inspection. If only a few through-hole parts remain, hand or selective soldering may be cheaper than a wave solder setup; if there are many, wave soldering can be faster.

The cost is not only the solder joint. It is the stencil, the paste, the placement program, the selective solder nozzle or wave fixture, the inspection time and the rework risk. The [PCBA guide](https://www.pcbmold.com/pcba-assembly-guide.html) covers the process in more detail.

## Design implications

- **Pads and apertures:** SMT pads need the right stencil aperture; too much paste causes bridging, too little causes opens.
- **Holes and annular rings:** through-hole parts need a finished hole, a lead clearance and enough annular ring for a reliable joint.
- **Clearance:** a through-hole barrel and a nearby SMT pad can compete for space; check the assembly drawing, not only the schematic.
- **Panel design:** wave solder and selective solder need rails, clearance and sometimes a pallet.
- **Test access:** leave test points that both processes can reach after assembly.

## How to choose

1. **Start with the part** — Package, current, thermal load, mechanical load and serviceability decide the process more than a board-level preference.
2. **Check the assembly sequence** — If the board is double-sided or has tall parts, the order of SMT and through-hole changes the fixture and the handling.
3. **Count the exceptions** — A few through-hole parts may be hand-soldered; many may justify wave or selective equipment.
4. **Design the test** — Decide how each joint will be inspected and how the assembly will be tested before the layout is frozen.

## What to send

- Gerber, drill, BOM and pick-and-place files.
- Assembly drawing with connector and polarity marks.
- Which parts are through-hole, and any hand-solder or selective-solder requirement.
- Test plan and any keep-out or coating requirement.

## Have a mixed-technology board?

Send the files and the assembly drawing. We will review the through-hole content, the soldering method and the test access before quoting.

[Request a Quote →](https://www.pcbmold.com/request-a-quote.html)

[All engineering guides →](https://www.pcbmold.com/engineering-guides.html)

## SMT and through-hole questions

The process questions that come up before layout freeze.

### Can a board use both SMT and through-hole parts?

Yes, and most production boards do. The usual sequence is SMT reflow first, then through-hole insertion and wave, selective or hand soldering.

### Is through-hole more reliable?

Not in general. It is stronger for parts under mechanical load and high current. For dense logic and fine-pitch parts, SMT is the appropriate process. Reliability depends on the joint design, the process and the inspection.

### Why does a mixed board cost more?

It adds a second process: another setup, more handling, a different soldering method and more inspection. The cost is in the transition, not only in the parts.

### Can all through-hole parts be hand-soldered?

Not always. Hand soldering is viable for a few parts, but it is slower and less repeatable at volume. The choice depends on the count, the joint type and the thermal mass.

### What should be on the assembly drawing?

Connector positions, polarity, through-hole parts, any hand-solder notes, test points, coating keep-outs and the parts that are not obvious from the BOM.

Read next

## Two more decisions around the assembly

The sourcing model and the process choice both affect the build.

- **Guide** — [Turnkey vs consigned assembly](https://www.pcbmold.com/turnkey-vs-consigned-assembly.html)

- **Guide** — [PCBA: from bare board to tested assembly](https://www.pcbmold.com/pcba-assembly-guide.html)

## Related capabilities

[PCB fabrication & assembly →](https://www.pcbmold.com/pcb-assembly.html)

[PCB assembly files →](https://www.pcbmold.com/pcb-assembly-files.html)

[Request a quote →](https://www.pcbmold.com/request-a-quote.html)
