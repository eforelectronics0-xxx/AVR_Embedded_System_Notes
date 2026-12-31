# Embedded System Design — Complete Detailed Notes (ATmega16)

Interactive study-notes website for **Embedded System Design (DSC-18 / BSES363T)**,
Semester VI, **B.Sc. Electronic Science III (Major)**, 2 credits, CIE 30 / ESE 50,
under the NEP 2.0 Autonomous curriculum of
**Ahmednagar Jilha Maratha Vidya Prasarak Samaj's NEP 2.0 New Arts, Commerce and
Science College, Ahmednagar (Autonomous)**.

The whole course is taught on the **ATmega16 AVR microcontroller** (16 KB Flash,
1 KB SRAM, 512 B EEPROM, 40-pin, 32 I/O, RISC + Harvard architecture).

## What's inside (50 HTML pages)

| File | Contents |
|---|---|
| `index.html` | Complete index of all 50 pages + syllabus overview |
| `unit1.html` … `unit4.html` | Unit pages: topic cards + **12 assignment questions per unit** |
| `u1-01.html` … `u4-15.html` | **45 topic pages** — one per syllabus item |

Every topic page has **Detailed Notes (full paragraphed text) open first by
default**, a Brief Summary toggle, CSS/JS block diagrams, inline images,
ATmega16 C programs, Exam Key Points, self-check MCQs and a mark-complete
progress tracker.

## Topics covered

- **Unit I (6h)** — Introduction to embedded systems: introduction,
  characteristics, elements, applications, architecture, classification,
  challenges/design issues; microcontrollers: intro, classification,
  applications, MCU vs MPU, embedded processors, CISC vs RISC,
  Von Neumann vs Harvard architecture.
- **Unit II (9h)** — AVR overview/features/classification; ATmega16
  architecture, GPRs, SREG, program counter, data memory, program ROM,
  EEPROM, Flash ROM, ALU, I/O ports, peripherals; timer (timer vs counter,
  Timer 0/1/2 SFRs, delay calculation, counter); serial communication
  basics; USART operation/SFRs; I2C and SPI (specifications, bus signals,
  master-slave, error handling/addressing, SFRs).
- **Unit III (8h)** — C program basic structure; IDE; data types,
  operators, library files; delay functions and bitwise syntax; simple C
  programs (data transfer, arithmetic, decision making, code conversion);
  programming timers 0/1/2; serial port, I2C and SPI programming.
- **Unit IV (7h)** — LED, push button, buzzer, seven-segment display,
  thumbwheel switch, DC and stepper motor, relay, 16×2 LCD, DAC waveform
  generation; case studies: traffic-light controller, single-digit event
  counter (opto-interrupter + SSD), DS1307 RTC, LM35 temperature monitor,
  HC-05 Bluetooth smartphone-controlled devices.

## Running locally

```bash
python3 -m http.server 8000
```
then open http://localhost:8000

## Going live on GitHub Pages

1. Create a new repository on GitHub (e.g. `embedded-notes-ds18`).
2. Push this folder to the repo (see `README-BLOGGER-GUIDE.md` / steps below).
3. In the GitHub repo: **Settings → Pages → Source: Deploy from a branch →
   branch `main`, folder `/ (root)` → Save**.
4. Your site goes live at `https://<your-username>.github.io/<repo-name>/`.

```bash
git init -b main        # already done
git add -A
git commit -m "Embedded System Design (DSC-18/BSES363T) — 45 detailed topic pages + units + index"
git branch -M main
git remote add origin https://github.com/<your-username>/<repo-name>.git
git push -u origin main
```

## References

Mazidi (8051/AVR), Raj Kamal, Shibu K.V., Gadre, Vahid & Givargis —
embedded systems and microcontroller textbooks.
