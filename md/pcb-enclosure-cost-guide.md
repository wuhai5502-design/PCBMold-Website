---
title: "PCB, Enclosure and Assembly Cost: What Actually Drives the Number"
description: "How PCB fabrication, component sourcing, tooling, assembly and testing drive custom electronics cost, and what to settle before requesting a quote."
url: https://www.pcbmold.com/pcb-enclosure-cost-guide.html
updated: 2026-12-02
---

# PCB, Enclosure and Assembly Cost: What Actually Drives the Number

Decision guide · Cost

A quote is not a price list. It is the sum of a board, a bill of materials, a tool, an assembly sequence and a test plan. Change one and the number moves.

Last updated: December 2, 2026 · PCBMold

![Diagram of cost drivers for a custom electronics project](https://www.pcbmold.com/assets/images/guide-cost.png)

_The useful question is not only what a part costs, but what the next stage will cost because of it._

## Key takeaways

- Most of the cost is fixed by choices made before the quote: stack-up, part selection, tooling approach and test scope.
- Tooling is a one-time cost; the unit price depends on quantity, material, cycle time and yield.
- A lower unit price can come from a higher quantity, a simpler design or a narrower test scope. Those are different trade-offs.
- The most useful inquiry includes files, quantity, target date and the tests the product must pass.

## Why the same product can quote differently

Two suppliers can receive the same Gerbers and return different numbers because they are quoting different scopes. One may include component sourcing and test; another may assume consigned parts and a visual check only. One may include a tool with a single cavity; another may price a hardened tool with a slide. The number is only comparable when the scope is comparable.

For a custom electronics project, cost usually sits in five pools. Breaking the quote into those pools makes it easier to see which decisions are worth changing and which are not.

## The five cost pools

| Cost pool | What moves it | Where to reduce it |
| --- | --- | --- |
| PCB fabrication | Layer count, board size, copper weight, finish, tolerance, panel utilisation, quantity | Simplify the stack-up, use a standard finish, improve panel utilisation |
| Components | Part choice, package, approved alternates, reel or MOQ, lead time, sourcing model | Approve alternates, consolidate part numbers, avoid long-lead parts |
| Tooling and housing | Process, part size, cavitation, steel, slides, inserts, finish, expected life | Prototype before tooling, right-size the tool, avoid unnecessary slides |
| Assembly and test | SMT and through-hole content, stencil, fixtures, test coverage, rework, labour | Design for assembly, test by risk, keep test points accessible |
| Packing and freight | Labeling, accessories, packing, carton size, Incoterms, destination | Specify packing early, consolidate shipments, agree the Incoterm |

## PCB fabrication

The board is usually the smallest part of a finished unit, but it sets the yield of everything after it. Layer count is the biggest lever: a four-layer board can solve return-path and routing problems that a two-layer board cannot, and the extra fabrication cost may be smaller than the cost of a respin.

- **Size and panel:** the price follows the panel, not only the board. A small change in outline can improve the number of boards per panel.
- **Copper and finish:** two-ounce copper or ENIG can be justified by current, thermal or pad flatness; if not, a standard finish is usually enough.
- **Tolerance and inspection:** fine line, small annular ring, via-in-pad or a tight impedance target add process steps and review time.
- **Quantity:** fabrication has setup costs; a prototype panel and a production panel are not priced the same way per board.

## Components and assembly

On a populated board, the BOM often carries more cost uncertainty than the bare board. A part that is available in a reel, with an approved alternate, is easier to build than a part that must be sourced from one broker. The assembly process also matters: a board with fine-pitch parts, a press-fit connector and a selective conformal coat needs more process control than a single-sided board with a few through-hole parts.

- Check the approved manufacturer part number, the package and the temperature grade, not only the value.
- Ask for alternates before the build, not after a part is short.
- Keep test points and programming access on the board; test time is a recurring cost.
- Decide whether parts are consigned or sourced; the two models carry different risk and administration.

## Enclosure and tooling

Tooling is where a small design change can become a large cost. The process decides the tool: 3D printing and CNC need no steel, while injection molding needs a tool whose size, cavitation, steel and finish are matched to the volume. A tool with a slide or an insert costs more than a simple open-and-close tool, and a tool built for a short pilot run is not the same as one built for years of production.

- Prototype the housing before committing to steel; a fit check is cheaper than a tool change.
- Right-size cavitation to the forecast, not to the largest number anyone mentioned.
- Keep draft, wall thickness and gate position in the design review; they affect cycle time and scrap.
- Agree the cosmetic standard: a texture or high-gloss finish may need a different tool finish and inspection.

## Test, packing and freight

Test scope should follow risk. A visual check and a power-on test may be enough for a simple controller; a unit with radios, sensors or safety functions may need functional test, calibration or a burn-in step. Each added test has a fixture, a time and a record. Packing and freight are smaller lines, but they are easy to underestimate when the unit is fragile, heavy or shipped with accessories.

## Quantity, NRE and the unit price

NRE stands for non-recurring engineering: the one-time work that is not repeated per unit, such as tooling, fixtures, programming, setup and engineering review. Spreading NRE over more units lowers the unit price. That is why a production quote can look much lower per unit than a prototype quote without either quote being wrong.

But quantity is not the only variable. A larger order may move to a different process, a multi-cavity tool or a different test approach, and the unit price may not fall in a straight line. The useful comparison is total cost at the quantity you actually plan to buy, including tooling, test and freight.

## How to reduce cost without hurting the build

1. **Simplify before you negotiate** — Remove unnecessary layers, finishes, part variants and cosmetic requirements. A simpler design is cheaper at every stage.
2. **Approve alternates early** — An approved alternate can avoid a broker premium and a schedule slip. Approve the part, not only the value.
3. **Prototype the fit** — A printed or machined housing can settle connector access and mounting before a tool is cut.
4. **Test by risk** — Spend test time where a failure would be expensive. Not every unit needs every test.
5. **Give a real forecast** — Tool cavitation, material ordering and assembly setup all depend on the quantity you expect to buy.

## What to send for a useful quote

- Gerber, drill, BOM and pick-and-place files, or a clear statement of what is still missing.
- Board and housing models, or measured photos with the interfaces marked.
- Prototype and production quantities, and the target date.
- Test, packing, labeling and compliance requirements.
- Which parts you will supply and which should be sourced.

With those inputs, a quote can separate the one-time and recurring costs instead of hiding them in a single number.

## Want the cost split for your project?

Send the files, quantity and test requirements. We will separate one-time and recurring costs and show what is driving the number.

[Request a Quote →](https://www.pcbmold.com/request-a-quote.html)

[All engineering guides →](https://www.pcbmold.com/engineering-guides.html)

## Cost questions

The questions that come up before a first quote.

### Why can't you quote from a photo alone?

A photo can start a review, but it does not show dimensions, material, tolerances, connector part numbers or quantity. Those are the inputs that move the number, so a photo is a starting point rather than a quote.

### Is a higher quantity always cheaper per unit?

Usually it spreads tooling and setup over more units, but not always. A larger quantity may need a different tool, more test time or more material, and the unit price can change in steps rather than a straight line.

### What is NRE?

NRE is non-recurring engineering: the one-time cost of tooling, fixtures, programming, setup and engineering review. It is charged once, not per unit, which is why it has a large effect on small orders.

### Does a lower quote mean lower quality?

Not necessarily, but the scope has to match. Compare the material, finish, tool steel, test coverage, packing and who supplies the parts before comparing the number.

### Should tooling be paid separately?

It is often shown separately because it is a one-time cost with its own ownership and transfer terms. Ask what the tool price includes, who owns it and what happens if the project moves.

Read next

## Two more decisions that change the number

Schedule and material choice are not separate from cost. They are the same decision seen from another side.

- **Guide** — [Lead time and MOQ without the guesswork](https://www.pcbmold.com/lead-time-moq-guide.html)

- **Guide** — [PCB and enclosure materials that fit the product](https://www.pcbmold.com/pcb-enclosure-materials-guide.html)

## Related capabilities and comparisons

[PCB fabrication & assembly →](https://www.pcbmold.com/pcb-assembly.html)

[Custom electronics enclosures →](https://www.pcbmold.com/custom-electronics-enclosures.html)

[Box build assembly →](https://www.pcbmold.com/box-build-assembly.html)

[China vs local manufacturing →](https://www.pcbmold.com/china-vs-local-manufacturing.html)

[Turnkey vs consigned assembly →](https://www.pcbmold.com/turnkey-vs-consigned-assembly.html)
