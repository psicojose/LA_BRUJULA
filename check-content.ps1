try {
    $r = Invoke-WebRequest -Uri 'https://la-brujula.especialistajose96.workers.dev/content.json' -Method Get -ErrorAction Stop
    Write-Host "Status: $($r.StatusCode)"
    Write-Host "Content-Type: $($r.Headers['Content-Type'])"
    $body = $r.Content
    if ($body.Length -gt 200) { $body = $body.Substring(0, 200) }
    Write-Host "Body (first 200): $body"
} catch {
    Write-Host "Error: $($_.Exception.Message)"
    if ($_.Exception.Response) {
        Write-Host "Response Status: $($_.Exception.Response.StatusCode)"
        $sr = New-Object System.IO.StreamReader($_.Exception.Response.GetResponseStream())
        $body = $sr.ReadToEnd()
        if ($body.Length -gt 500) { $body = $body.Substring(0, 500) }
        Write-Host "Response Body: $body"
    }
}