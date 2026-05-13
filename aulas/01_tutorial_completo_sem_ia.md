# Tutorial Completo: Como Criar o Vela de Estudos do Zero

Este tutorial foi feito para iniciantes/intermediários que conhecem apenas o básico de programação.

## 1. O que você vai construir

Um app desktop com:
- janela própria (sem abrir navegador externo);
- visual de vela com animação;
- timer de foco;
- configurações de tempo;
- build para `.exe` no Windows.

---

## 2. Pré-requisitos

### 2.1 Instalar Python

1. Acesse o site oficial do Python.
2. Baixe Python 3.13+ para Windows.
3. Durante instalação, marque: `Add Python to PATH`.

### 2.2 Verificar instalação

Abra o terminal (PowerShell):

```powershell
py --version
```

Se aparecer algo como `Python 3.13.x`, está pronto.

---

## 3. Criar o projeto

No terminal:

```powershell
mkdir vela_estudos
cd vela_estudos
```

Crie esta estrutura:

```text
vela_estudos/
├── main.py
├── requirements.txt
├── vela.spec
└── ui/
    ├── index.html
    ├── style.css
    ├── app.js
    ├── assets/
    │   ├── flame.svg
    │   ├── wax.svg
    │   └── ambience.svg
    └── sounds/
        └── finish.mp3
```

---

## 4. Instalar dependências

Crie `requirements.txt` com:

```txt
pywebview==6.2.1
pyinstaller==6.20.0
```

Instale:

```powershell
py -m pip install -r requirements.txt
```

---

## 5. Frontend (interface)

### 5.1 `ui/index.html`

Objetivo:
- criar layout da interface;
- separar área de timer e configurações;
- adicionar SVG da vela;
- botões de controle.

Partes principais:
- título e subtítulo;
- abas (`Timer` e `Configurações`);
- relógio (`#clock`);
- status (`#status`);
- botões (`start`, `pause`, `resume`, `reset`, `add`).

### 5.2 `ui/style.css`

Objetivo:
- criar identidade visual ;
- aplicar glassmorphism leve;
- manter proporção em diferentes resoluções.

Técnica importante:
- card com tamanho base fixo;
- escala automática por `transform: scale(...)` definida no JS.

### 5.3 `ui/app.js`

Objetivo:
- controlar estados do timer;
- animar chama e derretimento;
- ligar botões ao backend.

Funções essenciais:
- `formatarTempo(segundos)`
- `atualizarVela(porcentagem)`
- `atualizarEstado(...)`
- `iniciarTimer`, `pausarTimer`, `continuarTimer`, `resetarTimer`, `adicionarTempo`
- `ajustarEscalaCard()`

---

## 6. Backend com PyWebView

### 6.1 Estrutura do `main.py`

Crie uma classe API, por exemplo `VelaAPI`, com métodos:
- `iniciar_timer(segundos)`
- `pausar_timer()`
- `continuar_timer()`
- `resetar_timer()`
- `adicionar_cera(segundos_extras)`
- `sortear_tempo(minimo, maximo)`

### 6.2 Não travar interface

Use `threading.Thread` para o loop do timer.

No loop:
1. esperar 1 segundo;
2. decrementar tempo restante;
3. calcular porcentagem;
4. enviar atualização para o frontend.

### 6.3 Comunicação Python -> JS

Use:

```python
window.evaluate_js("atualizarEstado(...)")
```

### 6.4 Comunicação JS -> Python

No JS:

```javascript
window.pywebview.api.iniciar_timer(segundos)
```

---

## 7. Testar o app

Rodar:

```powershell
py main.py
```

Checklist:
- inicia timer;
- pausa/continua;
- reseta;
- adiciona tempo;
- vela derrete;
- chama anima;
- mensagem final aparece.

---

## 8. Gerar executável

### 8.1 Build manual

```powershell
py -m PyInstaller --onefile --windowed --icon "vela.ico" --add-data "ui;ui" main.py
```

### 8.2 Build por script

Crie `build_exe.bat`:

```bat
@echo off
powershell -ExecutionPolicy Bypass -File ".\tools\make_icon.ps1"
py -m PyInstaller --noconfirm --clean --onefile --windowed --icon "vela.ico" --add-data "ui;ui" main.py
```

Saída esperada:
- executável em `dist/main.exe`.

---

## 9. Como estudar este projeto na prática

Sugestão de treino:
1. Refaça só o timer local em JS.
2. Depois refaça apenas a API Python.
3. Integre ambos sem copiar código.
4. Só então compare com o projeto final.

Esse ciclo acelera muito o aprendizado de estrutura e organização.

---

## 10. Dúvidas comuns

### "Meu app abre e fecha"
- Verifique se Python e dependências estão instaladas.
- Rode pelo terminal para ver erros.

### "Botões não respondem no navegador"
- No navegador puro, `window.pywebview` não existe.
- Use fallback JS local para testes, ou rode com `py main.py`.

### "Erro no PyInstaller"
- Garanta versão compatível do Python e libs.
- Tente `py -m PyInstaller` em vez de `pyinstaller` direto.

---

Fim. Se você seguir estes passos com calma, consegue reproduzir o projeto inteiro sem IA e ainda entender o porquê de cada arquivo existir.
