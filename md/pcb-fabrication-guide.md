---
title: "PCB Fabrication: The Choices That Affect the Board"
description: "How layer count, base material, copper weight, surface finish and panelisation affect PCB fabrication, and the DFM checks to run before release."
url: https://www.pcbmold.com/pcb-fabrication-guide.html
updated: 2026-12-02
---

# PCB Fabrication: The Choices That Affect the Board

Manufacturing series · Part 1 of 3

A Gerber set can be fabricated more than one way. The stack-up, the laminate, the finish and the panel decide whether the board is reliable, repeatable and affordable.

Last updated: December 2, 2026 · PCBMold

![Example four-layer PCB stack-up with silkscreen, solder mask, copper, prepreg and FR-4 core](https://www.pcbmold.com/assets/images/pcb-stackup.png)

_An example four-layer stack-up; the final copper weight and dielectric thickness come from the fabricator._

Fabrication turns a set of Gerber files into a physical board. The files define the geometry; the fabrication choices define how reliably that geometry can be built, assembled and used. Most of those choices are made in the stack-up and the fabrication notes, before the files are released.

None of them is universal. A two-layer board for a low-speed controller and a four-layer board for a mixed-signal design need different answers. The useful question is what the board has to survive and how it will be assembled.

## Start with the stack-up

Layer count is a system decision, not only a cost decision. A two-layer board can be the right choice for a simple, low-density design. A four-layer board becomes worthwhile when you need a continuous return path, controlled impedance, or enough routing room to keep the board small.

- Put a continuous ground plane under the signal layers that need a short return path.
- Keep the stack symmetrical around the core; an unbalanced stack is more likely to warp during reflow.
- If impedance is controlled, define the target and the reference layer, and let the fabricator calculate the trace geometry.
- Use adjacent power and ground planes where they help, but do not rely on plane capacitance to replace decoupling.

## Choose the base material for the environment

Standard FR-4 covers most indoor electronics. The grade still matters: common Tg values sit around 130–170°C, and a higher-Tg laminate is worth considering when the board sees lead-free reflow, thermal cycling or a hot enclosure. For high-voltage spacing, compare CTI; for RF, compare Dk and Df rather than only the price.

- Ask for the laminate datasheet and compare Tg, Td, CTE and moisture absorption.
- Check the assembly temperature and the number of reflow passes, not only the operating temperature.
- For outdoor or humid environments, confirm the surface finish and any conformal coating plan as well.

## Match copper to current and thermal needs

Copper weight affects both current capacity and etch resolution. One ounce copper is the common starting point; two ounces helps with current, thermal spreading and heavy connectors, but it also makes fine traces and small gaps harder to etch. Agree the minimum trace, space and annular ring with the fabricator before layout, not after.

- Check voltage drop on long power traces, not only the current rating.
- Use thermal reliefs where soldering a plane would otherwise pull heat away.
- Keep copper balanced across the board to reduce warp and plating variation.

## Pick a surface finish for assembly

The finish protects the copper and decides how flat the pads are. Lead-free HASL is economical and robust; ENIG gives a flat surface for fine pitch and fine wire bonding; OSP is low cost but has a shorter shelf life and is sensitive to handling. The right answer depends on the pad pitch, the assembly process and how long the boards will sit before use.

- For fine-pitch parts and BGAs, pad flatness usually matters more than the finish name.
- State the finish on the fabrication drawing; do not leave it to a default.
- If the board will be stored, agree the packaging and shelf-life expectation.

## Solder mask, silkscreen and vias

These are small decisions with visible consequences. Solder mask dams between fine-pitch pads can be removed if the fabricator cannot hold them; say which side of that trade-off you prefer. Silkscreen should stay off pads and out of via holes. Vias in thermal pads may need plugging or filling, and test pads should be exposed deliberately.

- Decide whether vias are tented, plugged or open.
- Keep legend text clear of pads and board edges.
- Mark test points and polarity in a way the assembly team can read.

## Panelisation and board outline

Fabrication and assembly both happen on a panel, not on a single board. V-score suits straight outlines; routed tabs suit curved or irregular shapes. The panel needs fiducials, tooling holes and enough spacing for the assembly equipment. A panel drawing avoids assumptions about breakaway tabs and rail width.

- Agree the panel size, rail width and breakaway method with both fabrication and assembly.
- Add fiducials to the panel, not only to the single board.
- Keep copper and components away from the board edge and the rout path.

## Tolerances and fabrication notes

A fabrication note is not a substitute for a drawing, but it prevents silent assumptions. State the finished board thickness, hole sizes, plated versus non-plated holes, warp limit, impedance requirements and any marking. If a hole is specified as a finished diameter, say so; drill sizes and finished sizes are not the same thing.

## DFM checks before release

- Minimum drill and aspect ratio against the fabricator's capability.
- Minimum trace, space and annular ring, including the outer layers.
- Solder mask dams and slivers that may lift or disappear.
- Acid traps, isolated copper and copper too close to the board edge.
- Silkscreen over pads, via holes in pads, and missing solder mask openings.

## Common fabrication mistakes

- Choosing a stack-up for cost before checking return paths and impedance.
- Selecting a finish for appearance rather than assembly flatness.
- Releasing Gerbers without a fabrication drawing or notes.
- Forgetting panel fiducials and tooling holes until assembly asks for them.
- Letting the fabrication notes contradict the Gerber data.

## Releasing a board?

Send the stack-up, fabrication notes and assembly intent together. We will review the fabrication and assembly points before the panel is made.

[Request a Quote →](https://www.pcbmold.com/request-a-quote.html)

[All engineering guides →](https://www.pcbmold.com/engineering-guides.html)

## Questions from this part

Short answers to the questions this part raises most often.

### How many layers do I need?

Start with routing density, return paths, impedance and cost. Two layers suit simple, low-density boards; four layers usually make sense when you need a ground plane, controlled impedance or more routing room in a small outline.

### Does a higher-Tg laminate always make sense?

No. It helps when the board sees lead-free reflow, thermal cycling or a hot environment. For a simple indoor product, standard FR-4 is often enough; compare the datasheet rather than the label.

### ENIG or HASL?

ENIG gives a flat pad for fine pitch and long storage; lead-free HASL is economical and robust for coarser pitch. Decide with the assembly process and the pad geometry, not by habit.

### Can the fabricator panelise the board?

Yes, but agree the panel drawing: rail width, fiducials, tooling holes, breakaway method and array spacing. Panelisation affects both fabrication yield and assembly handling.

## Related capabilities

[What drives PCB cost →](https://www.pcbmold.com/pcb-enclosure-cost-guide.html)

[PCB material selection →](https://www.pcbmold.com/pcb-enclosure-materials-guide.html)

[PCB fabrication & assembly →](https://www.pcbmold.com/pcb-assembly.html)

[Custom electronics enclosures →](https://www.pcbmold.com/custom-electronics-enclosures.html)

[Box build assembly →](https://www.pcbmold.com/box-build-assembly.html)
