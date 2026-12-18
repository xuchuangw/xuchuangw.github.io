---
layout: distill
title: "Getting started with quantum computing"
description: "Ten ideas to study in order, from qubits to error correction, with selected readings from Quantum Country and Nielsen and Chuang."
date: 2026-12-18
tags: quantum overview
categories: research
giscus_comments: false
related_posts: true
bibliography: quantum_computing_101.bib
authors:
  - name: Xuchuang Wang
    url: "/"
version: "1.0"
last_updated: 2026-12-18
changelog:
  - version: "1.0"
    date: 2026-12-18
    note: "Initial publication."
toc:
  - name: "Ten topics at a glance"
  - name: "From qubits to circuits"
  - name: "What entanglement makes possible"
  - name: "How quantum algorithms work"
  - name: "When the hardware is imperfect"
---

How can a quantum computer tell two states apart if both give a fair coin toss when measured? The key is what happens _before_ measurement. A quantum gate can make amplitudes reinforce or cancel one another. Two states that looked identical in one measurement can then give opposite answers.

I'd follow that idea through a first introduction to quantum computing. It explains how a single gate works, why some search problems need fewer queries on a quantum computer, and why a small disturbance can spoil a calculation.

## Ten topics at a glance

Each topic is small enough for a one- to two-hour session. The last column gives the question I'd want to understand by the end.

|     | Topic                      | Guiding question                                                             |
| --- | -------------------------- | ---------------------------------------------------------------------------- |
| 1   | Qubits and measurement     | What can we learn from one measurement?                                      |
| 2   | Phase and interference     | How can a minus sign change an outcome?                                      |
| 3   | Quantum circuits           | How do gates act on a register of qubits?                                    |
| 4   | Entanglement               | How can a pair have a definite state while each part looks random?           |
| 5   | Teleportation              | What does it take to transfer an unknown state?                              |
| 6   | Oracles and phase kickback | How can one query reveal a property of a function?                           |
| 7   | Grover's search            | How do we amplify the chance of finding a marked item?                       |
| 8   | Phase estimation           | How does a quantum circuit turn a phase into a number?                       |
| 9   | Noise and mixed states     | How can a qubit lose information without changing its 0 and 1 probabilities? |
| 10  | Quantum error correction   | How do we detect an error without reading the encoded information?           |

