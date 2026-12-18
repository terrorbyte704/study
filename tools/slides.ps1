# Slide image tool (Windows, no Python needed).
# Render PDF pages to PNG (for looking at them) and crop a figure out of a page into content/<sid>/<lec>/img/.
#
#   Render pages:  powershell -ExecutionPolicy Bypass -File tools\slides.ps1 render -Pdf "sources\data-mining\Chap08-Cluster Analysis-1.pdf" -Pages 36,37 -Out "sources\data-mining\_png\ch08"
#   Render all:    powershell -ExecutionPolicy Bypass -File tools\slides.ps1 render -Pdf "..." -Out "..."            (all pages)
#   Crop figure:   powershell -ExecutionPolicy Bypass -File tools\slides.ps1 crop -Pdf "..." -Pages 37 -Box 0.05,0.25,0.95,0.90 -Save "content\data-mining\ch08\img\dbscan-reach.jpg"
#                  -Box = left,top,right,bottom as FRACTIONS of the page (0..1). Output is JPEG (q85), max 900 px wide.
#   PPTX images:   powershell -ExecutionPolicy Bypass -File tools\slides.ps1 pptx -Pptx "sources\data-mining\Chap02-Data.pptx" -Out "sources\data-mining\_png\ch02-media"
#                  (extracts every embedded picture and writes slide-map.txt: which slide uses which picture)
param(
  [Parameter(Position = 0, Mandatory = $true)][ValidateSet("render", "crop", "pptx")][string]$Cmd,
  [string]$Pdf, [string]$Pptx, [int[]]$Pages, [string]$Out, [double[]]$Box, [string]$Save, [double]$Scale = 2.0
)
$ErrorActionPreference = "Stop"
Add-Type -AssemblyName System.Drawing
Add-Type -AssemblyName System.Runtime.WindowsRuntime

function Await($op, [Type]$t) {
  $m = [System.WindowsRuntimeSystemExtensions].GetMethods() | Where-Object { $_.Name -eq 'AsTask' -and $_.GetParameters().Count -eq 1 -and $_.GetParameters()[0].ParameterType.Name -eq 'IAsyncOperation`1' } | Select-Object -First 1
  $task = $m.MakeGenericMethod($t).Invoke($null, @($op)); $task.Wait(); return $task.Result
}
function AwaitAction($op) {
  $m = [System.WindowsRuntimeSystemExtensions].GetMethods() | Where-Object { $_.Name -eq 'AsTask' -and $_.GetParameters().Count -eq 1 -and $_.GetParameters()[0].ParameterType.Name -eq 'IAsyncAction' } | Select-Object -First 1
  $m.Invoke($null, @($op)).Wait()
}

function Render-Page($doc, [int]$n, [double]$scale) {
  [void][Windows.Data.Pdf.PdfPageRenderOptions, Windows.Data.Pdf, ContentType = WindowsRuntime]
  [void][Windows.Storage.Streams.InMemoryRandomAccessStream, Windows.Storage.Streams, ContentType = WindowsRuntime]
  $page = $doc.GetPage($n - 1)
  $opt = New-Object Windows.Data.Pdf.PdfPageRenderOptions
  $opt.DestinationWidth = [uint32]($page.Size.Width * $scale)
  $opt.DestinationHeight = [uint32]($page.Size.Height * $scale)
  $opt.BackgroundColor = [Windows.UI.Color]::FromArgb(255, 255, 255, 255)
  $ms = New-Object Windows.Storage.Streams.InMemoryRandomAccessStream
  AwaitAction ($page.RenderToStreamAsync($ms, $opt))
  $page.Dispose()
  $net = [System.IO.WindowsRuntimeStreamExtensions]::AsStreamForRead($ms.GetInputStreamAt(0))
  $buf = New-Object System.IO.MemoryStream; $net.CopyTo($buf); $buf.Position = 0
  return [System.Drawing.Bitmap]::FromStream($buf)
}

