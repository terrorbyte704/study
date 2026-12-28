# PowerShell build & verify tool for Study Hub (mirrors tools/build.py + structural checks from tools/verify.py)
# Usage: powershell -ExecutionPolicy Bypass -File tools/build.ps1 [-VerifyOnly] [-Subject data-mining]
param(
  [switch]$VerifyOnly,
  [string]$Subject = ""
)

$ErrorActionPreference = "Stop"
$ROOT = Split-Path -Parent $PSScriptRoot
$CONTENT_DIR = Join-Path $ROOT "content"
$UTF8NoBom = New-Object System.Text.UTF8Encoding($false)

function Read-Utf8([string]$path) {
  return [System.IO.File]::ReadAllText($path, [System.Text.Encoding]::UTF8)
}

function Write-Utf8([string]$path, [string]$text) {
  $dir = Split-Path -Parent $path
  if (!(Test-Path $dir)) { New-Item -ItemType Directory -Path $dir -Force | Out-Null }
  [System.IO.File]::WriteAllText($path, $text, $UTF8NoBom)
}

function Get-Sha1Hex([string]$text, [int]$len = 8) {
  $sha1 = [System.Security.Cryptography.SHA1]::Create()
  $bytes = [System.Text.Encoding]::UTF8.GetBytes($text)
  $hash = $sha1.ComputeHash($bytes)
  $sha1.Dispose()
  $hex = ([System.BitConverter]::ToString($hash) -replace '-', '').ToLower()
  return $hex.Substring(0, $len)
}

function Parse-Cards([string]$path) {
  $cards = New-Object System.Collections.Generic.List[object]
  if (!(Test-Path $path)) { return $cards }
  $cur = $null; $sub = $null; $field = $null
  $lines = (Read-Utf8 $path) -split "`r?`n"
  foreach ($raw in $lines) {
    $line = $raw.TrimEnd()
    if ($line.StartsWith("@")) {
      if ($cur -and $cur["q"] -and $cur["a"]) {
        $cur["q"] = $cur["q"].Trim(); $cur["a"] = $cur["a"].Trim()
        $cur["id"] = Get-Sha1Hex $cur["q"] 8
        $cards.Add($cur)
      }
      $cur = $null; $sub = $line.Substring(1).Trim(); $field = $null
    } elseif ($line.StartsWith("Q:")) {
      if ($cur -and $cur["q"] -and $cur["a"]) {
        $cur["q"] = $cur["q"].Trim(); $cur["a"] = $cur["a"].Trim()
        $cur["id"] = Get-Sha1Hex $cur["q"] 8
        $cards.Add($cur)
      }
      $cur = [ordered]@{ sub = $sub; q = $line.Substring(2).Trim(); a = "" }; $field = "q"
    } elseif ($line.StartsWith("A:") -and $null -ne $cur) {
      $cur["a"] = $line.Substring(2).Trim(); $field = "a"
    } elseif ($line.Trim() -eq "") {
      if ($field -eq "a") {
        if ($cur -and $cur["q"] -and $cur["a"]) {
          $cur["q"] = $cur["q"].Trim(); $cur["a"] = $cur["a"].Trim()
          $cur["id"] = Get-Sha1Hex $cur["q"] 8
          $cards.Add($cur)
        }
        $cur = $null; $field = $null
      }
    } elseif ($null -ne $cur -and $field) {
      $cur[$field] += "`n" + $line
    }
  }
  if ($cur -and $cur["q"] -and $cur["a"]) {
    $cur["q"] = $cur["q"].Trim(); $cur["a"] = $cur["a"].Trim()
    $cur["id"] = Get-Sha1Hex $cur["q"] 8
    $cards.Add($cur)
  }
  return $cards
}

