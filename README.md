# Golden Ratio Calculator

A desktop calculator for designers and anyone who wants to explore proportions based on the golden ratio. Enter a reference number to generate a scale of larger and smaller values that can be used for layouts, typography, spacing, and other design work.

The interface is built with plain HTML, CSS, and JavaScript and packaged as a desktop application using Tauri and Rust.

## Screenshot

![Golden Ratio Calculator showing larger and smaller values for a reference number of 20](src/assets/swappy-20261230_184759.png)

## Features

- Calculate 10 larger and 10 smaller values from a reference number.
- Update results immediately when the number or precision changes.
- Choose between 0 and 20 decimal places with the accuracy slider.
- Click a generated result to copy it to the clipboard.

## How it works

The golden ratio is **φ = (1 + √5) / 2 ≈ 1.6180339887**. For each step `n` from 1 to 10, the calculator displays:

- Larger value: `base × φⁿ`
- Smaller value: `base ÷ φⁿ`

For example, with a base of `100`, the first larger value is approximately `161.80` and the first smaller value is approximately `61.80`. The slider controls the displayed decimal places; results use JavaScript floating-point arithmetic and are rounded for display.

The numbers shown before entering a value are examples. Enter a number to generate your own clickable results.

## Getting started

### Prerequisites

- Node.js and npm
- Rust and Cargo
- The system dependencies required by Tauri for your operating system. See the [Tauri prerequisites](https://v2.tauri.app/start/prerequisites/).

### Run in development

Install the JavaScript dependencies:

```bash
npm install
```

Launch the desktop app:

```bash
npm run tauri -- dev
```

### Build the desktop app

```bash
npm run tauri -- build
```

Tauri places the compiled application and any configured bundles under `src-tauri/target/release/`. Available bundle formats depend on your operating system and installed prerequisites.

## Project structure

```text
src/
  index.html   Calculator interface
  main.js      Golden-ratio calculations and copy behavior
  style.css    Interface styling
src-tauri/
  src/         Tauri application entry points
  icons/       Application icons
  Cargo.toml   Rust dependencies
  tauri.conf.json  Tauri configuration
```
