Add-Type -AssemblyName System.Drawing

$size = 256
$bmp = New-Object System.Drawing.Bitmap($size, $size)
$g = [System.Drawing.Graphics]::FromImage($bmp)
$g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
$g.Clear([System.Drawing.Color]::Transparent)

# Glow
$gp = New-Object System.Drawing.Drawing2D.GraphicsPath
$gp.AddEllipse(30, 30, 196, 196)
$glowBrush = New-Object System.Drawing.Drawing2D.PathGradientBrush($gp)
$glowBrush.CenterColor = [System.Drawing.Color]::FromArgb(130, 181, 101, 167)
$glowBrush.SurroundColors = @([System.Drawing.Color]::FromArgb(0, 61, 90, 91))
$g.FillEllipse($glowBrush, 30, 30, 196, 196)

# Candle body
$waxRect = New-Object System.Drawing.Rectangle(78, 88, 100, 132)
$waxBrush = New-Object System.Drawing.Drawing2D.LinearGradientBrush($waxRect, [System.Drawing.Color]::FromArgb(244, 237, 228), [System.Drawing.Color]::FromArgb(220, 207, 193), 90)
$g.FillRectangle($waxBrush, 78, 102, 100, 106)
$g.FillEllipse($waxBrush, 78, 88, 100, 28)
$g.FillEllipse($waxBrush, 78, 194, 100, 28)

# Wick
$wickBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(95, 74, 62))
$g.FillRectangle($wickBrush, 122, 60, 12, 30)

# Flame
$flameOuter = New-Object System.Drawing.Drawing2D.GraphicsPath
$flameOuter.AddBezier(128, 35, 152, 62, 148, 90, 128, 102)
$flameOuter.AddBezier(128, 102, 108, 90, 104, 62, 128, 35)
$outerBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 169, 77))
$g.FillPath($outerBrush, $flameOuter)

$flameInner = New-Object System.Drawing.Drawing2D.GraphicsPath
$flameInner.AddBezier(128, 50, 142, 68, 140, 84, 128, 92)
$flameInner.AddBezier(128, 92, 116, 84, 114, 68, 128, 50)
$innerBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 241, 168))
$g.FillPath($innerBrush, $flameInner)

# Shadow
$shadowBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(55, 0, 0, 0))
$g.FillEllipse($shadowBrush, 68, 220, 120, 24)

$pngPath = Join-Path $PSScriptRoot "..\vela.ico.png"
$icoPath = Join-Path $PSScriptRoot "..\vela.ico"

$bmp.Save($pngPath, [System.Drawing.Imaging.ImageFormat]::Png)
$g.Dispose()
$bmp.Dispose()

[byte[]]$pngBytes = [System.IO.File]::ReadAllBytes($pngPath)
$fs = [System.IO.File]::Open($icoPath, [System.IO.FileMode]::Create)
$bw = New-Object System.IO.BinaryWriter($fs)

# ICONDIR
$bw.Write([UInt16]0)
$bw.Write([UInt16]1)
$bw.Write([UInt16]1)

# ICONDIRENTRY
$bw.Write([byte]0)
$bw.Write([byte]0)
$bw.Write([byte]0)
$bw.Write([byte]0)
$bw.Write([UInt16]1)
$bw.Write([UInt16]32)
$bw.Write([UInt32]$pngBytes.Length)
$bw.Write([UInt32]22)

$bw.Write($pngBytes)
$bw.Close()
$fs.Close()

Remove-Item $pngPath -Force
Write-Host "Icone criado em $icoPath"