function Parse-Questions([string]$path) {
  $qs = New-Object System.Collections.Generic.List[object]
  if (!(Test-Path $path)) { return $qs }
  $cur = $null; $field = $null
  $lines = (Read-Utf8 $path) -split "`r?`n"

  $flush = {
    if ($null -ne $cur) {
      foreach ($k in @("q", "formula", "model", "steps", "e", "fix")) {
        if ($cur.Contains($k) -and $cur[$k] -is [string]) { $cur[$k] = $cur[$k].Trim() }
      }
      $cur["id"] = Get-Sha1Hex ($cur["type"] + ($cur["q"])) 10
      $qs.Add($cur)
    }
  }

  foreach ($raw in $lines) {
    $line = $raw.TrimEnd()
    if ($line.StartsWith("===")) {
      & $flush
      $parts = ($line.Substring(3) -split '\|') | ForEach-Object { $_.Trim() }
      $cur = [ordered]@{
        type = $parts[0].ToLower()
        options = New-Object System.Collections.Generic.List[object]
        rubric = New-Object System.Collections.Generic.List[string]
        parts = New-Object System.Collections.Generic.List[object]
        q = ""
      }
      for ($i = 1; $i -lt $parts.Count; $i++) {
        if ($parts[$i] -match '^([^=]+)=(.*)$') {
          $cur[$Matches[1].Trim()] = $Matches[2].Trim()
        }
      }
      $field = $null
      continue
    }
    if ($null -eq $cur -or ($line.Trim() -eq "" -and $field -notin @("q", "formula", "model", "steps", "e"))) { continue }
    if ($raw -match '^C:(?: (.*))?$') {
      # one line of code for a "code" (fill in the code) question; [[answer|alt]] marks a blank
      $codeLine = if ($null -ne $Matches[1]) { $Matches[1].TrimEnd() } else { "" }
      if ($cur.Contains("code")) { $cur["code"] = $cur["code"] + "`n" + $codeLine } else { $cur["code"] = $codeLine }
      $field = $null
      continue
    }
    if ($line -match '^(Q|F|ANS|FIX|R|M|S|E):\s?(.*)$') {
      $k = $Matches[1]; $v = $Matches[2]
      switch ($k) {
        "Q" { $cur["q"] = $v; $field = "q" }
        "F" { $cur["formula"] = $v; $field = "formula" }
        "E" { $cur["e"] = $v; $field = "e" }
        "FIX" { $cur["fix"] = $v; $field = "fix" }
        "M" { $cur["model"] = $v; $field = "model" }
        "S" { $cur["steps"] = $v; $field = "steps" }
        "R" { $cur["rubric"].Add($v); $field = $null }
        "ANS" {
          $field = $null
          if ($cur["type"] -eq "calc") {
            $val = $v; $tol = $null
            if ($v -match '^(.*);(.*)$') {
              $val = $Matches[1]; $t = $Matches[2].Trim()
              if ($t -match '^tol\s*=\s*(.+)$') { $tol = [double]$Matches[1] }
            }
            if ($val -match '^(.*)=([^=]+)$') {
              $lbl = $Matches[1].Trim(); $num = $Matches[2].Trim().TrimEnd('%')
            } else {
              $lbl = "Answer"; $num = $val.Trim().TrimEnd('%')
            }
            $cur["parts"].Add([ordered]@{ label = $lbl; value = [double]$num; tol = $tol })
          } elseif ($cur["type"] -eq "tf") {
            $cur["ans"] = $v.Trim().ToLower().StartsWith("t")
          } else {
            $alts = @($v -split '\|' | ForEach-Object { $_.Trim() } | Where-Object { $_ -ne "" })
            $cur["ans"] = $alts
          }
        }
      }
      continue
    }
    if ($cur["type"] -eq "mcq" -and $field -notin @("model", "steps") -and $line -match '^([-*])\s+(.*)$') {
      $mark = $Matches[1]; $rest = $Matches[2]
      $idx = $rest.IndexOf("||")
      if ($idx -ge 0) {
        $t = $rest.Substring(0, $idx).Trim()
        $why = $rest.Substring($idx + 2).Trim()
      } else {
        $t = $rest.Trim(); $why = ""
      }
      $cur["options"].Add([ordered]@{ t = $t; why = $why; ok = ($mark -eq "*") })
      $field = $null
      continue
    }
    if ($field) {
      $cur[$field] = ($cur[$field]) + "`n" + $line
    }
  }
  & $flush
  return $qs
}

