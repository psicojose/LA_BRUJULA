$token = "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"
$response = Invoke-RestMethod -Uri "https://api.github.com/user" -Headers @{Authorization = "Bearer $token"} -Method Get
$response.login
$response.name