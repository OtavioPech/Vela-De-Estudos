import os
import random
import threading
import time
from pathlib import Path

import webview


class VelaAPI:
    def __init__(self):
        self.window = None
        self.total_segundos = 0
        self.restante_segundos = 0
        self.rodando = False
        self.pausado = False
        self.lock = threading.Lock()
        self.thread_timer = None

    def set_window(self, window):
        self.window = window

    def _formatar_tempo(self, segundos):
        segundos = max(0, int(segundos))
        minutos, seg = divmod(segundos, 60)
        horas, minutos = divmod(minutos, 60)
        return f"{horas:02d}:{minutos:02d}:{seg:02d}"

    def _enviar_estado(self, finalizado=False):
        if not self.window:
            return

        with self.lock:
            total = self.total_segundos
            restante = self.restante_segundos
            rodando = self.rodando
            pausado = self.pausado

        porcentagem = 0
        if total > 0:
            porcentagem = (restante / total) * 100

        js = (
            "atualizarEstado(" 
            f"{restante},"
            f"{porcentagem:.3f},"
            f"{str(rodando).lower()},"
            f"{str(pausado).lower()},"
            f"{str(finalizado).lower()}"
            ");"
        )
        self.window.evaluate_js(js)

    def _loop_timer(self):
        while True:
            time.sleep(1)

            with self.lock:
                if not self.rodando:
                    break
                if self.pausado:
                    continue
                self.restante_segundos -= 1
                acabou = self.restante_segundos <= 0
                if acabou:
                    self.restante_segundos = 0
                    self.rodando = False

            self._enviar_estado(finalizado=acabou)

            if acabou:
                break

    def iniciar_timer(self, segundos):
        with self.lock:
            segundos = int(segundos)
            if segundos <= 0:
                return {"ok": False, "mensagem": "Tempo inválido."}

            self.total_segundos = segundos
            self.restante_segundos = segundos
            self.rodando = True
            self.pausado = False

        self._enviar_estado(finalizado=False)

        if self.thread_timer and self.thread_timer.is_alive():
            return {"ok": True, "mensagem": "Timer reiniciado."}

        self.thread_timer = threading.Thread(target=self._loop_timer, daemon=True)
        self.thread_timer.start()
        return {"ok": True, "mensagem": "Timer iniciado."}

    def pausar_timer(self):
        with self.lock:
            if not self.rodando:
                return {"ok": False, "mensagem": "Nenhum timer em andamento."}
            self.pausado = True
        self._enviar_estado(finalizado=False)
        return {"ok": True, "mensagem": "Timer pausado."}

    def continuar_timer(self):
        with self.lock:
            if not self.rodando:
                return {"ok": False, "mensagem": "Nenhum timer em andamento."}
            self.pausado = False
        self._enviar_estado(finalizado=False)
        return {"ok": True, "mensagem": "Timer retomado."}

    def resetar_timer(self):
        with self.lock:
            self.rodando = False
            self.pausado = False
            self.total_segundos = 0
            self.restante_segundos = 0
        self._enviar_estado(finalizado=False)
        return {"ok": True, "mensagem": "Timer resetado."}

    def adicionar_cera(self, segundos_extras):
        with self.lock:
            segundos_extras = int(segundos_extras)
            if segundos_extras <= 0:
                return {"ok": False, "mensagem": "Valor inválido."}

            if self.total_segundos <= 0:
                self.total_segundos = segundos_extras
                self.restante_segundos = segundos_extras
            else:
                self.total_segundos += segundos_extras
                self.restante_segundos += segundos_extras

        self._enviar_estado(finalizado=False)
        return {"ok": True, "mensagem": "Cera adicionada."}

    def sortear_tempo(self, minimo, maximo):
        minimo = int(minimo)
        maximo = int(maximo)
        if minimo <= 0 or maximo <= 0 or minimo > maximo:
            return {"ok": False, "mensagem": "Intervalo inválido."}
        sorteado = random.randint(minimo, maximo)
        return {"ok": True, "segundos": sorteado}


def criar_janela():
    base_dir = Path(__file__).resolve().parent
    html_path = base_dir / "ui" / "index.html"

    api = VelaAPI()
    window = webview.create_window(
        title="Vela de Estudos 🕯️",
        url=html_path.as_uri(),
        js_api=api,
        width=440,
        height=800,
        min_size=(320, 560),
        resizable=True,
        text_select=False,
    )
    api.set_window(window)
    return window


if __name__ == "__main__":
    criar_janela()
    webview.start(debug=False)
