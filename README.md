<div align="center">

# 🌕 Lunar Landing Site Navigator (`aistudiolandingguide`)

**Explorador 3D interativo e motor científico do Polo Sul Lunar — NASA Space Apps Challenge**  
*Interactive 3D Lunar South Pole Explorer & Scientific Landing-Site Navigator — NASA Space Apps Challenge*

[![Live 3D App](https://img.shields.io/badge/Live_3D_App-GitHub_Pages-38BDF8?style=for-the-badge&logo=githubpages&logoColor=0B1020)](https://zaczusantos-ops.github.io/aistudiolandingguide/)
[![NASA Data](https://img.shields.io/badge/NASA_Data-LRO%2FLOLA_%2B_SPICE-F59E0B?style=for-the-badge&logo=nasa&logoColor=0B1020)](#scientific-layer--camada-científica)
[![Frontend](https://img.shields.io/badge/Frontend-React_19_%2B_Three.js_%2B_TS-818CF8?style=for-the-badge&logo=threedotjs&logoColor=white)](#architecture--arquitetura)
[![Python Science](https://img.shields.io/badge/Science_Engine-Python_3.12_%2B_SPICE-0B1020?style=for-the-badge&logo=python&logoColor=38BDF8)](#scientific-layer--camada-científica)

[🇧🇷 Português](#-português) · [🇺🇸 English](#-english)

</div>

---

## 🇧🇷 Português

### Visão Geral

O **Lunar Landing Site Navigator** é uma plataforma científica e interativa em **duas camadas** desenvolvida para o **NASA Space Apps Challenge — Lunar Landing Sites**, combinando astrodinâmica, topografia lunar de alta resolução e visualização 3D em tempo real no navegador para avaliar regiões candidatas de pouso no **Polo Sul da Lua** (80°S–90°S).

### 1. Motor Científico em Python (`science/src/lunar_science/navigator/`)

- **Topografia Oficial NASA LRO/LOLA:** processa o modelo digital de elevação polar `ldem_80s_80m` (80 m/pixel), calculando declividades topográficas e curvas geodésicas de horizonte em 360° ($s_{\max} = 120\text{ km}$).
- **Efemérides de Alta Precisão:** integra kernels **NAIF/SPICE** (`de421.bsp` e `moon_pa_de421_1900-2050.bpc` no referencial `MOON_ME`), com validação cruzada contra **Skyfield** e a API **NASA JPL Horizons** (`outputs/validation/horizons_cross_validation.json`).
- **Energia Solar e Comunicações:** modela eclipse parcial do disco solar ($f_{\text{illum}}$), visibilidade direta Terra–Lua (**DTE**) e enlaces via satélites relay (**LRO** e constelação **ELFO / LunaNet**), dimensionamento de bateria e **Landing Score composto (0–100)** em 10 sítios candidatos do Polo Sul (`outputs/datasets/south_pole_precomputed.v1.json`).

### 2. Explorador 3D & Caminhada Lunar FPV (`frontend/`)

- **Globo Lunar 3D Interativo (Three.js + Web Worker):** renderiza mosaicos reais **NASA LROC** e mapas de elevação **LOLA** (global + polar), com representação orbital realista do Sol e da Terra e seleção livre de coordenadas.
- **Modo Caminhada Lunar (First-Person View / FPV):** permite pousar e caminhar diretamente sobre o relevo lunar gerado a partir dos dados LOLA preservando o instante UTC selecionado.
- **Análise Espaço-Temporal Instantânea:** interpolação espacial bilinear em $< 10\text{ ms}$ sobre malhas locais $5 \times 5$ ($500\text{ m}$), janelas temporais de 30 dias ($721\text{ horas}$), gráfico polar de horizonte, curvas de energia/blackout e comparação multi-sítio.
- **Contratos & Acessibilidade:** validação compartilhada por **JSON Schema** (`contracts/`, `jsonschema` no Python + `Ajv` no TypeScript) e diretrizes **WCAG 2.2 AA** ([`docs/accessibility/`](./docs/accessibility/)).

### Como Executar Localmente

**Pré-requisitos:** Node.js 24 (`.nvmrc`), npm 11 e Python 3.12+.

```bash
# Instalar dependências do frontend (monorepo raiz)
npm ci --include=dev

# Iniciar o explorador 3D interativo
npm run dev

# Executar checagens completas de frontend e infraestrutura
npm run test:infra
npm run typecheck
npm test
npm run build
npm run check:deploy
```

Para executar e testar o **motor científico Python**:

```bash
python3 -m venv .venv
.venv/bin/python -m pip install -e './science[dev]'

# Testes e pacote wheel
(cd science && ../.venv/bin/python -m pytest)
.venv/bin/python -m build science

# (Opcional) Baixar kernels SPICE / DEM LOLA oficiais e recalcular outputs/
.venv/bin/python -m lunar_science fetch-navigator-data
.venv/bin/python -m lunar_science precompute-navigator
```

---

## 🇺🇸 English

### Overview

**Lunar Landing Site Navigator** is a **two-layer scientific and interactive 3D platform** built for the **NASA Space Apps Challenge — Lunar Landing Sites**. It combines planetary ephemerides, high-resolution lunar topography, and real-time browser WebGL rendering to evaluate candidate landing sites across the **Lunar South Pole** (80°S–90°S).

### 1. Python Scientific Engine (`science/src/lunar_science/navigator/`)

- **Official NASA LRO/LOLA Topography:** processes the polar digital elevation model `ldem_80s_80m` (80 m/pixel), computing local slopes and 360° geodesic horizon profiles ($s_{\max} = 120\text{ km}$).
- **High-Precision Ephemerides:** uses **NAIF/SPICE** kernels (`de421.bsp` & `moon_pa_de421_1900-2050.bpc` in the `MOON_ME` frame), cross-validated against **Skyfield** and the **NASA JPL Horizons** API (`outputs/validation/horizons_cross_validation.json`).
- **Solar Illumination & Communications:** computes partial solar disk illumination ($f_{\text{illum}}$), Direct-to-Earth (**DTE**) visibility, **LRO** & **ELFO / LunaNet** relay windows, battery sizing, and a composite **Landing Score (0–100)** across 10 South Pole candidate sites (`outputs/datasets/south_pole_precomputed.v1.json`).

### 2. Interactive 3D & First-Person Lunar Walk Frontend (`frontend/`)

- **Interactive 3D Moon Globe (Three.js + Module Worker):** streams bundled **NASA LROC** imagery and **LOLA** elevation maps with Sun/Earth orbital directions and arbitrary coordinate selection.
- **First-Person Lunar Walk (FPV):** descend directly onto the lunar surface terrain generated from LOLA elevation data while preserving selected UTC timestamps and orbital geometry.
- **Sub-10 ms Spatio-Temporal Analysis:** instant bilinear interpolation over local $5 \times 5$ ($500\text{ m}$) grids, 30-day ($721\text{-hour}$) mission windows, polar horizon sky plots, power/blackout charts, and multi-site comparison.
- **Contracts & Accessibility:** shared **JSON Schema** contracts (`contracts/`, validated via `jsonschema` in Python and `Ajv` in TypeScript) plus **WCAG 2.2 AA** cognitive simplicity & accessibility documentation ([`docs/accessibility/`](./docs/accessibility/)).

### Local Development & Validation

**Prerequisites:** Node.js 24 (`.nvmrc`), npm 11, and Python 3.12+.

```bash
# Install frontend workspace dependencies
npm ci --include=dev

# Start local Vite dev server
npm run dev

# Full validation suite (infra, typecheck, unit tests, production build & deploy checks)
npm run test:infra
npm run typecheck
npm test
npm run build
npm run check:deploy
```

Python scientific package:

```bash
python3 -m venv .venv
.venv/bin/python -m pip install -e './science[dev]'
(cd science && ../.venv/bin/python -m pytest)
.venv/bin/python -m build science
```

---

## Architecture / Arquitetura

| Path | Description / Descrição |
| --- | --- |
| [`science/src/lunar_science/navigator/`](./science/src/lunar_science/navigator/) | Scientific pipeline: `data_sources.py`, `dem_horizon.py`, `ephemeris.py`, `comms.py`, `solar.py`, `scoring.py`, `pipeline.py` |
| [`frontend/src/landing-guide/`](./frontend/src/landing-guide/) | 3D orbital Moon viewport, NASA atlas worker, orbital bodies, and First-Person Lunar Walk (`fpv/`) |
| [`frontend/src/navigator/`](./frontend/src/navigator/) | Interactive South Pole grid map, polar horizon sky plot, power/comms charts, and site comparison |
| [`contracts/`](./contracts/) | Shared JSON Schemas (`navigator-dataset.v1.schema.json`, `science-status.schema.json`) |
| [`outputs/`](./outputs/) | Reproducible precomputed dataset, engineering CSV/MD summaries, and JPL Horizons cross-validation |
| [`docs/`](./docs/) | Deployment guide ([`deploy.md`](./docs/deploy.md)) & WCAG 2.2 AA accessibility specs ([`accessibility/`](./docs/accessibility/)) |
| [`.github/workflows/`](./.github/workflows/) | Automated CI (`ci.yml`: frontend + Python wheel) & GitHub Pages deployment (`pages.yml`) |

---

<div align="center">

Part of the scientific & engineering portfolio by **[@zaczusantos-ops](https://github.com/zaczusantos-ops)** · **[Portfolio Hub](https://zaczusantos-ops.github.io)**

</div>