**For a quick introduction**, I'd start with Andy Matuschak and Michael Nielsen's [Quantum Country](https://quantum.country/). Read [Quantum computing for the very curious](https://quantum.country/qcvc) alongside topics 1–4, then follow the search example in topic 7. Basic matrix multiplication and complex numbers are enough to get started.

**For the details**, I'd keep Michael A. Nielsen and Isaac L. Chuang's _Quantum Computation and Quantum Information_ nearby. My short route through the book is §§1.2–1.3, selected parts of §2.2, §§4.2–4.4, and §6.1. The references below use the [10th anniversary edition](https://assets.cambridge.org/97811070/02173/toc/9781107002173_toc.pdf). Page numbers indicate where to start. The longer readings are there for a second pass.

For a computer science perspective, I'd pair the book with [Ryan O'Donnell's 2018 quantum computing course at Carnegie Mellon](https://www.cs.cmu.edu/~odonnell/quantum18/). The course page includes videos. The CMU links below go straight to the PDF notes, with lecture numbers from the original course.

## From qubits to circuits

### 1. Qubits and measurement

A qubit in a pure state has two complex amplitudes, one for 0 and one for 1. Measuring in the computational basis gives a single bit. The squared magnitudes of the amplitudes give the probabilities of its two possible values. Repeating the measurement on freshly prepared copies lets us estimate those probabilities, but still leaves part of the state hidden.

**Read** Nielsen and Chuang §1.2 (p. 13) for the picture of a qubit, then §§2.2.1–2.2.3 (p. 80) for the rules connecting states, evolution, and measurement. [Quantum mechanics distilled](https://quantum.country/qm) gives a complementary account of those rules.

[CMU Lecture 3](https://www.cs.cmu.edu/~odonnell/quantum18/lecture03.pdf) covers measuring a single qubit.

### 2. Phase and interference

Consider two states with equal amplitudes except for a minus sign on the second amplitude of one state. Both give a fair coin toss in the computational basis. A Hadamard gate adds the two amplitudes for one output and subtracts them for the other, with a common normalization factor. The sign determines which output cancels. This is how a relative phase becomes visible in a measurement.

**Read** Nielsen and Chuang §1.3.1 (p. 17) on single-qubit gates and §1.3.3 (p. 22) on measurement bases. The short discussion in §2.2.7 (p. 93) explains why multiplying _both_ amplitudes by the same phase leaves every measurement probability unchanged.

[CMU Lecture 5.5](https://www.cs.cmu.edu/~odonnell/quantum18/lecture05.5.pdf) covers why global phase has no observable effect.

### 3. Quantum circuits

Two qubits have four joint outcomes, so their state needs amplitudes for 00, 01, 10, and 11. The tensor product tells us how to combine independently prepared states. A circuit then describes how gates transform those amplitudes. The controlled-NOT gate is a useful first example because what happens to its target depends on the value of another qubit, even when the control is in superposition.

**Read** Nielsen and Chuang §2.1.7 (p. 71) on tensor products and §1.3.4 (p. 22) on circuit diagrams. For a second pass, §§4.2–4.4 cover single-qubit operations, controlled gates, and measurement. [Quirk](https://algassert.com/quirk) is a browser simulator for visualizing small circuits.

[CMU Lecture 10](https://www.cs.cmu.edu/~odonnell/quantum18/lecture10.pdf) covers the quantum circuit model.

## What entanglement makes possible

### 4. Entanglement

A Hadamard followed by a controlled-NOT can prepare a Bell pair from two qubits initially in 00. Each qubit looks random on its own, yet the two measurements always agree in the computational basis. Two copies of a random classical bit would also agree. The distinction appears when both observers switch to the plus/minus basis. This Bell pair still gives matching results, while the classical mixture of 00 and 11 loses the correlation.

**Read** Nielsen and Chuang §1.3.6 (p. 25) for Bell states and §2.2.8 (p. 93) for composite systems. Return to §2.4.3 (p. 105) after topic 9 for the mathematical description of one half of the pair.

[CMU Lecture 6](https://www.cs.cmu.edu/~odonnell/quantum18/lecture06.pdf) covers partial measurement and entanglement.

### 5. Teleportation

Alice and Bob share a Bell pair. Alice jointly measures her half and a qubit whose state she wants to transfer. Her two classical bits tell Bob which correction to apply to his half. The protocol consumes the shared pair and leaves Alice without the original state. Bob needs Alice's message to recover the state, so the speed of classical communication still matters.

**Read** [How quantum teleportation works](https://quantum.country/teleportation), then Nielsen and Chuang §§1.3.5–1.3.7 (p. 24) for the connection between copying, Bell states, and teleportation. My post on [quantum networks](/blog/2026/quantum-networking/) looks at the cost of distributing that shared pair.

[CMU Lecture 8](https://www.cs.cmu.edu/~odonnell/quantum18/lecture08.pdf) covers the no-cloning theorem and teleportation.

## How quantum algorithms work

### 6. Oracles and phase kickback

An oracle is a circuit that gives an algorithm access to a function. With the output qubit prepared in the minus state, a conditional bit flip on that qubit changes the sign of the corresponding input amplitude. This effect is called _phase kickback_. Deutsch's algorithm uses it to tell whether a function on one bit gives the same answer on both inputs. One quantum query suffices, while a classical algorithm needs two to be certain.

**Read** Nielsen and Chuang §§1.4.1–1.4.3 (p. 29), especially the circuit on p. 32 and the calculation that follows. For a broader account of what counts as a query, see IBM's [Fundamentals of quantum algorithms](https://quantum.cloud.ibm.com/learning/en/courses/fundamentals-of-quantum-algorithms).

[CMU Lecture 11](https://www.cs.cmu.edu/~odonnell/quantum18/lecture11.pdf) continues with a discussion of finding XOR patterns with quantum queries.

### 7. Grover's search

Suppose one of N items is marked. An oracle flips the sign of its amplitude, which by itself leaves every measurement probability unchanged. Grover's algorithm then reflects the amplitudes about their mean. Repeating these two operations moves probability toward the marked item. The number of oracle calls grows roughly as the square root of N. The cost of implementing each call matters when translating that saving into running time.

**Read** [How the quantum search algorithm works](https://quantum.country/search), then Nielsen and Chuang §§6.1.1–6.1.2 (p. 248) for the oracle and procedure. The geometric picture in §6.1.3 (p. 252) explains why too many repetitions can reduce the chance of success.

[CMU Lecture 18](https://www.cs.cmu.edu/~odonnell/quantum18/lecture18.pdf) covers Grover's algorithm.

### 8. Phase estimation

Some states come back from a gate unchanged except for a phase. Applied to the state alone, that phase is invisible. A controlled version of the gate lets us compare the branch where the gate ran with the branch where it didn't. Phase estimation uses different powers of the gate to collect that information, then an inverse quantum Fourier transform converts it into a binary estimate.

**Read** Nielsen and Chuang §5.2 (p. 221) for the circuit, focusing first on phases with an exact, short binary expansion. Return to §5.1 (p. 217) for the Fourier transform. I'd leave the application to order-finding in §5.3.1 (p. 226) for a second pass.

[CMU Lecture 14](https://www.cs.cmu.edu/~odonnell/quantum18/lecture14.pdf) covers background on the Fourier transform used in phase estimation.

## When the hardware is imperfect

### 9. Noise and mixed states

A qubit in the plus state and a qubit prepared randomly as 0 or 1 give the same computational-basis statistics. A Hadamard makes the difference clear. The plus state gives 0 with certainty afterward, while the random mixture still gives a fair coin toss. Interaction with the environment can gradually erase that distinction. A density matrix describes both cases and tracks how much interference survives.

**Read** Nielsen and Chuang §2.4.1 (p. 99) for mixtures and §8.3.3 (p. 376) for random bit and phase flips. Compare §8.3.5 (p. 380) on amplitude damping, which can change the computational-basis probabilities as well.

[CMU Lecture 21](https://www.cs.cmu.edu/~odonnell/quantum18/lecture21.pdf) covers mixed states and density matrices.

### 10. Quantum error correction

The simplest bit-flip code encodes a qubit in a superposition of 000 and 111. Comparing neighboring bits tells us where a single flip occurred without telling us which of the two strings we would see on measurement. These comparisons produce an error _syndrome_. A phase flip can slip through the same checks undetected, which explains why protecting a general quantum state takes more work.

**Read** Nielsen and Chuang §§10.1.1–10.1.2 (p. 427) for the two three-qubit codes. Section 10.2 (p. 432) shows how the Shor code combines their ideas. IBM's [Foundations of quantum error correction](https://quantum.cloud.ibm.com/learning/en/courses/foundations-of-quantum-error-correction) is a longer follow-up.

The first question in this guide was how to make a relative phase visible. The last is how to keep that phase intact while a machine computes. For a look at what that requires in the lab, I've compared five hardware platforms in [How to build a quantum computer](/blog/2026/how-to-build-a-quantum-computer/).
