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
version: "1.5"
last_updated: 2026-12-19
changelog:
  - version: "1.5"
    date: 2026-12-19
    note: "Added Berkeley lecture notes on quantum algorithms for scientific computation."
  - version: "1.4"
    date: 2026-12-19
    note: "Added seven figures, Ryan O'Donnell's YouTube playlist, and links to the recordings for the CMU notes."
  - version: "1.3"
    date: 2026-12-18
    note: "Expanded the equations and examples to show how each calculation leads to a measurable result."
  - version: "1.2"
    date: 2026-12-18
    note: "Added one equation to each topic and explained how to read it."
  - version: "1.1"
    date: 2026-12-18
    note: "Added a free introductory reading for each topic and clarified how the examples connect."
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

Imagine two ways to prepare a qubit. Both give you 0 half the time and 1 half the time. Now apply the same operation to each before measuring. The first preparation always gives 0. The second always gives 1. What did that operation reveal?

The two states differ in _relative phase_. A gate turns that difference into a change in the probabilities we measure. I'd start here because the same idea helps explain how quantum algorithms extract information and how noise can destroy it.

## Ten topics at a glance

I'd spend one to two hours on each topic. Each topic has two or three equations. **Before moving on, I'd try to explain what each equation predicts and how I'd see it in a measurement.** Each **Start here** link is free to read without an account. The lecture notes and textbook sections go into more detail.

