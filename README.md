# Vela de Estudos 🕯️

Aplicativo desktop offline de foco, criado com Python + PyWebView + HTML/CSS/JS.

> Projeto feito para fins educacionais, com foco em melhor entendimento de estrutura, organização de projeto e integração entre backend (Python) e frontend (Web).

## Objetivo

O app simula uma vela de estudos:
- você inicia um timer;
- a vela derrete conforme o tempo restante;
- a chama anima continuamente;
- ao final, a chama apaga com suavidade e surge uma mensagem motivacional.

## Tecnologias

- Python 3
- PyWebView
- HTML5
- CSS3
- JavaScript (vanilla)
- SVG para os elementos visuais

## Estrutura do Projeto

```text
vela_estudos/
├── aulas/
│   ├── 00_plano_de_estudo.md
│   └── 01_tutorial_completo_sem_ia.md
├── tools/
│   └── make_icon.ps1
├── ui/
│   ├── app.js
│   ├── index.html
│   ├── style.css
│   ├── assets/
│   │   ├── ambience.svg
│   │   ├── flame.svg
│   │   └── wax.svg
│   └── sounds/
│       └── finish.mp3
├── build_exe.bat
├── main.py
├── requirements.txt
├── vela.ico
├── vela.spec
└── README.md
```

## Requisitos

- Windows 10/11
- Python 3.13+ instalado

## Instalação

```bash
py -m pip install -r requirements.txt
```

## Executar em desenvolvimento

```bash
py main.py
```

## Gerar executável (.exe)

```bash
build_exe.bat
```

O executável será gerado em `dist/`.

## Material Didático

Se você quer aprender a construir tudo do zero, sem IA:

1. Veja o plano de estudos: [aulas/00_plano_de_estudo.md](aulas/00_plano_de_estudo.md)
2. Siga o tutorial completo: [aulas/01_tutorial_completo_sem_ia.md](aulas/01_tutorial_completo_sem_ia.md)

## Licença de uso sugerida

Você pode adicionar uma licença MIT ao projeto se quiser publicar para colaboração aberta.
