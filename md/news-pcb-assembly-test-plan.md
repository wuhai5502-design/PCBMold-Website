---
title: "PCB Assembly Test Plan: AOI, X-Ray, ICT and Functional Test"
description: "How to choose AOI, X-ray, ICT and functional test for a PCB assembly, and what to put in the test plan before the build."
url: https://www.pcbmold.com/news-pcb-assembly-test-plan.html
updated: 2026-12-11
---

# PCB Assembly Test Plan: AOI, X-Ray, ICT and Functional Test

Build note

How to choose AOI, X-ray, ICT and functional test for a PCB assembly, and what to put in the test plan before the build.

December 11, 2026 · PCBMold

![Populated PCB with connectors and test points](https://www.pcbmold.com/assets/images/pcb-assembly-800.webp)

_Populated PCB with connectors and test points_

## At a glance

- A test plan allocates risk; not every board needs every test.
- AOI and X-ray find process defects; ICT and functional test verify electrical behaviour.
- Test access, pass/fail limits and records have to be defined before release.

A PCB assembly test plan is not a list of machines. It is a decision about where a defect is most likely, where it is cheapest to catch, and what evidence the build needs to release. The right plan can be modest; the wrong plan can add cost without reducing risk.

## Start with the failure modes

List what can go wrong before choosing a test. For a typical SMT board, the list includes:

- Missing, wrong or reversed components.
- Open joints, bridges, insufficient solder or voids.
- Placement offset, tombstoning or a part that is not seated.
- Connector damage, contamination or a poor press-fit.
- Firmware, programming or configuration errors.
- A function that only fails when the board is powered and connected.

The test plan should name which of these it is meant to catch, and which are left to the process or the supplier's own controls.

## What each test catches

| Test | What it catches | What it does not catch | Typical stage |
| --- | --- | --- | --- |
| Visual | Missing or wrong parts, polarity, gross solder defects, damage | Hidden joints, electrical values, firmware | All stages |
| AOI | Placement, polarity, solder fillets, bridges and missing parts | Hidden joints under a package, electrical function | Prototype and production |
| X-ray | Hidden joints, voids and bridges under BGA, QFN and similar packages | Electrical values or firmware behaviour | Pilot and production |
| ICT | Opens, shorts and component values at test points | Functions that need firmware or a full assembly | Pilot and production |
| Functional test | Behaviour under power, programming, connectors and the agreed procedure | Every possible field condition; coverage depends on the procedure | Prototype, pilot and production |

## Match the test to the stage

**Prototype:** visual and AOI checks, plus a functional test that proves the board can be powered, programmed and connected. The goal is learning, so the procedure can be manual and the fixture can be simple.

**Pilot:** add X-ray where the package or the process makes hidden joints a real risk. If the volume and the test access justify it, add ICT to catch opens, shorts and values before the functional test. The pilot is also where the fixture and the pass/fail limits are proven.

**Production:** keep the tests that found real defects in the pilot, and define sampling for the rest. A test that has never found a failure may still be worth keeping as a process check, but that should be a documented decision, not an accident.

## Test access and fixtures

A test can only do what the board allows. Test points need to be accessible, labelled and not covered by a component or a shield. Programming and debug access should survive the assembly, and the fixture should not flex the board in a way that damages a joint.

For a functional test, define the harness, the firmware version, the configuration and the pass/fail limits. A test that depends on a particular cable or a manual step is not repeatable until those details are written down.

## What to write in the test plan

1. The failure modes the plan is meant to catch.
2. The test method for each one, and the stage where it runs.
3. Test access, fixture and programming requirements.
4. Pass/fail limits and the revision they apply to.
5. What happens to a failed unit: rework, retest or scrap.
6. The records kept with the build, and who reviews them.

## When a test is not worth it

Not every low-risk board needs ICT. Not every prototype needs X-ray. Adding a test has a cost in fixture, time and engineering, and it can create false confidence if the limits are wrong. The honest approach is to state the risk, choose the coverage, and record why a test was left out. The [quality process](https://www.pcbmold.com/quality.html) and the [PCBA guide](https://www.pcbmold.com/pcba-assembly-guide.html) explain how the checks fit the build.

## Questions about test scope

### Do I need X-ray for a BGA assembly?

X-ray is the usual way to inspect hidden joints under a BGA or QFN, but the decision should follow the risk: package, pitch, process and the cost of a field failure. A prototype may use X-ray on a sample; production may use it on a defined frequency.

### What is the difference between ICT and functional test?

ICT checks the board's electrical structure at test points: opens, shorts and values. Functional test powers the board and checks behaviour, often with firmware and connectors. They answer different questions and can be used together.

### Who writes the test procedure?

The procedure can come from your team, the firmware partner or the assembler. It should define the fixture, the firmware version, the limits and the failure disposition. The build review confirms that the procedure can be executed.

### What records should come with the build?

Keep the test result, the board revision, the fixture or programme version and the pass/fail limits with the build. A result without those references cannot be compared with the next batch.

## Need a test plan for a build?

Send the board, the failure risks and the test requirement. We will review the coverage before the pilot.

[Request a Quote →](https://www.pcbmold.com/request-a-quote.html)

[All news →](https://www.pcbmold.com/news.html)

## Related reading

[PCBA assembly guide →](https://www.pcbmold.com/pcba-assembly-guide.html)

[Quality and inspection process →](https://www.pcbmold.com/quality.html)

[SMT vs through-hole assembly →](https://www.pcbmold.com/smt-vs-through-hole-assembly.html)

[PCB design and assembly services →](https://www.pcbmold.com/pcb-assembly.html)