function Save-Jpeg([System.Drawing.Bitmap]$bmp, [string]$path, [int]$maxW = 900, [long]$q = 85) {
  $w = $bmp.Width; $h = $bmp.Height
  if ($w -gt $maxW) { $h = [int]($h * $maxW / $w); $w = $maxW }
  $outBmp = New-Object System.Drawing.Bitmap($w, $h)
  $g = [System.Drawing.Graphics]::FromImage($outBmp)
  $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
  $g.DrawImage($bmp, 0, 0, $w, $h); $g.Dispose()
  $dir = Split-Path -Parent $path; if ($dir -and !(Test-Path $dir)) { New-Item -ItemType Directory -Force -Path $dir | Out-Null }
  $enc = [System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() | Where-Object { $_.MimeType -eq 'image/jpeg' }
  $ep = New-Object System.Drawing.Imaging.EncoderParameters(1)
  $ep.Param[0] = New-Object System.Drawing.Imaging.EncoderParameter([System.Drawing.Imaging.Encoder]::Quality, $q)
  $outBmp.Save($path, $enc, $ep); $outBmp.Dispose()
  Write-Host "saved $path ($w x $h)"
}

function Open-Pdf([string]$p) {
  [void][Windows.Storage.StorageFile, Windows.Storage, ContentType = WindowsRuntime]
  [void][Windows.Data.Pdf.PdfDocument, Windows.Data.Pdf, ContentType = WindowsRuntime]
  $full = (Resolve-Path $p).Path
  # load from an in-memory stream (works inside sandboxes where the StorageFile broker is blocked)
  $bytes = [System.IO.File]::ReadAllBytes($full)
  $ms = New-Object System.IO.MemoryStream(, $bytes)
  $ras = [System.IO.WindowsRuntimeStreamExtensions]::AsRandomAccessStream($ms)
  return Await ([Windows.Data.Pdf.PdfDocument]::LoadFromStreamAsync($ras)) ([Windows.Data.Pdf.PdfDocument])
}

if ($Cmd -eq "render") {
  $doc = Open-Pdf $Pdf
  if (!$Pages) { $Pages = 1..$doc.PageCount }
  New-Item -ItemType Directory -Force -Path $Out | Out-Null
  foreach ($n in $Pages) {
    $bmp = Render-Page $doc $n 1.5
    $path = Join-Path $Out ("p{0:D3}.jpg" -f $n)
    Save-Jpeg $bmp $path 1400 80; $bmp.Dispose()
  }
  Write-Host "$($doc.PageCount) pages in PDF"
}
elseif ($Cmd -eq "crop") {
  if (!$Box -or $Box.Count -ne 4) { throw "-Box needs 4 fractions: left,top,right,bottom" }
  $doc = Open-Pdf $Pdf
  $bmp = Render-Page $doc $Pages[0] $Scale
  $x = [int]($Box[0] * $bmp.Width); $y = [int]($Box[1] * $bmp.Height)
  $w = [int](($Box[2] - $Box[0]) * $bmp.Width); $h = [int](($Box[3] - $Box[1]) * $bmp.Height)
  $crop = $bmp.Clone((New-Object System.Drawing.Rectangle($x, $y, $w, $h)), $bmp.PixelFormat)
  Save-Jpeg $crop $Save 900 85; $crop.Dispose(); $bmp.Dispose()
}
elseif ($Cmd -eq "pptx") {
  Add-Type -AssemblyName System.IO.Compression.FileSystem
  New-Item -ItemType Directory -Force -Path $Out | Out-Null
  $z = [System.IO.Compression.ZipFile]::OpenRead((Resolve-Path $Pptx).Path)
  foreach ($e in $z.Entries | Where-Object { $_.FullName -like 'ppt/media/*' }) {
    [System.IO.Compression.ZipFileExtensions]::ExtractToFile($e, (Join-Path $Out $e.Name), $true)
  }
  $map = New-Object System.Collections.Generic.List[string]
  foreach ($e in $z.Entries | Where-Object { $_.FullName -match '^ppt/slides/_rels/slide(\d+)\.xml\.rels$' } | Sort-Object { [int]($_.FullName -replace '\D', '') }) {
    $n = [int]($e.FullName -replace '\D', '')
    $r = New-Object System.IO.StreamReader($e.Open()); $xml = $r.ReadToEnd(); $r.Close()
    $imgs = [regex]::Matches($xml, 'Target="\.\./media/([^"]+)"') | ForEach-Object { $_.Groups[1].Value }
    if ($imgs) { $map.Add("slide $n : " + ($imgs -join ", ")) }
  }
  $z.Dispose()
  $map | Set-Content (Join-Path $Out "slide-map.txt") -Encoding UTF8
  Write-Host "extracted media + slide-map.txt to $Out"
}
