---
layout: distill
title: "Quantum networks and the cost of a usable entangled pair"
description: "How repeaters connect distant memories, what experiments have demonstrated, and how we learn which links to use."
date: 2026-03-18
tags: quantum
categories: research
giscus_comments: false
related_posts: true
bibliography: quantum_computing_101.bib
authors:
  - name: Xuchuang Wang
    url: "/"
version: "1.1"
last_updated: 2026-12-13
changelog:
  - version: "1.1"
    date: 2026-12-13
    note: "Added recent remote-entanglement and coexistence results, a worked example of link inference, and primary references."
  - version: "1.0"
    date: 2026-03-18
    note: "Initial publication."
toc:
  - name: "What is a quantum network?"
  - name: "What can two nodes do together?"
  - name: "How a repeater buys time"
  - name: "What can we infer from the endpoints?"
  - name: "Where my research fits"
---

Suppose Alice can request an entangled pair from either of two links. One delivers a pair in nearly every attempt. The other succeeds rarely, but its pairs are closer to the state she needs. Which link should she choose?

Alice needs to specify **how good the pair must be and when she needs it**. That question connects the physics of a quantum link to the algorithms that route traffic and diagnose faults. It also explains why a record transmission distance tells us little about the service a network can provide.

## What is a quantum network?

A quantum network connects devices that can transmit quantum states or share entanglement. I will focus on networks that distribute entangled pairs between memories. A useful target is the following Bell state. <d-cite key="wehner2018internet"></d-cite>

$$
\lvert\Phi^+\rangle =
\frac{\lvert 00\rangle+\lvert 11\rangle}{\sqrt{2}}.
$$

Each endpoint holds one qubit. If Alice and Bob both measure in the computational basis, their results agree, though each result alone is random. Two classical bits can also agree perfectly. To certify entanglement, the endpoints need additional evidence, such as correlations in a complementary measurement basis. For a prepared state $$\rho$$, the fidelity to this target is $$F=\langle\Phi^+\rvert\rho\lvert\Phi^+\rangle$$. Estimating it requires repeated preparations.

A **herald** is a classical signal that tells the endpoints when a preparation attempt has succeeded. Fidelity describes the heralded ensemble. The heralding probability describes how often it is available. If the pair waits in memory, its fidelity at use can be lower than its fidelity at preparation. <d-cite key="azuma2023repeaters"></d-cite>

<figure class="l-body">
  <img src="/assets/img/quantum_network_what.svg" alt="Alice and Bob connect through a repeater. Other links extend to a sensor and a quantum processor." class="img-fluid rounded" />
</figure>

## What can two nodes do together?

**Teleport a state or implement a gate.** In ideal qubit teleportation, Alice measures her input together with her half of a Bell pair. She sends Bob two classical bits identifying the correction to apply. The protocol consumes the pair and the original input. In a related experiment, Main and colleagues used remote entanglement to implement a controlled-Z gate across two trapped-ion modules. They measured an average gate fidelity of about 86% once the resource was available. The wait to prepare the resource is a separate cost. <d-cite key="bennett1993teleport,main2025distributed"></d-cite>

**Compare clocks.** Nichol and colleagues entangled two strontium ions about two meters apart. Under probe-laser dephasing, they measured a frequency shift with half the uncertainty of their conventional correlation-spectroscopy comparison. For a network of clocks, the corresponding question is whether that gain survives the time spent preparing the entangled state. <d-cite key="nichol2022clocks"></d-cite>

**Establish a secret key.** In quantum key distribution (QKD), the parties use observed statistics to bound an adversary’s information under a specified device and protocol model. They authenticate classical messages, reconcile discrepancies, and compress the key to reduce information leakage. If the data do not support a secure key, they abort. Some protocols use entanglement, while others prepare and measure optical signals directly. Ordinary noise and eavesdropping need not be distinguishable. <d-cite key="scarani2009security,tupkary2026qkd"></d-cite>

<figure class="l-body">
  <img src="/assets/img/quantum_network_why.svg" alt="Three uses of quantum links. Distributed gates, comparisons between distant sensors, and key establishment under a security model." class="img-fluid rounded" />
</figure>

## How a repeater buys time

With attenuation $$a$$ in decibels per unit length, a fiber of length $$L$$ transmits a fraction $$10^{-aL/10}$$ of the light. Splitting a span in two and immediately forwarding the same photon gives the same product of transmissions. Copying an arbitrary unknown state to amplify it perfectly would violate the no-cloning theorem. A memory-based repeater changes which attempts must succeed together. <d-cite key="wootters1982cloning,azuma2023repeaters"></d-cite>