function Verify-HtmlFragment([string]$name, [string]$html, [string]$lecDir, [System.Collections.Generic.List[string]]$E, [System.Collections.Generic.List[string]]$W) {
  # Check balanced math $ signs outside <pre>/<code>
  $txt = [regex]::Replace($html, '<(pre|code|script|style)\b[\s\S]*?</\1>', ' ', 'IgnoreCase')
  if ($txt.Contains('\$')) { $E.Add("$name : contains \$ (write USD instead)") }
  $rest = [regex]::Replace($txt, '\$\$[\s\S]+?\$\$', ' ')
  $dollarCount = ($rest.ToCharArray() | Where-Object { $_ -eq '$' }).Count
  if (($dollarCount % 2) -ne 0) { $E.Add("$name : odd number of $ signs ($dollarCount)") }
  # Check unclosed <div> / <table> / <svg>
  foreach ($tag in @("div", "table", "svg", "details", "ol", "ul")) {
    $opens = [regex]::Matches($html, "<$tag(\s|>)", 'IgnoreCase').Count
    $closes = [regex]::Matches($html, "</$tag>", 'IgnoreCase').Count
    if ($opens -ne $closes) { $E.Add("$name : mismatched <$tag> ($opens open vs $closes close)") }
  }
  # Check inline handlers or <script>
  if ($html -match '<script\b') { $E.Add("$name : <script> not allowed") }
  if ($html -match '\son[a-z]+\s*=') { $E.Add("$name : inline event handler not allowed") }
  # Check img paths
  foreach ($m in [regex]::Matches($html, '<img[^>]+src="([^"]+)"', 'IgnoreCase')) {
    $src = $m.Groups[1].Value
    if ($src.StartsWith("http")) { $E.Add("$name : external image $src") }
    elseif ($src.StartsWith("img/")) {
      if (!(Test-Path (Join-Path $lecDir ($src -replace '/', '\')))) { $E.Add("$name : missing image $src") }
    }
  }
}

$cfg = Read-Utf8 (Join-Path $CONTENT_DIR "subjects.json") | ConvertFrom-Json
$man = [ordered]@{
  built = (Get-Date).ToString("yyyy-MM-ddTHH:mm")
  subjects = New-Object System.Collections.Generic.List[object]
}

$totalErrors = 0

foreach ($s in $cfg.subjects) {
  $ms = [ordered]@{}
  foreach ($p in $s.PSObject.Properties) {
    if ($p.Name -ne "lectures") { $ms[$p.Name] = $p.Value }
  }
  $ms["lectures"] = New-Object System.Collections.Generic.List[object]

  foreach ($lec in $s.lectures) {
    $m = [ordered]@{}
    foreach ($k in @("id", "n", "title", "inExam")) {
      if ($null -ne $lec.PSObject.Properties[$k]) { $m[$k] = $lec.$k }
    }
    $lecDir = Join-Path (Join-Path $CONTENT_DIR $s.id) $lec.id
    $lecJsonPath = Join-Path $lecDir "lecture.json"
    $built = $false

    if (Test-Path $lecJsonPath) {
      $shouldVerify = ($Subject -eq "" -or $Subject -eq $s.id)
      $E = New-Object System.Collections.Generic.List[string]
      $W = New-Object System.Collections.Generic.List[string]
      $L = Read-Utf8 $lecJsonPath | ConvertFrom-Json
      $imgBase = "content/$($s.id)/$($lec.id)/img/"
      $subs = New-Object System.Collections.Generic.List[object]
      $subIds = New-Object System.Collections.Generic.HashSet[string]

      foreach ($sub in $L.sublessons) {
        [void]$subIds.Add([string]$sub.id)
        $fname = if ($sub.PSObject.Properties["file"] -and $sub.file) { $sub.file } else { "$($sub.id).html" }
        $fpath = Join-Path $lecDir $fname
        if (!(Test-Path $fpath)) { $E.Add("missing $fname"); continue }
        $rawHtml = Read-Utf8 $fpath
        if ($shouldVerify) {
          Verify-HtmlFragment $sub.id $rawHtml $lecDir $E $W
          if ($rawHtml -notmatch '<svg|<img') { $W.Add("$($sub.id): no visual (<svg> or <img>)") }
        }
        $html = [regex]::Replace($rawHtml, '(src|href)="img/', "`$1=`"$imgBase").Trim()
        $pagesArr = @()
        if ($sub.PSObject.Properties["pages"] -and $sub.pages) { $pagesArr = @($sub.pages) }
        $subs.Add([ordered]@{ id = [string]$sub.id; title = [string]$sub.title; tier = [string]$sub.tier; pages = $pagesArr; html = $html })
      }

      $cardsPath = Join-Path $lecDir "cards.txt"
      $cards = @(Parse-Cards $cardsPath)
      if ($shouldVerify) {
        foreach ($c in $cards) {
          if (!$subIds.Contains([string]$c["sub"])) { $E.Add("card @sub '$($c['sub'])' unknown") }
        }
      }
      foreach ($c in $cards) {
        foreach ($k in @("q", "a")) {
          if ($c.Contains($k) -and $c[$k]) { $c[$k] = $c[$k] -replace 'src="img/', "src=`"$imgBase" }
        }
      }

      $cheatPath = Join-Path $lecDir "cheatsheet.html"
      $cheat = ""
      if (Test-Path $cheatPath) {
        $rawCheat = Read-Utf8 $cheatPath
        if ($shouldVerify) { Verify-HtmlFragment "cheatsheet" $rawCheat $lecDir $E $W }
        $cheat = ($rawCheat -replace 'src="img/', "src=`"$imgBase").Trim()
      }

      $reviewPath = Join-Path $lecDir "review.html"
      $review = ""
      if (Test-Path $reviewPath) {
        $rawReview = Read-Utf8 $reviewPath
        if ($shouldVerify) { Verify-HtmlFragment "review" $rawReview $lecDir $E $W }
        $review = ($rawReview -replace 'src="img/', "src=`"$imgBase").Trim()
      }

      $qPath = Join-Path $lecDir "questions.txt"
      $questions = @(Parse-Questions $qPath)
      if ($shouldVerify -and $questions.Count -gt 0) {
        $idxCount = @(0,0,0,0,0,0); $nMcq = 0; $longestOk = 0
        $subsWithQs = New-Object System.Collections.Generic.HashSet[string]
        $qi = 0
        foreach ($q in $questions) {
          $qi++
          $tag = "Q$qi($($q['type']) $($q['sub']))"
          if (!$subIds.Contains([string]$q["sub"])) { $E.Add("$tag : unknown sub '$($q['sub'])'") }
          else { [void]$subsWithQs.Add([string]$q["sub"]) }
          if ($q["type"] -eq "mcq") {
            $okIdx = @()
            for ($k = 0; $k -lt $q["options"].Count; $k++) {
              if ($q["options"][$k]["ok"]) { $okIdx += $k }
              if (!$q["options"][$k]["why"]) { $E.Add("$tag : option $k missing '|| why'") }
            }
            if ($okIdx.Count -ne 1) { $E.Add("$tag : needs exactly 1 correct option, got $($okIdx.Count)") }
            if ($okIdx.Count -eq 1 -and $q["options"].Count -eq 4) {
              $nMcq++; $idxCount[$okIdx[0]]++
              $lens = @($q["options"] | ForEach-Object { ([regex]::Replace($_["t"], '<[^>]+>|\$', '')).Length })
              $maxL = ($lens | Measure-Object -Maximum).Maximum
              $maxCnt = ($lens | Where-Object { $_ -eq $maxL }).Count
              if ($lens[$okIdx[0]] -eq $maxL -and $maxCnt -eq 1) { $longestOk++ }
            }
          } elseif ($q["type"] -eq "tf") {
            if ($q["ans"] -eq $false -and !$q.Contains("fix")) { $E.Add("$tag : false TF needs FIX:") }
          } elseif ($q["type"] -eq "code") {
            if (!$q.Contains("code") -or $q["code"] -notmatch '\[\[.+?\]\]') { $E.Add("$tag : code question needs C: lines with at least one [[blank]]") }
          } elseif ($q["type"] -eq "calc") {
            if ($q["parts"].Count -eq 0) { $E.Add("$tag : missing ANS") }
            if (!$q.Contains("steps")) { $E.Add("$tag : missing S:") }
          } elseif ($q["type"] -eq "essay") {
            if ($q["rubric"].Count -lt 2) { $E.Add("$tag : needs >=2 R: points") }
            if (!$q.Contains("model")) { $E.Add("$tag : missing M:") }
          }
          $partLabels = ($q["parts"] | ForEach-Object { $_["label"] }) -join "`n"
          $body = $q["q"] + "`n" + $q["formula"] + "`n" + $partLabels + "`n" + (($q["options"] | ForEach-Object { $_["t"] + " " + $_["why"] }) -join "`n") + "`n" + ($q["rubric"] -join "`n") + "`n" + $q["model"] + "`n" + $q["steps"] + "`n" + $q["e"] + "`n" + $q["fix"]
          Verify-HtmlFragment $tag $body $lecDir $E $W
        }
        foreach ($sidCheck in $subIds) {
          if (!$subsWithQs.Contains($sidCheck)) { $W.Add("$sidCheck : has 0 questions") }
        }
        if ($nMcq -ge 8) {
          $ratio = [math]::Round($longestOk / $nMcq, 2)
          Write-Host "   $($s.id)/$($lec.id): $($questions.Count) Qs ($nMcq 4-opt MCQs, A-D=$($idxCount[0..3] -join '/'), longest-ok=$longestOk/$nMcq=$ratio)"
        }
      }

      foreach ($q in $questions) {
        foreach ($k in @("q", "formula", "model", "steps", "e", "fix")) {
          if ($q.Contains($k) -and $q[$k]) { $q[$k] = $q[$k] -replace 'src="img/', "src=`"$imgBase" }
        }
      }

      if ($shouldVerify) {
        $status = if ($E.Count -eq 0) { "OK" } else { "$($E.Count) ERROR(S)" }
        $warnSuffix = if ($W.Count) { ", $($W.Count) warn(s)" } else { "" }
        Write-Host "== $($s.id)/$($lec.id): $status ($($subs.Count) subs, $($cards.Count) cards, $($questions.Count) qs)$warnSuffix"
        foreach ($err in $E) { Write-Host "  ERROR: $err" -ForegroundColor Red }
        foreach ($wrn in $W) { Write-Host "  warn : $wrn" -ForegroundColor Yellow }
        $totalErrors += $E.Count
      }

      if (!$VerifyOnly) {
        $data = [ordered]@{
          id = $lec.id
          n = $lec.n
          title = if ($L.PSObject.Properties["title"] -and $L.title) { $L.title } else { $lec.title }
          sources = @($lec.sources)
          inExam = if ($null -ne $lec.PSObject.Properties["inExam"]) { [bool]$lec.inExam } else { $true }
          summary = if ($L.PSObject.Properties["summary"] -and $L.summary) { $L.summary } else { "" }
          sublessons = $subs
          cards = $cards
          cheatsheet = $cheat
          review = $review
          questions = $questions
        }
        $key = "$($s.id)/$($lec.id)"
        $jsonData = $data | ConvertTo-Json -Depth 12 -Compress
        $js = "(window.SH_DATA=window.SH_DATA||{})[`"$key`"]=$jsonData;`n"
        $labsPath = Join-Path $lecDir "labs.js"
        if (Test-Path $labsPath) {
          $labsCode = Read-Utf8 $labsPath
          $js += "window.SH_DATA[`"$key`"].labs=(function(){var labs={};`n$labsCode`nreturn labs;})();`n"
        }
        $outFile = Join-Path (Join-Path (Join-Path $ROOT "subjects") $s.id) "$($lec.id).js"
        Write-Utf8 $outFile $js
        $m["built"] = $true
        $m["v"] = Get-Sha1Hex $js 8
        $m["title"] = $data["title"]
        $m["subs"] = @($subs | ForEach-Object { [ordered]@{ id = $_["id"]; title = $_["title"]; tier = $_["tier"] } })
        $m["cards"] = @($cards | ForEach-Object { $_["id"] })
        $m["qs"] = $questions.Count
        $m["rv"] = [bool]($review.Length -gt 0)
        $built = $true
      }
    }

    if (!$built -and !$VerifyOnly) {
      $m["built"] = $false; $m["subs"] = @(); $m["cards"] = @(); $m["qs"] = 0
    }
    $ms["lectures"].Add($m)
  }
  # optional course-level exam plan shown at the top of Full Review
  $frPath = Join-Path (Join-Path $CONTENT_DIR $s.id) "fullreview.html"
  if (Test-Path $frPath) {
    $rawFr = Read-Utf8 $frPath
    if ($Subject -eq "" -or $Subject -eq $s.id) {
      $FE = New-Object System.Collections.Generic.List[string]
      $FW = New-Object System.Collections.Generic.List[string]
      Verify-HtmlFragment "fullreview" $rawFr (Join-Path $CONTENT_DIR $s.id) $FE $FW
      $frStatus = if ($FE.Count -eq 0) { "OK" } else { "$($FE.Count) ERROR(S)" }
      Write-Host "== $($s.id)/fullreview.html: $frStatus"
      foreach ($x in $FE) { Write-Host "   ERROR: $x" -ForegroundColor Red }
      foreach ($x in $FW) { Write-Host "   warn: $x" -ForegroundColor Yellow }
      $totalErrors += $FE.Count
    }
    if (!$VerifyOnly) {
      $frJson = ($rawFr.Trim()) | ConvertTo-Json -Compress
      $frJs = "(window.SH_DATA=window.SH_DATA||{})[`"$($s.id)/_fullreview`"]=$frJson;`n"
      $frDir = Join-Path (Join-Path $ROOT "subjects") $s.id
      if (!(Test-Path $frDir)) { New-Item -ItemType Directory -Path $frDir | Out-Null }
      Write-Utf8 (Join-Path $frDir "_fullreview.js") $frJs
      $ms["fr"] = Get-Sha1Hex $frJs 8
    }
  }
  $man["subjects"].Add($ms)
}

if (!$VerifyOnly) {
  # Compute a combined build version hash from manifest + core assets so CSS/JS/lesson updates all trigger the live update toast
  $assetSig = ""
  foreach ($af in @("assets\styles.css", "assets\core.js", "assets\app.js", "assets\quiz.js", "assets\home.js")) {
    $ap = Join-Path $ROOT $af
    if (Test-Path $ap) { $assetSig += Get-Sha1Hex (Read-Utf8 $ap) 8 }
  }
  $preMan = $man | ConvertTo-Json -Depth 12 -Compress
  $buildV = Get-Sha1Hex ($preMan + $assetSig) 8
  $man["v"] = $buildV
  $manJson = $man | ConvertTo-Json -Depth 12
  Write-Utf8 (Join-Path (Join-Path $ROOT "subjects") "manifest.js") ("window.SH_MANIFEST=" + $manJson + ";`n")
  $verJson = ([ordered]@{ v = $buildV; built = $man["built"] }) | ConvertTo-Json -Compress
  Write-Utf8 (Join-Path (Join-Path $ROOT "subjects") "version.json") ($verJson + "`n")
  # Stamp ?v=<buildV> onto local CSS/JS links in index.html and subject.html to bust browser caches on refresh
  foreach ($hf in @("index.html", "subject.html")) {
    $hp = Join-Path $ROOT $hf
    if (Test-Path $hp) {
      $html = Read-Utf8 $hp
      $html = [regex]::Replace($html, '((?:href|src)="(?:assets|subjects)/[^"?]+)(?:\?v=[^"]*)?"', "`$1?v=$buildV`"")
      Write-Utf8 $hp $html
    }
  }
  Write-Host "`nBuilt subjects, subjects/manifest.js & subjects/version.json (v=$buildV)"
}

if ($totalErrors -gt 0) {
  Write-Host "`nTotal errors: $totalErrors" -ForegroundColor Red
  exit 1
}
Write-Host "`nAll checks passed (0 errors)." -ForegroundColor Green
