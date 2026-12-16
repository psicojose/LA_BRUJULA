$token = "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"
$response = Invoke-RestMethod -Uri "https://api.github.com/user" -Headers @{Authorization = "Bearer $token"} -Method Get
$response.login
$response.name