1. **Generate and store.** A repeater establishes a heralded pair with each neighbor. When one side succeeds first, the repeater holds that pair while the other side retries.
2. **Swap.** A joint Bell measurement on the repeater’s two qubits can entangle the endpoints. They use its outcome to identify the resulting Bell state and track the required correction.
3. **Manage errors.** If the noise permits, the endpoints can distill several imperfect pairs into fewer pairs of higher fidelity. Other architectures use error-correcting codes. Each choice changes the required memories, operations, and classical messages. <d-cite key="azuma2023repeaters"></d-cite>

<figure class="l-body">
  <img src="/assets/img/quantum_network_how.svg" alt="Three elementary links become one end-to-end pair after two swaps. Distillation is an optional step requiring additional pairs." class="img-fluid rounded" />
</figure>

Here is a simple way to see the benefit of waiting. Suppose both links try once per time slot with independent success probability $$p$$. Without storage, simultaneous success takes $$1/p^2$$ slots on average. With perfect memories, even a **sequential** strategy takes only $$2/p$$ slots on average. For $$p=0.01$$, that is 10,000 slots versus 200. This example assumes instantaneous, deterministic swaps and ignores signaling delays. The first pair must remain usable while the second link retries.

In 2026, Liu and colleagues showed that remote trapped-ion entanglement over **10 km of spooled fiber** survived longer than the mean time needed to establish it. They also demonstrated device-independent QKD with finite-size analysis at 10 km. Their positive key rate at 101 km was an asymptotic result. These are distinct tests of a single link. A chain adds waiting at multiple nodes and errors from each swap. <d-cite key="liu2026remote"></d-cite>

## What can we infer from the endpoints?

Suppose a star network has three outer nodes. For illustration, each arm applies an independent depolarizing channel that shrinks a qubit’s Bloch vector by a factor $$s_i$$ between zero and one. Assume ideal endpoint operations and that each two-arm path composes the two channels. If $$v_{ij}$$ is the measured shrinkage on that path, then

$$
v_{ij}=s_i s_j,\qquad
s_1=\sqrt{\frac{v_{12}v_{13}}{v_{23}}}.
$$

One path alone cannot tell us which of its two arms is noisy. Three positive path measurements let us solve for all three arms. For example, $$v_{12}=0.72$$, $$v_{13}=0.63$$, and $$v_{23}=0.56$$ give $$s_1=0.90$$. If the denominator is close to zero, even small measurement errors can make that estimate unstable. Unknown preparation or readout errors can also change the equations. **Identifiability** asks whether exact observations determine the unknowns. **Estimation** asks how well finite data can recover them.

## Where my research fits

My collaborators and I study three decisions that arise once probes, memories, and successful transmissions all have a cost.

**Which link or path should we use?** In our path-selection work we ask how many quantum resources are needed to identify the best path with high probability. The algorithm depends on whether we can benchmark individual links or only end-to-end paths. In our 2026 link-selection work, we maximize fidelity among links that meet a minimum success rate. Suppose the two links have success probabilities of 0.95 and 0.10, with fidelities of 0.92 and 0.99. A minimum success probability of 0.20 leaves Alice only the first link. Lower the requirement to 0.05 and the second link becomes the better choice. <d-cite key="wang2025paths,liu2026link"></d-cite>

**Which experiment should we run next?** In our Mergecast preprint, we study how to identify internal Pauli channels on general topologies and how to account for state-preparation and measurement errors. Once the model is identifiable, our probe-allocation work uses accumulating estimates to decide which experiments to repeat. We establish guarantees under regularity and concentration conditions and verify them for a quantum bit-flip network. <d-cite key="wang2025mergecast,wang2026probes"></d-cite>

**What changes on a shared fiber?** In our IEEE QCE 2026 study, classical traffic travels alongside the quantum signal or against it. Changing the direction of that traffic gives us extra equations for separating noise contributions. We evaluated the link model on experimental data and the star-network estimators on paths emulated from those measured links. Measuring all arms of a live network would also test how well the model handles simultaneous fluctuations. <d-cite key="wang2026coexistence"></d-cite>

An independent September 2026 preprint by Wu and colleagues reports ion–photon entanglement over a deployed 2.8 km fiber loop carrying Ethernet and 5G traffic. That experiment tests coexistence on a working link. Our tomography question is how to isolate each link’s contribution to noise when only the endpoints are accessible. <d-cite key="wu2026traffic"></d-cite>

For a closer look at the hardware behind the waiting-time calculation, see [trapped-ion memories](/blog/2026/trapped-ion-qubits/) and [photonic links](/blog/2026/photonic-qubits/). You can also find [openings in my group](/openings/).
