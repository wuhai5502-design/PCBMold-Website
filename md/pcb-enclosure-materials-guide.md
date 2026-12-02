---
title: "PCB and Enclosure Materials: Choosing for the Product, Not the Catalogue"
description: "How to choose PCB laminate, copper, surface finish, solder mask and enclosure plastics for a custom electronics product, with the trade-offs that matter."
url: https://www.pcbmold.com/pcb-enclosure-materials-guide.html
updated: 2026-12-02
---

# PCB and Enclosure Materials: Choosing for the Product, Not the Catalogue

Decision guide · Materials

A material is a set of behaviours, not a label. The right choice depends on the environment, the assembly process and how the product will be used.

Last updated: December 2, 2026 · PCBMold

![Material swatches for FR-4, ABS, PC, PA66 and ENIG](https://www.pcbmold.com/assets/images/guide-materials.png)

_Board, finish, plastic and gasket are one system; changing one can change the others._

## Key takeaways

- Start with the environment: temperature, humidity, UV, chemicals, impact and ingress.
- FR-4 covers most indoor boards; higher Tg, CTI, Dk and Df matter only when the application needs them.
- Surface finish is an assembly decision as much as a corrosion decision: flatness and shelf life matter.
- Enclosure plastics trade impact strength, heat resistance, UV stability, cost and appearance; specify the grade, not only the family.

## Start with the environment

Material selection starts with the conditions the product will see, not with a preferred supplier catalogue. Four questions narrow the field quickly:

- **Temperature:** operating temperature, reflow exposure and any thermal cycling.
- **Environment:** indoor, outdoor, humidity, UV, salt, chemicals or cleaning agents.
- **Mechanical:** drop, impact, vibration, mounting torque and connector insertion force.
- **Compliance:** flammability, RoHS or REACH declarations, and any customer-specific material restrictions.

Write the answers down before comparing materials. A material that is better on one axis can be worse on another, and the trade-off should be visible.

## PCB base material

Standard FR-4 is the default for most indoor electronics because it is widely available, well understood and compatible with normal SMT assembly. The grade still matters. Common Tg values sit around 130–170°C; a higher-Tg laminate is worth considering when the board sees lead-free reflow, thermal cycling, a hot enclosure or a thick board with many layers.

For high-voltage spacing, compare CTI rather than only the Tg. For RF or high-speed designs, compare Dk and Df, and treat the stack-up as part of the electrical design. For a product that will be stored or shipped in humid conditions, check moisture absorption and the surface finish together, not separately.

- Ask for the laminate datasheet and compare Tg, Td, CTE and moisture absorption.
- Check the assembly temperature and the number of reflow passes, not only the operating temperature.
- For outdoor or humid products, plan conformal coating or another protection method as well.

## Copper and surface finish

Copper weight affects current capacity and etch resolution. One ounce copper is the common starting point. Two ounces helps with current, thermal spreading and heavy connectors, but it makes fine traces and small gaps harder to etch. Agree the minimum trace, space and annular ring with the fabricator before layout.

| Finish | Strength | Watch-out |
| --- | --- | --- |
| Lead-free HASL | Economical, robust, easy to inspect | Less flat; coarse-pitch and through-hole are its comfort zone |
| ENIG | Flat pads for fine pitch and long storage | More process steps; cost and nickel/gold control matter |
| OSP | Low cost, simple process | Shorter shelf life, sensitive to handling and multiple reflows |

For fine-pitch parts and BGAs, pad flatness usually matters more than the finish name. State the finish on the fabrication drawing; do not leave it to a default.

## Solder mask and legend

Solder mask protects the copper and controls solder bridging. On fine-pitch parts, mask dams may not survive; say which side of that trade-off you prefer. Silkscreen should stay off pads and out of via holes, and the legend should be readable after assembly. A dark mask with white legend is a common cosmetic choice, but it also affects inspection contrast; check it on a prototype before production.

## Enclosure plastics

Plastic selection is a balance of impact, heat, UV, chemical resistance, appearance, moulding behaviour and cost. The family name is only the start; the grade and the additive package matter.

| Material | Strengths | Watch-outs | Typical use |
| --- | --- | --- | --- |
| ABS | Good impact, easy to mould, economical, good surface | Moderate heat and UV; not the first choice for outdoor parts | Indoor enclosures, consumer devices, prototype-to-production |
| PC | High impact, better heat resistance, dimensional stability | Higher cost, more sensitive to moulding conditions, can stress-crack | Industrial controllers, devices with heat or impact risk |
| PC-ABS | Balance of PC strength and ABS processability | Property depends heavily on the blend; confirm the grade | Housings that need toughness without PC's full cost |
| PA66-GF | Stiffness, strength, heat resistance | Moisture absorption, anisotropic shrinkage, abrasive to tooling | Structural parts, brackets, industrial housings |
| TPE / TPU | Flexible, grippy, good for seals and overmoulds | Lower stiffness; bonding and overmoulding need a compatible substrate | Gaskets, strain relief, soft-touch areas |

For an outdoor product, UV stabilisation and colour fastness matter as much as impact strength. For a device that is cleaned with solvents, check chemical compatibility before choosing a texture or a painted finish. For a part with a thin wall or a long flow path, the material's flow behaviour can decide whether the tool fills.

## Metal parts and gaskets

When the housing needs stiffness, EMI shielding, thermal spreading or a premium feel, aluminium or steel may be the better choice. CNC machining avoids tooling but has a higher unit cost at volume; die-cast or stamped parts have their own tooling and minimums. Gaskets should be selected with the joint design: a compressed silicone or TPE gasket, a dispensed form-in-place gasket and an ultrasonic weld solve different problems. An IP rating is a system result, not a gasket datasheet claim.

## Finish, texture and colour

Finish is both functional and cosmetic. A texture can hide flow marks and fingerprints; a high-gloss surface shows every sink and scratch. Paint, laser marking, pad printing and in-mould decoration each have a minimum, a durability and a colour-matching method. For a colour match, give a Pantone, RAL or physical sample and agree the light source and the acceptable delta. For a textured part, approve a texture plaque or a T1 sample, not a screen image.

## How to specify a material

- Name the family and the grade, not only “ABS” or “PC”.
- State the environment, the expected life and any cleaning or sterilization exposure.
- Give the flammability, RoHS or REACH requirement and who provides the declaration.
- For plastics, state the colour, texture, gloss and the cosmetic acceptance standard.
- For the PCB, state the laminate, Tg or CTI requirement, copper weight and finish on the fabrication drawing.
- Ask for a sample or a T1 part before approving a production finish.

## Need help choosing a material?

Send the environment, the process and the cosmetic requirement. We will narrow the options and flag the trade-offs before the design is frozen.

[Request a Quote →](https://www.pcbmold.com/request-a-quote.html)

[All engineering guides →](https://www.pcbmold.com/engineering-guides.html)

## Material questions

The trade-offs buyers ask about most often.

### Is FR-4 always enough?

For most indoor, low-to-moderate thermal boards, yes. It is not automatically enough for high voltage, RF, high temperature or harsh environments; those need a different laminate or a different stack-up, and the datasheet decides.

### ABS or PC for an enclosure?

ABS is economical, easy to mould and good for many indoor products. PC adds impact and heat resistance but costs more and is more sensitive to moulding. PC-ABS is a middle ground; the grade matters more than the family name.

### What does Tg mean?

Tg is the glass transition temperature of the laminate. Above it, the material softens and dimensional and electrical behaviour change. A higher Tg helps with lead-free reflow, thermal cycling and hot environments, but it is not the only property to compare.

### Which surface finish is best for fine pitch?

ENIG is usually chosen for fine pitch because the pads are flat. Lead-free HASL is economical and robust for coarser pitch. OSP can work but has a shorter shelf life and is sensitive to handling and multiple reflows.

### Can you match a specific colour or texture?

Yes, with a physical standard: a Pantone or RAL reference, a sample part or a texture plaque. A screen image is not a reliable match. The acceptance should be agreed on a T1 or a production sample.

Read next

## Where material choices meet the process

The material decision is only useful if the process and the tool can hold it.

- **Guide** — [PCB fabrication: stack-up, laminate and DFM](https://www.pcbmold.com/pcb-fabrication-guide.html)

- **Guide** — [3D printing, CNC or injection molding](https://www.pcbmold.com/enclosure-manufacturing-process.html)

## Related capabilities

[PCB fabrication & assembly →](https://www.pcbmold.com/pcb-assembly.html)

[Custom electronics enclosures →](https://www.pcbmold.com/custom-electronics-enclosures.html)

[Injection molding tooling →](https://www.pcbmold.com/injection-molding-tooling-guide.html)
