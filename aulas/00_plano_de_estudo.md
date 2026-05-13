# Plano de Estudo - Vela de Estudos (Sem IA)

Este plano é para quem sabe o básico de programação e quer aprender a montar um app desktop com Python + web.

## Etapa 1 - Base do projeto

1. Instalar Python.
2. Criar a pasta do projeto.
3. Criar estrutura de arquivos.
4. Inicializar Git.

## Etapa 2 - Frontend visual

1. Montar `index.html`.
2. Estilizar no `style.css`.
3. Criar SVG da vela e chama.
4. Testar no navegador.

## Etapa 3 - Lógica JS

1. Implementar timer local no `app.js`.
2. Atualizar relógio.
3. Atualizar derretimento da cera.
4. Animação da chama.
5. Botões (iniciar, pausar, continuar, resetar, adicionar tempo).

## Etapa 4 - Backend Python

1. Criar API no `main.py`.
2. Expor métodos para o frontend com PyWebView.
3. Thread para não travar UI.
4. Enviar estado para o frontend com `evaluate_js`.

## Etapa 5 - Integração

1. Frontend chama `window.pywebview.api`.
2. Backend responde com atualizações.
3. Validar estados (rodando/pausado/finalizado).

## Etapa 6 - Empacotamento

1. Criar ícone.
2. Configurar PyInstaller.
3. Gerar `.exe`.
4. Testar em outra máquina.

## Etapa 7 - Publicação no GitHub

1. Criar `.gitignore`.
2. Revisar README.
3. Fazer commits organizados.
4. Publicar no repositório remoto.
