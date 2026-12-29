$ErrorActionPreference = 'Stop'
$root = if ($env:LARAGON_ROOT) { $env:LARAGON_ROOT } else { 'C:\laragon' }
$version = (Select-String -LiteralPath "$root\usr\laragon.ini" -Pattern '^Version=redis-[\w.-]+$' | Select-Object -First 1).Line.Split('=')[1]
$bin = "$root\bin\redis\$version"
$exe = "$bin\redis-server.exe"
$data = "$root\data\nivora-redis"
$listener = Get-NetTCPConnection -LocalPort 6380 -State Listen -ErrorAction SilentlyContinue
if (!$listener) {
    New-Item -ItemType Directory -Force -Path $data | Out-Null
    Start-Process -FilePath $exe -WorkingDirectory $bin -WindowStyle Hidden -ArgumentList ('redis.conf --bind 127.0.0.1 --port 6380 --dir "' + $data + '"')
    Start-Sleep -Seconds 2
    $listener = Get-NetTCPConnection -LocalPort 6380 -State Listen
}
if ((Get-Process -Id $listener.OwningProcess).Path -ne $exe) { throw 'Another application owns port 6380' }
& "$bin\redis-cli.exe" -p 6380 ping
if ($LASTEXITCODE) {throw 'Redis did not respond'}