|     | Topic                                                       | Guiding question                                                             |
| --- | ----------------------------------------------------------- | ---------------------------------------------------------------------------- |
| 1   | [Qubits and measurement](#1-qubits-and-measurement)         | What can we learn from one measurement?                                      |
| 2   | [Phase and interference](#2-phase-and-interference)         | How can a minus sign change an outcome?                                      |
| 3   | [Quantum circuits](#3-quantum-circuits)                     | How do gates act on a register of qubits?                                    |
| 4   | [Entanglement](#4-entanglement)                             | How can a pair have a definite state while each part looks random?           |
| 5   | [Quantum teleportation](#5-quantum-teleportation)           | What does it take to transfer an unknown state?                              |
| 6   | [Oracles and phase kickback](#6-oracles-and-phase-kickback) | How can one query reveal a property of a function?                           |
| 7   | [Grover's search algorithm](#7-grovers-search-algorithm)    | How do we amplify the chance of finding a marked item?                       |
| 8   | [Quantum phase estimation](#8-quantum-phase-estimation)     | How does a quantum circuit turn a phase into a number?                       |
| 9   | [Noise and mixed states](#9-noise-and-mixed-states)         | How can a qubit lose information without changing its 0 and 1 probabilities? |
| 10  | [Quantum error correction](#10-quantum-error-correction)    | How do we detect an error without reading the encoded information?           |

**For a quick introduction**, I'd start with Andy Matuschak and Michael Nielsen's [Quantum Country](https://quantum.country/). Read [Quantum computing for the very curious](https://quantum.country/qcvc) alongside topics 1–4, then follow the search example in topic 7. Basic matrix multiplication and complex numbers are enough to get started.

**For the details**, I'd keep Michael A. Nielsen and Isaac L. Chuang's _Quantum Computation and Quantum Information_ nearby. My short route through the book is §§1.2–1.3, selected parts of §2.2, §§4.2–4.4, and §6.1. The references below use the [10th anniversary edition](https://assets.cambridge.org/97811070/02173/toc/9781107002173_toc.pdf). Page numbers indicate where to start. The longer readings are there for a second pass.

Several readings come from [Introduction to Quantum Information Science](https://qubit.guide/), the free online book by Artur Ekert, Timothy Hosgood, Alastair Kay, and Chiara Macchiavello. I've linked directly to the relevant sections.

**For video lectures**, I'd follow Ryan O'Donnell's [Quantum Computation and Information at CMU on YouTube](https://www.youtube.com/playlist?list=PLm3J0oaFux3YL5qLskC6xQ24JpMwOAeJz). The [Fall 2018 course page](https://www.cs.cmu.edu/~odonnell/quantum18/) lists all the lectures in order. I've paired the notes and recordings below using CMU's lecture numbers.

**For scientific computing**, I'd turn to UC Berkeley's [Quantum Algorithms for Scientific Computation](https://math.berkeley.edu/~linlin/qasc/). In the April 2026 notes by Lin Lin and Nathan Wiebe, [§§2.1–2.4](https://math.berkeley.edu/~linlin/qasc/live_notes_0429.pdf#page=25) review the notation, states, and circuits. After topics 7 and 8, I'd read [§§11.1–11.2](https://math.berkeley.edu/~linlin/qasc/live_notes_0429.pdf#page=181) to see how Grover's search generalizes to amplitude amplification, then [§16.3](https://math.berkeley.edu/~linlin/qasc/live_notes_0429.pdf#page=296) for the phase estimation circuit.

## From qubits to circuits

### 1. Qubits and measurement

A **qubit** is the basic unit of quantum information. Measuring it in the **computational basis** gives one of two outcomes, 0 or 1. We write the corresponding states as $$\lvert0\rangle$$ and $$\lvert1\rangle$$, pronounced “ket zero” and “ket one.” A ket is a vector describing a quantum state.

A qubit in a pure state can be written as a **superposition**, a weighted sum of these two basis states.

$$
\lvert\psi\rangle=\alpha\lvert0\rangle+\beta\lvert1\rangle
$$

The weights $$\alpha$$ and $$\beta$$ are complex numbers called **probability amplitudes**. Their magnitudes tell us how large they are, and their phases tell us their angles in the complex plane. The **Born rule** turns them into probabilities by squaring their magnitudes.

$$
\big(P(0),P(1)\big)=\big(\lvert\alpha\rvert^2,\lvert\beta\rvert^2\big)
$$

Since the two outcomes exhaust the possibilities, the state must satisfy the **normalization** condition

$$
\lvert\alpha\rvert^2+\lvert\beta\rvert^2=1.
$$

If both amplitudes are $$1/\sqrt{2}$$, each outcome has probability one half. Changing the sign of the second amplitude leaves both probabilities unchanged. An ideal measurement that returns 0 leaves the qubit in $$\lvert0\rangle$$, so measuring it again immediately gives 0. To estimate the original probabilities, we need to repeat the preparation as well as the measurement.

<figure class="l-body" style="width:100%;max-width:560px;margin:1.5rem auto;">
  <img src="/assets/img/blog/quantum-101/intro/bloch-sphere.svg" alt="The Bloch sphere with zero and one at the poles, plus and minus on the equator, and a state vector above the equator." width="480" height="373" style="width:100%;height:auto;" />
  <figcaption style="margin-top:.6rem;"><b>Figure 1. The Bloch sphere.</b> Each point on the surface represents a pure qubit state. The orange arrow points north of the equator, so 0 is more likely than 1 in the computational basis. Every point on the equator gives equal odds.</figcaption>
</figure>

**Start here.** The Quantum Atlas uses a sphere to picture [a qubit](https://quantumatlas.umd.edu/entry/qubit/) and connects that picture to physical systems such as atoms and photons.

**Further reading.** Nielsen and Chuang §1.2 (p. 13) for the picture of a qubit, then §§2.2.1–2.2.3 (p. 80) for the rules connecting states, evolution, and measurement. [Quantum mechanics distilled](https://quantum.country/qm) gives a complementary account of those rules.

CMU Lecture 3 covers measuring a single qubit. [Notes (PDF)](https://www.cs.cmu.edu/~odonnell/quantum18/lecture03.pdf) · [Watch on YouTube](https://www.youtube.com/watch?v=rAMaRs8zCkI)

### 2. Phase and interference

The two preparations in the opening example are the **plus state** and the **minus state**. Read the top sign for the plus state and the bottom sign for the minus state.

$$
\lvert\pm\rangle=\frac{\lvert0\rangle\pm\lvert1\rangle}{\sqrt{2}}
$$

The minus sign changes the **relative phase** of the two amplitudes by half a turn. A **quantum gate** is a reversible operation on qubits. Writing the amplitudes in a column, we can see how the Hadamard gate (H) makes that phase difference visible.

$$
H\begin{pmatrix}\alpha\\ \beta\end{pmatrix}
=\frac{1}{\sqrt{2}}\begin{pmatrix}\alpha+\beta\\ \alpha-\beta\end{pmatrix}
$$

For the plus state, the bottom entry cancels and we always measure 0. For the minus state, the top entry cancels and we always measure 1. This reinforcement and cancellation of amplitudes is **interference**.

What happens between those extremes? Keep the two magnitudes equal and let the second amplitude have a phase of $$\theta$$ radians relative to the first. Squaring the magnitude of the top entry gives

$$
P(0\text{ after }H)=\frac{1+\cos\theta}{2}.
$$

At a quarter turn, the cosine vanishes and both outcomes are equally likely again. Multiplying _both_ amplitudes by the same phase leaves the odds unchanged for every measurement. That's a **global phase**.

<figure class="l-body" style="width:100%;max-width:560px;margin:1.5rem auto;">
  <img src="/assets/img/blog/quantum-101/intro/interference.svg" alt="Two Hadamards in sequence give 0. Inserting a phase flip Z between them gives 1." width="480" height="230" style="width:100%;height:auto;" />
  <figcaption style="margin-top:.6rem;"><b>Figure 2. Reading a circuit.</b> Follow each wire from left to right. The first H prepares the plus state. In the lower circuit, the Z gate changes it to the minus state. The second H turns the sign difference into opposite outcomes at the meters.</figcaption>
</figure>

**Start here.** [Single qubit interference](https://qubit.guide/2.4-single-qubit-interference.html) puts a phase shift between two Hadamard gates. Follow the circuit diagram to see how changing the phase changes the output probabilities.

**Further reading.** Nielsen and Chuang §1.3.1 (p. 17) on single-qubit gates and §1.3.3 (p. 22) on measurement bases. The short discussion in §2.2.7 (p. 93) explains why multiplying _both_ amplitudes by the same phase leaves every measurement probability unchanged.

CMU Lecture 5.5 covers why global phase has no observable effect. [Notes (PDF)](https://www.cs.cmu.edu/~odonnell/quantum18/lecture05.5.pdf) · [Watch on YouTube](https://www.youtube.com/watch?v=2ntBEd-bxKs)

### 3. Quantum circuits

A **quantum circuit** is a sequence of operations, usually drawn from left to right with one wire per qubit. Two qubits have four possible computational-basis outcomes, 00, 01, 10, and 11. The **tensor product** $$\otimes$$ combines independently prepared states. For example, put the qubit from topic 1 on the first wire and a fresh qubit in state $$\lvert0\rangle$$ on the second.

$$
\lvert\psi\rangle\otimes\lvert0\rangle
=\alpha\lvert00\rangle+\beta\lvert10\rangle
$$

The controlled-NOT (CNOT) gate uses the first bit, $$a$$, as the control and the second, $$b$$, as the target. The comma separates the two labels.

$$
\mathrm{CNOT}\,\lvert a,b\rangle
=\lvert a,a\oplus b\rangle
$$

The symbol $$\oplus$$ means addition modulo two (XOR). A control of 0 leaves the target alone, and a control of 1 flips it. A gate acts **linearly**, so we can apply the rule to each term of a superposition and keep its amplitude.

$$
\begin{aligned}
&\mathrm{CNOT}\big(\lvert\psi\rangle\otimes\lvert0\rangle\big)\\
&\quad=\alpha\lvert00\rangle+\beta\lvert11\rangle
\end{aligned}
$$

The 00 term stays put and the 10 term becomes 11. If we now measure both qubits, they always agree. The circuit created that correlation without first measuring the control.

<figure class="l-body" style="width:100%;max-width:560px;margin:1.5rem auto;">
  <img src="/assets/img/blog/quantum-101/intro/bell-circuit.svg" alt="Two qubits start in zero. H acts on the first, which then controls a NOT gate on the second. Both are measured." width="480" height="202" style="width:100%;height:auto;" />
  <figcaption style="margin-top:.6rem;"><b>Figure 3. Preparing a Bell pair.</b> The first H gives the control equal amplitudes. The filled dot marks the control of the CNOT gate, and the circled plus marks its target. The meters read 00 or 11 with equal probability.</figcaption>
</figure>

**Start here.** IBM's [Circuits](https://quantum.cloud.ibm.com/learning/en/courses/basics-of-quantum-information/quantum-circuits/circuits) begins with familiar classical logic gates. Follow the wires from input to output before moving to the quantum diagrams.

**Further reading.** Nielsen and Chuang §2.1.7 (p. 71) on tensor products and §1.3.4 (p. 22) on circuit diagrams. For a second pass, §§4.2–4.4 cover single-qubit operations, controlled gates, and measurement. [Quirk](https://algassert.com/quirk) is a browser simulator for visualizing small circuits.

CMU Lecture 10 covers the quantum circuit model. [Notes (PDF)](https://www.cs.cmu.edu/~odonnell/quantum18/lecture10.pdf) · [Watch on YouTube](https://www.youtube.com/watch?v=eB0pnPkW8Ks)

## What entanglement makes possible

### 4. Entanglement

Two qubits are **entangled** when their joint state cannot be prepared by choosing their individual states separately, even with shared randomness. Figure 3 shows how to prepare an entangled pair. Just before the meters, the two qubits form a **Bell pair**.

$$
\lvert\Phi^+\rangle
=\frac{\lvert00\rangle+\lvert11\rangle}{\sqrt{2}}
$$

Only 00 and 11 occur, each half the time. Either qubit looks random on its own. Two independent fair bits would also produce 01 and 10, so the state cannot be a product of two individual qubit states. But two people who receive copies of the same fair coin toss would still see perfect agreement.

Now express the same state in the **plus/minus basis** from topic 2. The label $$\lvert++\rangle$$ means that both qubits are in the plus state within that term.

$$
\lvert\Phi^+\rangle
=\frac{\lvert++\rangle+\lvert--\rangle}{\sqrt{2}}
$$

Expanding the two terms makes the 01 and 10 amplitudes cancel. To measure in this basis, each observer applies H before the usual measurement. The Bell pair still gives matching results every time. For the classical mixture of 00 and 11, the results now agree only half the time. This second measurement setting reveals the difference.

**Start here.** [Bell states](https://qubit.guide/5.7-bell-states.html) follows the amplitudes through the two gates above. The first circuit is enough for a first pass.

**Further reading.** Nielsen and Chuang §1.3.6 (p. 25) for Bell states and §2.2.8 (p. 93) for composite systems. Return to §2.4.3 (p. 105) after topic 9 for the mathematical description of one half of the pair.

CMU Lecture 6 covers partial measurement and entanglement. [Notes (PDF)](https://www.cs.cmu.edu/~odonnell/quantum18/lecture06.pdf) · [Watch on YouTube](https://www.youtube.com/watch?v=rlqXZy0Uonw)

### 5. Quantum teleportation

**Quantum teleportation** transfers an unknown state $$\lvert\psi\rangle$$ from Alice's input qubit Q to Bob's qubit B. Alice and Bob first share a Bell pair. Alice keeps qubit A and Bob keeps B. Their three qubits start in the state

$$
\lvert\Psi_{\mathrm{in}}\rangle
=\lvert\psi\rangle_Q\otimes\lvert\Phi^+\rangle_{AB}.
$$

Alice makes a **Bell measurement** by reversing the preparation in topic 4. She applies CNOT from Q to A, applies H to Q, then measures Q and A in that order. Call her results $$a$$ and $$b$$. Each two-bit message occurs with probability one quarter, whatever the input state.

Conditioned on Alice's result, Bob's qubit is in the state

$$
\lvert\psi_B\rangle=X^b Z^a\lvert\psi\rangle.
$$

The **bit flip** $$X$$ swaps the amplitudes. The **phase flip** $$Z$$ changes the sign of the second amplitude. An exponent of 0 skips a gate. Both gates undo themselves, so Bob can recover the state by reversing the order.

$$
Z^a X^b\lvert\psi_B\rangle=\lvert\psi\rangle
$$

Read the gates from right to left. If Alice sends 10, only the sign of the second amplitude has changed, so Bob applies Z alone. If she sends 11, Bob applies X first and Z second. He needs the message to choose the correction, even though the message alone tells him nothing about the amplitudes. The protocol consumes the Bell pair and leaves Alice without a copy, consistent with the **no-cloning theorem**.

<figure class="l-body" style="width:100%;max-width:560px;margin:1.5rem auto;">
  <img src="/assets/img/blog/quantum-101/intro/teleportation.svg" alt="A and B share a Bell pair. Alice measures Q and A after CNOT and H. Her bit b controls Bob’s X and bit a controls Z." width="520" height="294" style="width:100%;height:auto;" />
  <figcaption style="margin-top:.6rem;"><b>Figure 4. Teleportation.</b> The dashed line separates Alice’s two qubits from Bob’s. The double lines carry classical bits. The lower measurement controls X, and the upper one controls Z.</figcaption>
</figure>

**Start here.** The illustrated [Quantum Atlas guide to teleportation](https://quantumatlas.umd.edu/entry/teleportation/) tracks what travels between the two locations and what Alice and Bob must share in advance.

**Further reading.** [How quantum teleportation works](https://quantum.country/teleportation), then Nielsen and Chuang §§1.3.5–1.3.7 (p. 24) for the connection between copying, Bell states, and teleportation. My post on [quantum networks](/blog/2026/quantum-networking/) looks at the cost of distributing that shared pair.

CMU Lecture 8 covers the no-cloning theorem and teleportation. [Notes (PDF)](https://www.cs.cmu.edu/~odonnell/quantum18/lecture08.pdf) · [Watch on YouTube](https://www.youtube.com/watch?v=YM0-pgqxG6o)

## How quantum algorithms work

### 6. Oracles and phase kickback

An **oracle** is a circuit that lets an algorithm evaluate a function. One use of the oracle counts as one **query**. For a function $$f$$ that returns a single bit, the usual oracle keeps the input $$x$$ and adds the answer to the target bit $$y$$ using XOR.

$$
U_f\lvert x,y\rangle=\lvert x,y\oplus f(x)\rangle
$$

If the function returns 1, the target flips. Now prepare the target in the minus state from topic 2. Swapping its two amplitudes reverses both signs, so the oracle acts as follows.

$$
U_f\lvert x\rangle\lvert-\rangle
=(-1)^{f(x)}\lvert x\rangle\lvert-\rangle
$$

For a single input the sign is a global phase. For a superposition of inputs it can become a relative phase, because the function can return different answers on different inputs. This is **phase kickback**.

**Deutsch's algorithm** starts the input in the plus state and the target in the minus state. After one query, equal answers leave the input in the plus state up to a global phase. Different answers produce the minus state up to a global phase. Applying H and measuring the input gives the bit

$$
b=f(0)\oplus f(1).
$$

A result of 0 means the answers agree, and 1 means they differ. A classical algorithm needs both function values to decide this with certainty.

**Start here.** [Phase kick-back](https://qubit.guide/5.12-phase-kick-back.html) compares two circuit diagrams. Look for the phase gate from topic 2 and see how a controlled operation takes its place.

**Further reading.** Nielsen and Chuang §§1.4.1–1.4.3 (p. 29), especially the circuit on p. 32 and the calculation that follows. For a broader account of what counts as a query, see IBM's [Fundamentals of quantum algorithms](https://quantum.cloud.ibm.com/learning/en/courses/fundamentals-of-quantum-algorithms).

CMU Lecture 11 continues with a discussion of finding XOR patterns with quantum queries. [Notes (PDF)](https://www.cs.cmu.edu/~odonnell/quantum18/lecture11.pdf) · [Watch on YouTube](https://www.youtube.com/watch?v=6TslH7ToFb8)

### 7. Grover's search algorithm

Suppose one of $$N$$ items is marked. We start with equal positive amplitudes for all items. A **phase oracle** changes the sign of the marked amplitude. Call the amplitudes immediately after the oracle $$a_1,\ldots,a_N$$. Their mean is

$$
\bar a=\frac{1}{N}\sum_{i=1}^{N}a_i.
$$

The **diffusion operator** reflects each amplitude about that mean. The prime denotes the new amplitude.

$$
a_i'=2\bar a-a_i
$$

With four items, the oracle leaves three amplitudes at ½ and changes the marked one to −½. Their mean is ¼. The reflection sends the marked amplitude to 1 and the others to 0. One query suffices here.

<figure class="l-body" style="width:100%;max-width:560px;margin:1.5rem auto;">
  <img src="/assets/img/blog/quantum-101/intro/grover.svg" alt="The amplitude of 10 goes from one half to negative one half and then to one. All three other amplitudes end at zero." width="494" height="271" style="width:100%;height:auto;" />
  <figcaption style="margin-top:.6rem;"><b>Figure 5. One round of Grover’s search.</b> The bars show signed amplitudes. The oracle flips the sign for 10. Reflecting all four amplitudes about the dashed mean concentrates the entire probability on 10.</figcaption>
</figure>

For larger searches, the number of repetitions matters. Each oracle call followed by diffusion rotates the state toward the marked item and can eventually carry it past the target. Picture the marked amplitude as the vertical component of a unit vector. Its starting height is $$1/\sqrt{N}$$, so its starting angle above the horizontal is $$\theta$$, the inverse sine of that height. Each round adds twice the starting angle. After $$k$$ rounds the success probability is

$$
P_k=\sin^2\!\big((2k+1)\theta\big).
$$

With four items, the starting angle is 30 degrees and one round brings it to 90 degrees. A second round takes it to 150 degrees, dropping success back to ¼. With one marked item among many, the first peak comes after roughly $$\pi\sqrt{N}/4$$ queries. This is **amplitude amplification**. The cost of implementing each query still matters for the running time.

**Start here.** The SciBits post [Grover’s Algorithm](https://www.scibits.blog/posts/grover/) explains why two reflections produce a rotation. I'd read through “Number of Iterations” and save the code for later.

**Further reading.** [How the quantum search algorithm works](https://quantum.country/search), then Nielsen and Chuang §§6.1.1–6.1.2 (p. 248) for the oracle and procedure. The geometric picture in §6.1.3 (p. 252) explains why too many repetitions can reduce the chance of success.

CMU Lecture 18 covers Grover's algorithm. [Notes (PDF)](https://www.cs.cmu.edu/~odonnell/quantum18/lecture18.pdf) · [Watch on YouTube](https://www.youtube.com/watch?v=F1p-_Y0xA5I)

### 8. Quantum phase estimation

An **eigenstate** $$\lvert u\rangle$$ of a gate $$U$$ is a state that the gate leaves unchanged apart from a phase. **Quantum phase estimation** aims to find that phase as a fraction $$\phi$$ of a full turn, from zero up to but excluding one.

$$
U\lvert u\rangle=e^{2\pi i\phi}\lvert u\rangle
$$

The exponential is a complex number of magnitude one, with $$i$$ the imaginary unit. Applied to the whole state, this phase is invisible. Instead, prepare a control in the plus state and apply $$U$$ to the eigenstate only when the control is 1. Phase kickback leaves the control in the state

$$
\lvert c\rangle
=\frac{\lvert0\rangle+e^{2\pi i\phi}\lvert1\rangle}{\sqrt{2}}.
$$

For half a turn the exponential is −1, so the control becomes the minus state. One Hadamard gate distinguishes this from zero turns.

For finer resolution, use $$m$$ controls. Each controls a different power of the gate, starting with $$U$$, then $$U^2$$, then $$U^4$$, and so on. Each successive control picks up twice the phase of the previous one, wrapping around after each full turn. The **inverse quantum Fourier transform** uses interference to turn that pattern into high probabilities for the closest binary fractions of a turn. We measure the controls and read the resulting bit string as an integer $$y$$. The estimate in turns is

$$
\widehat{\phi}=\frac{y}{2^m}.
$$

For three controls, the bit string 010 represents the integer 2. Dividing by eight gives a quarter turn. In an ideal circuit, a phase exactly on this grid gives the corresponding integer with certainty. Other phases give a spread of outcomes concentrated near the true phase.

<figure class="l-body" style="width:100%;max-width:560px;margin:1.5rem auto;">
  <img src="/assets/img/blog/quantum-101/intro/phase-estimation.svg" alt="Three control qubits apply the fourth, second and first powers of U to an eigenstate. The inverse Fourier transform yields bits 010." width="520" height="329" style="width:100%;height:auto;" />
  <figcaption style="margin-top:.6rem;"><b>Figure 6. Estimating a quarter turn.</b> The bottom qubit stays in its eigenstate. The inverse quantum Fourier transform (QFT) converts the phases on the upper three qubits into the bits 010, read from top to bottom.</figcaption>
</figure>

**Start here.** [Phase estimation](https://qubit.guide/10.8-phase-estimation.html) starts with just two possible phases, zero and half a turn. That first example connects the longer algorithm to the plus and minus states in topic 2.

**Further reading.** Nielsen and Chuang §5.2 (p. 221) for the circuit, focusing first on phases with an exact, short binary expansion. Return to §5.1 (p. 217) for the Fourier transform. I'd leave the application to order-finding in §5.3.1 (p. 226) for a second pass.

CMU Lecture 14 covers background on the Fourier transform used in phase estimation. [Notes (PDF)](https://www.cs.cmu.edu/~odonnell/quantum18/lecture14.pdf) · [Watch on YouTube](https://www.youtube.com/watch?v=iXs6LNdQRjg)

## When the hardware is imperfect

### 9. Noise and mixed states

Compare the plus state with a qubit prepared by tossing a fair coin and choosing 0 or 1. Both give equally likely outcomes in the computational basis. A **density matrix** describes both a pure state and a statistical mixture. For this example, one real number $$c$$ tracks the difference.

$$
\rho(c)=\frac{1}{2}\begin{pmatrix}1&c\\ c&1\end{pmatrix}
$$

The diagonal entries give the probabilities of 0 and 1. The off-diagonal entries track **coherence**, the ability of the two terms to interfere. The plus state has full coherence here, with $$c$$ equal to 1. **Dephasing** can gradually reduce $$c$$ to zero, giving the same mixed state as the coin toss.

To see this change, apply H before measuring. For a density matrix, a gate acts on the left and its conjugate transpose acts on the right. H is real and symmetric, so we use H on both sides.

$$
H\rho(c)H=\frac{1}{2}
\begin{pmatrix}1+c&0\\ 0&1-c\end{pmatrix}
$$

The top-left entry now gives a direct way to measure the remaining coherence.

$$
P(0\text{ after }H)=\frac{1+c}{2}
$$

With full coherence, we always get 0. When $$c$$ falls to one half, the probability drops to 75%. With complete dephasing, we're back to a fair coin toss. The original measurement would have missed the change entirely.

**Start here.** [Instructive examples](https://qubit.guide/8.3-instructive-examples.html) puts the density matrices for a superposition and a statistical mixture side by side. Look at the entries off the main diagonal to see where the two cases differ.

**Further reading.** Nielsen and Chuang §2.4.1 (p. 99) for mixtures and §8.3.3 (p. 376) for random bit and phase flips. Compare §8.3.5 (p. 380) on amplitude damping, which can change the computational-basis probabilities as well.

CMU Lecture 21 covers mixed states and density matrices. [Notes (PDF)](https://www.cs.cmu.edu/~odonnell/quantum18/lecture21.pdf) · [Watch on YouTube](https://www.youtube.com/watch?v=JQOE4ZPZdRY)

### 10. Quantum error correction

The **three-qubit bit-flip code** stores one logical qubit in three physical qubits. The subscript L labels the encoded state. The amplitudes from topic 1 now belong to two three-bit strings.

$$
\lvert\psi_L\rangle=\alpha\lvert000\rangle+\beta\lvert111\rangle
$$

Suppose a bit flip $$X_2$$ hits the middle qubit. It changes the middle bit in both terms and leaves their amplitudes intact.

$$
X_2\lvert\psi_L\rangle=\alpha\lvert010\rangle+\beta\lvert101\rangle
$$

Measuring all three qubits would destroy the superposition. Instead, two **parity checks** compare adjacent bits. For a basis string $$b_1b_2b_3$$, the pair of results is the **error syndrome**

$$
s=(b_1\oplus b_2,\;b_2\oplus b_3).
$$

<figure class="l-body" style="width:100%;max-width:560px;margin:1.5rem auto;">
  <img src="/assets/img/blog/quantum-101/intro/parity-checks.svg" alt="Two auxiliary qubits start at zero. The first records the parity of data qubits one and two, the second of two and three. Only the auxiliaries are measured." width="480" height="358" style="width:100%;height:auto;" />
  <figcaption style="margin-top:.6rem;"><b>Figure 7. Extracting the error syndrome.</b> Each auxiliary qubit flips once for each 1 in its pair. Two flips cancel, so each meter reports whether the neighbors disagree. The three data qubits remain unmeasured.</figcaption>
</figure>

A 1 means the neighbors disagree. Both 010 and 101 give the same syndrome, 11. Measuring only the parities preserves the superposition because the checks cannot distinguish those two strings. Assuming at most one bit flipped, we can read all four syndromes directly.

| Syndrome | Which neighbors disagree? | Correction            |
| -------- | ------------------------- | --------------------- |
| 00       | Neither pair              | Do nothing            |
| 10       | First and second          | Flip the first qubit  |
| 11       | Both pairs                | Flip the middle qubit |
| 01       | Second and third          | Flip the third qubit  |

In our example, applying $$X_2$$ again restores the encoded state, including the relative phase.

A phase flip changes a sign while leaving both parities unchanged. That's why protecting an arbitrary qubit also requires checks sensitive to phase errors.

**Start here.** Microsoft's [three-qubit code example](https://learn.microsoft.com/en-us/azure/quantum/concepts-error-correction) follows a qubit from encoding through error detection. The diagrams show how extra qubits record the parity checks.

**Further reading.** Nielsen and Chuang §§10.1.1–10.1.2 (p. 427) for the two three-qubit codes. Section 10.2 (p. 432) shows how the Shor code combines their ideas. IBM's [Foundations of quantum error correction](https://quantum.cloud.ibm.com/learning/en/courses/foundations-of-quantum-error-correction) is a longer follow-up.

For lecture notes, I'd read [A. C. Quillen's introduction to quantum error correction](https://astro.pas.rochester.edu/~aquillen/phy265/lectures/QI_E.pdf#page=3), §2.1 (pp. 3–6). The example on p. 6 shows how the code preserves a superposition during correction.

The first question in this guide was how to make a relative phase visible. The last is how to keep that phase intact while a machine computes. For a look at what that requires in the lab, I've compared five hardware platforms in [How to build a quantum computer](/blog/2026/how-to-build-a-quantum-computer/).
