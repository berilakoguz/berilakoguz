![Beril Akoğuz · Computer Engineering and Industrial Engineering](images/engineering.png)

<p align="center">
  <a href="#selected-projects"><strong>Selected projects</strong></a> &nbsp; · &nbsp;
  <a href="#technical-skills"><strong>Technical skills</strong></a> &nbsp; · &nbsp;
  <a href="#project-index"><strong>All 21 projects</strong></a>
</p>

I write software to explore how systems behave, from a processor executing a branch to a bus network handling rush hour. [Emre Yel](https://github.com/EmreYel141202) and I built these projects together.

<p align="center">
  <code>Python</code> <code>Java</code> <code>C++</code> <code>TypeScript</code> <code>SQL</code> <code>Arena</code> <code>NumPy</code> <code>React</code>
</p>

## Selected projects

### [AB07 · Bus scheduling and passenger queues][ab07-transit]

**How much time could one extra bus save?** We compared five service scenarios in Arena, with 30 replications each. Adding a departure at 17:05 cut the simulated mean wait at OSB from **20.16 to 13.89 minutes**.

[![Change in simulated waiting time from the base schedule. The extra bus reduced the OSB wait by 6.27 minutes. Shared routes reduced the ABÜ wait by 3.37 minutes. The horizontal lines show paired 95% confidence intervals.](projects/ab07-transit/waits.svg)][ab07-transit]

At ABÜ, sharing routes cut the mean wait by **3.37 minutes**, but eligible riders took **5.60 minutes longer** on average to reach the centre.

[Arena models][models] · [150 simulation runs][runs] · [Paired analysis in Python][compare]

### [MIPS · Instruction simulator and debugger][mips-simulator]

Our Java debugger lets you step through assembly and inspect what changed in registers and memory. A test loop sums **3 + 2 + 1** in 11 steps, takes two branches, then undoes and replays the final write to `$s0`.

[Debugger preview][preview] · [Execution core][core] · [Replay test][replay]

### [Hanımeli · Offline invoice and inventory system][hanimeli-invoices]

A receipt says **3 × SÜT 1L**. The parser has to distinguish the number of cartons from the volume printed on each one. We built a React app with an Android companion that reads Turkish receipts, matches QR codes to PDFs and records stock after review.

[Document matching][matching] · [Stock calculations][ledger] · [15 automated tests][invoice-tests]

### [Predictive maintenance · Heat dissipation failures][fuzzy-maintenance]

We assigned a missed failure ten times the cost of a false alarm. On **2,000 validation records**, both methods caught all 30 failures. The deterministic rule raised 10 false alarms and the Mamdani fuzzy model raised 11. We left the test set untouched.

[Threshold selection and validation][validation] · [Experiment design][fuzzy-maintenance]

## Technical skills

| Area | Tools and methods | Example |
| :--- | :--- | :--- |
| **Operations research** | Arena, discrete-event simulation, queue analysis, capacity planning | [Bus schedules][models] |
| **Data analysis** | Python, NumPy, paired confidence intervals, cost-sensitive threshold selection, fuzzy logic | [Failure alerts][validation] |
| **Computer architecture** | MIPS assembly, instruction encoding, control flow, register and memory snapshots | [Binary encoder][encoder] |
| **Algorithms** | Dynamic programming, matrix-chain optimization, heap operations, runtime analysis | [17 matrix chains][matrix] |
| **Web development** | TypeScript, JavaScript, React, Next.js, Node.js, Express, HTTP APIs | [Turkish product search][search] |
| **Databases** | SQL Server, T-SQL, relational design, stored procedures, views, indexes, Drizzle ORM, Cloudflare D1 | [16-table inventory schema][schema] |
| **Document processing** | Tesseract.js OCR, PDF.js, QR decoding, IndexedDB, Android integration | [Receipt parser][parser] |
| **Application design** | Java, Swing, object-oriented design, service and repository layers, strategy pattern | [Enrollment rules][rules] |
| **Testing** | JUnit, Node.js test runner, regression tests, boundary cases, synthetic fixtures | [17 assessment checks][assessment] |

## Project index

**Operations and analytics**<br>
[AB07 transit simulation][ab07-transit] · [Maintenance alerts][fuzzy-maintenance] · [Algorithm experiments][algorithm-experiments] · [PulsePlan task scheduling][pulseplan]

**Systems and databases**<br>
[MIPS simulator][mips-simulator] · [Smart Fridge SQL][smart-fridge-sql] · [Weather Station Network][weather-stations-sql] · [Campus Registration][campus-registration]

**Web, mobile and education**<br>
[Hanımeli Invoices][hanimeli-invoices] · [Ders Atölyesi][ders-atolyesi] · [Alanya Petshop][alanya-petshop] · [Okuma Macerası][okuma-macerasi] · [Hanımeli Express][hanimeli-express] · [Hanımeli Careers][hanimeli-careers] · [Hanımeli Pizza][hanimeli-pizza]

**Desktop, games and prototypes**<br>
[Swing Paint][swing-paint] · [Blackjack][blackjack-swing] · [Analog Clock][analog-clock] · [Python mini apps][python-mini-apps] · [Godot prototypes][godot-prototypes] · [Elmalı Drive][elmali-drive]

[ab07-transit]: https://github.com/berilakoguz/berilakoguz/tree/main/projects/ab07-transit
[alanya-petshop]: https://github.com/berilakoguz/berilakoguz/tree/main/projects/alanya-petshop
[algorithm-experiments]: https://github.com/berilakoguz/berilakoguz/tree/main/projects/algorithm-experiments
[analog-clock]: https://github.com/berilakoguz/berilakoguz/tree/main/projects/analog-clock
[blackjack-swing]: https://github.com/berilakoguz/berilakoguz/tree/main/projects/blackjack-swing
[campus-registration]: https://github.com/berilakoguz/berilakoguz/tree/main/projects/campus-registration
[ders-atolyesi]: https://github.com/berilakoguz/berilakoguz/tree/main/projects/ders-atolyesi
[elmali-drive]: https://github.com/berilakoguz/berilakoguz/tree/main/projects/elmali-drive
[fuzzy-maintenance]: https://github.com/berilakoguz/berilakoguz/tree/main/projects/fuzzy-maintenance
[godot-prototypes]: https://github.com/berilakoguz/berilakoguz/tree/main/projects/godot-prototypes
[hanimeli-careers]: https://github.com/berilakoguz/berilakoguz/tree/main/projects/hanimeli-careers
[hanimeli-express]: https://github.com/berilakoguz/berilakoguz/tree/main/projects/hanimeli-express
[hanimeli-invoices]: https://github.com/berilakoguz/berilakoguz/tree/main/projects/hanimeli-invoices
[hanimeli-pizza]: https://github.com/berilakoguz/berilakoguz/tree/main/projects/hanimeli-pizza
[mips-simulator]: https://github.com/berilakoguz/berilakoguz/tree/main/projects/mips-simulator
[okuma-macerasi]: https://github.com/berilakoguz/berilakoguz/tree/main/projects/okuma-macerasi
[pulseplan]: https://github.com/berilakoguz/berilakoguz/tree/main/projects/pulseplan
[python-mini-apps]: https://github.com/berilakoguz/berilakoguz/tree/main/projects/python-mini-apps
[smart-fridge-sql]: https://github.com/berilakoguz/berilakoguz/tree/main/projects/smart-fridge-sql
[swing-paint]: https://github.com/berilakoguz/berilakoguz/tree/main/projects/swing-paint
[weather-stations-sql]: https://github.com/berilakoguz/berilakoguz/tree/main/projects/weather-stations-sql
[models]: https://github.com/berilakoguz/berilakoguz/tree/main/projects/ab07-transit/models
[runs]: https://github.com/berilakoguz/berilakoguz/blob/main/projects/ab07-transit/data/replications.csv
[compare]: https://github.com/berilakoguz/berilakoguz/blob/main/projects/ab07-transit/compare.py
[preview]: https://github.com/berilakoguz/berilakoguz/blob/main/projects/mips-simulator/docs/preview.png
[core]: https://github.com/berilakoguz/berilakoguz/blob/main/projects/mips-simulator/src/ExecutionCore.java
[replay]: https://github.com/berilakoguz/berilakoguz/blob/main/projects/mips-simulator/test/SimulatorTest.java
[matching]: https://github.com/berilakoguz/berilakoguz/blob/main/projects/hanimeli-invoices/src/documentMatch.ts
[ledger]: https://github.com/berilakoguz/berilakoguz/blob/main/projects/hanimeli-invoices/src/model.ts
[invoice-tests]: https://github.com/berilakoguz/berilakoguz/tree/main/projects/hanimeli-invoices/tests
[validation]: https://github.com/berilakoguz/berilakoguz/blob/main/projects/fuzzy-maintenance/validate.py
[encoder]: https://github.com/berilakoguz/berilakoguz/blob/main/projects/mips-simulator/src/BinaryEncoder.java
[matrix]: https://github.com/berilakoguz/berilakoguz/blob/main/projects/algorithm-experiments/mcm_results.csv
[search]: https://github.com/berilakoguz/berilakoguz/blob/main/projects/alanya-petshop/lib/chatbot/AIEngine.ts
[schema]: https://github.com/berilakoguz/berilakoguz/blob/main/projects/smart-fridge-sql/02-schema.sql
[parser]: https://github.com/berilakoguz/berilakoguz/blob/main/projects/hanimeli-invoices/src/parser.ts
[rules]: https://github.com/berilakoguz/berilakoguz/blob/main/projects/campus-registration/src/com/university/service/RegistrationService.java
[assessment]: https://github.com/berilakoguz/berilakoguz/tree/main/projects/ders-atolyesi/scripts
