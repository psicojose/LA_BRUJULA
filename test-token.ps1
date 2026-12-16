$token = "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"
$response = Invoke-RestMethod -Uri "https://api.github.com/user" -Headers @{Authorization = "Bearer $token"} -Method Get
$response.login
$response.name