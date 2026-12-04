---
title: "PCBA: What Changes When the Board Becomes an Assembly"
description: "What changes when a bare PCB becomes an assembly: sourcing model, stencil and reflow, inspection, test coverage and the details that cause rework."
url: https://www.pcbmold.com/pcba-assembly-guide.html
updated: 2026-12-02
---

# PCBA: What Changes When the Board Becomes an Assembly

Manufacturing series · Part 2 of 3

Assembly is not only “solder the parts”. Sourcing, stencil, placement, reflow, inspection and test each add a decision that is hard to undo after the first build.

Last updated: December 2, 2026 · PCBMold

![Populated circuit board with connectors and components, ready for assembly](https://www.pcbmold.com/assets/images/pcb-assembly-800.webp)

_A populated board: assembly adds the parts, the solder and the test that turn fabrication into a product._

A bare board becomes an assembly when components, solder and test are added. That changes the project more than the name. Sourcing, stencil design, placement, reflow, inspection and test each introduce decisions that are difficult to unwind after the first build.

The board may be the same; the process around it is not. The earlier those decisions are made, the fewer surprises appear at first article.

## The board is only one input

An assembly quote depends on more than the Gerber set. The BOM, the placement file, the assembly drawing and the test requirements all shape the process. A missing input becomes an assumption, and an assumption becomes rework.

- Bare board: fabrication data, finish, panel and fiducials.
- BOM: manufacturer part numbers, reference designators, DNP lines and approved alternates.
- Placement: reference, X/Y, rotation, side and units.
- Assembly drawing: polarity, connectors, test points and any coating or masking.
- Test: what must be measured, at what limits, and with which fixture.

## Decide who buys the parts

Turnkey and consigned are different risk models, not just different prices.

- **Turnkey:** the assembly team buys the parts. Fewer purchase orders for you, but you have less control over the exact supplier and the substitution policy.
- **Consigned:** you supply the parts. You keep control of the manufacturer and the lot, but you carry lead time, minimum order and quality risk; the assembly house still checks what arrives.
- **Mixed:** critical or long-lead parts are consigned, passives are bought with the build. This is common when one part has a fixed approved source.

Whichever model you choose, state who may approve a substitute and who owns the cost if a part is wrong.

## Check the BOM before it reaches the line

The BOM is both a purchasing document and a process document. A line that says only “100 nF capacitor” leaves the package, voltage and dielectric open. A line with a manufacturer part number that no longer matches the footprint is worse, because it looks precise.

- Manufacturer and manufacturer part number for every active or critical part.
- Reference designators, quantity per board and package.
- DNP markings, so unpopulated parts are not quoted or fitted.
- Approved alternates, or an explicit statement that none are allowed.
- Lifecycle status and moisture sensitivity level for parts that sit in storage.
- Packaging: tape and reel, tray or tube, as required by the placement equipment.

## Stencil, paste and reflow

The stencil is a process tool, not a copy of the pad. Aperture shape, area ratio and stencil thickness decide how much paste lands on each pad. For fine pitch, those details matter more than the printer model.

- Lead-free paste needs a reflow profile matched to the board and the components, not a generic curve.
- Nitrogen can help with oxidation on fine pitch, but it is not a substitute for a good profile.
- For double-sided assemblies, plan the second pass before the first: heavy parts and large connectors may need adhesive or a different order.

## Placement and the second side

Placement is where small conventions become expensive. Rotation is the classic example: two CAD tools can disagree about zero rotation, so the same file can place a part correctly in one and incorrectly in another. State the convention, or include a drawing.

- Panel fiducials and local fiducials for fine-pitch parts.
- Polarity marks on the assembly drawing, not only in the silkscreen.
- Thermal balance around small passives to avoid tombstoning.
- Support for heavy parts during the second reflow.

## Inspection that matches the risk

Inspection finds defects; test proves function. They are not interchangeable. Solder paste inspection catches paste volume problems before reflow; AOI catches placement and solder defects after reflow; X-ray is the usual way to look under a BGA. Agree the inspection standard and the sampling plan with the assembly team.

## Test coverage

Test points are a layout decision. If they are not on the board, the test fixture becomes a probe exercise or the coverage drops. Decide early between in-circuit test, flying probe, functional test and programming, and write down the pass/fail limits.

- In-circuit test is efficient at volume but needs a fixture and accessible test points.
- Flying probe avoids a fixture and suits low volume or prototypes.
- Functional test proves the product behaves, but only for the functions you define.
- Programming and configuration need a defined interface and a record of the version.

## Coating, potting and cleaning

Conformal coating, potting and cleaning are process decisions with a cost and a rework penalty. Coating helps with moisture, chemicals and vibration, but it must be masked correctly and cured before test or packing. It is not a substitute for cleaning; residue under a coating can cause failures later.

## Common assembly mistakes

- Component rotation that does not match the footprints.
- Missing DNP markings, so parts are fitted that should be left off.
- Substituting a part without approval because the original was short.
- No test points, or test limits that nobody agreed.
- Panel and fiducials omitted until the first build.

## Ready to assemble?

Send the BOM, placement file and test requirements. We will review sourcing, stencil and test coverage before the first build.

[Request a Quote →](https://www.pcbmold.com/request-a-quote.html)

[All engineering guides →](https://www.pcbmold.com/engineering-guides.html)

## Questions from this part

Short answers to the questions this part raises most often.

### Turnkey or consigned parts?

It depends on how much control you need and how much supply risk you want to carry. Turnkey is simpler; consigned keeps the approved manufacturer in your hands. Mixed models are common when only a few parts are critical.

### Can I supply my own components?

Yes. The parts are checked on arrival for part number, packaging and condition, and any substitution still needs approval. Consigned parts do not remove the assembly house's responsibility to report a problem.

### Do I need in-circuit test?

Not always. In-circuit test pays off at volume and when the board has accessible test points. For low volume, flying probe or a functional test can be the better fit.

### How are BGAs inspected?

X-ray is the usual method for solder joints under the package, supported by AOI for placement and visible joints. Agree whether the check is 100% or sampled before the build starts.

## Related capabilities and comparisons

[PCB fabrication & assembly →](https://www.pcbmold.com/pcb-assembly.html)

[PCB assembly files checklist →](https://www.pcbmold.com/pcb-assembly-files.html)

[Request a quote →](https://www.pcbmold.com/request-a-quote.html)

[SMT vs through-hole assembly →](https://www.pcbmold.com/smt-vs-through-hole-assembly.html)

[Turnkey vs consigned assembly →](https://www.pcbmold.com/turnkey-vs-consigned-assembly.html)
