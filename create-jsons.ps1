$dst = 'C:\Users\JOSANO~1\brujula-teen\content\cards'

# ECONOMIA
$econTitles = @(
    'El dinero es tiempo',
    'Pagate a ti primero',
    'Necesito o quiero',
    'Ojo al anzuelo',
    'El dinero da opciones',
    'Interes compuesto',
    'Ganatelo',
    'Invierte en ti',
    'Para los demas'
)
for ($i=0; $i -lt $econTitles.Count; $i++) {
    $num = ($i+1).ToString('000')
    $json = @{
        title = $econTitles[$i]
        text = "Contenido para: $($econTitles[$i]). Edita este texto en content/cards/economia-$num/data.json"
        source = 'Tu fuente aqui'
        order = $i+1
    } | ConvertTo-Json -Depth 3
    Set-Content -Path (Join-Path $dst "economia-$num\data.json") -Value $json -Encoding UTF8
}

# FAMILIA
$familiaTitles = @(
    'Tu papel',
    'Palabras',
    'Equipo',
    'Esperar al enfadarte',
    'Elegir y confiar',
    'Amigo de verdad',
    'Escuchar',
    'Dar y agradecer',
    'Entender antes de juzgar'
)
for ($i=0; $i -lt $familiaTitles.Count; $i++) {
    $num = ($i+1).ToString('000')
    $json = @{
        title = $familiaTitles[$i]
        text = "Contenido para: $($familiaTitles[$i]). Edita este texto en content/cards/familia-$num/data.json"
        source = 'Tu fuente aqui'
        order = $i+1
    } | ConvertTo-Json -Depth 3
    Set-Content -Path (Join-Path $dst "familia-$num\data.json") -Value $json -Encoding UTF8
}

# MOTIVACION
$motivacionTitles = @(
    'Orden personal',
    'No compararse',
    'Mentores',
    'Referentes',
    'Habitos',
    'Distracciones',
    'Compromiso',
    'El obstaculo es el camino',
    'Lo que depende de ti',
    'Gratitud',
    'El tiempo'
)
for ($i=0; $i -lt $motivacionTitles.Count; $i++) {
    $num = ($i+1).ToString('000')
    $json = @{
        title = $motivacionTitles[$i]
        text = "Contenido para: $($motivacionTitles[$i]). Edita este texto en content/cards/motivacion-$num/data.json"
        source = 'Tu fuente aqui'
        order = $i+1
    } | ConvertTo-Json -Depth 3
    Set-Content -Path (Join-Path $dst "motivacion-$num\data.json") -Value $json -Encoding UTF8
}

# ESTUDIOS
$estudiosTitles = @(
    'Tareas pequenas',
    'Pomodoro',
    'Movil fuera de la mesa',
    'Empezar es lo dificil',
    'Lo que mas pereza da primero',
    'Hora y sitio',
    'Una cosa cada vez',
    'Dormir',
    'Mejor hecho que perfecto'
)
for ($i=0; $i -lt $estudiosTitles.Count; $i++) {
    $num = ($i+1).ToString('000')
    $json = @{
        title = $estudiosTitles[$i]
        text = "Contenido para: $($estudiosTitles[$i]). Edita este texto en content/cards/estudios-$num/data.json"
        source = 'Tu fuente aqui'
        order = $i+1
    } | ConvertTo-Json -Depth 3
    Set-Content -Path (Join-Path $dst "estudios-$num\data.json") -Value $json -Encoding UTF8
}

Write-Host "¡38 data.json creados!"