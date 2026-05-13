@echo off
REM Cria o icone de vela (vela.ico)
powershell -NoProfile -ExecutionPolicy Bypass -File ".\tools\make_icon.ps1"

REM Gera executavel com icone
py -m PyInstaller --noconfirm --clean --onefile --windowed --icon "vela.ico" --add-data "ui;ui" main.py
