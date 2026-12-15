$src = 'C:\Users\José Anonio\Desktop\LA BRUJULA'
$dst = 'C:\Users\José Anonio\brujula-teen\content\cards'

function Copy-Category($category, $files, $prefix) {
    for ($i=0; $i -lt $files.Count; $i++) {
        $num = ($i+1).ToString('000')
        $srcFile = Join-Path (Join-Path $src $category) $files[$i]
        $dstDir = Join-Path $dst "$prefix-$num"
        $dstFile = Join-Path $dstDir 'image.jpg'
        
        if (Test-Path $srcFile) {
            Copy-Item $srcFile $dstFile -Force
            # Extract title from filename (remove prefix)
            $title = $files[$i] -replace "^$prefix \d+ ", '' -replace '\.jpg$', ''
            $json = @{
                title = $title
                text = "Contenido para: $title. Edita este texto en content/cards/$prefix-$num/data.json"
                source = 'Tu fuente aqui'
                order = $i+1
            } | ConvertTo-Json -Depth 3
            Set-Content -Path (Join-Path $dstDir 'data.json') -Value $json -Encoding UTF8
            Write-Host "Copiado: $prefix-$num - $title"
        } else {
            Write-Warning "No encontrado: $srcFile"
        }
    }
}

# ECONOMIA
$econFiles = @(
    'Dinero 01 El dinero es tiempo.jpg',
    'Dinero 02 Pagate a ti primero.jpg',
    'Dinero 03 Necesito o quiero.jpg',
    'Dinero 04 Ojo al anzuelo.jpg',
    'Dinero 05 El dinero da opciones.jpg',
    'Dinero 06 Interes compuesto.jpg',
    'Dinero 07 Ganatelo.jpg',
    'Dinero 08 Invierte en ti.jpg',
    'Dinero 09 Para los demas.jpg'
)
Copy-Category 'economia' $econFiles 'economia'

# FAMILIA Y AMIGOS
$familiaFiles = @(
    'Familia y amigos 01 Tu papel.jpg',
    'Familia y amigos 02 Palabras.jpg',
    'Familia y amigos 03 Equipo.jpg',
    'Familia y amigos 04 Esperar al enfadarte.jpg',
    'Familia y amigos 05 Elegir y confiar.jpg',
    'Familia y amigos 06 Amigo de verdad.jpg',
    'Familia y amigos 07 Escuchar.jpg',
    'Familia y amigos 08 Dar y agradecer.jpg',
    'Familia y amigos 09 Entender antes de juzgar.jpg'
)
Copy-Category 'familia y amigos' $familiaFiles 'familia'

# MOTIVACION
$motivacionFiles = @(
    'Motivacion y estudios 01 Orden personal.jpg',
    'Motivacion y estudios 02 No compararse.jpg',
    'Motivacion y estudios 03 Mentores.jpg',
    'Motivacion y estudios 04 Referentes.jpg',
    'Motivacion y estudios 05 Habitos.jpg',
    'Motivacion y estudios 06 Distracciones.jpg',
    'Motivacion y estudios 07 Compromiso.jpg',
    'Motivacion y estudios 08 El obstaculo es el camino.jpg',
    'Motivacion y estudios 09 Lo que depende de ti.jpg',
    'Motivacion y estudios 10 Gratitud.jpg',
    'Motivacion y estudios 11 El tiempo.jpg'
)
Copy-Category 'motivacion' $motivacionFiles 'motivacion'

# ESTUDIOS
$estudiosFiles = @(
    'Organizacion 01 Tareas pequenas.jpg',
    'Organizacion 02 Pomodoro.jpg',
    'Organizacion 03 Movil fuera de la mesa.jpg',
    'Organizacion 04 Empezar es lo dificil.jpg',
    'Organizacion 05 Lo que mas pereza da primero.jpg',
    'Organizacion 06 Hora y sitio.jpg',
    'Organizacion 07 Una cosa cada vez.jpg',
    'Organizacion 08 Dormir.jpg',
    'Organizacion 09 Mejor hecho que perfecto.jpg'
)
Copy-Category 'organizacion y estudis' $estudiosFiles 'estudios'

Write-Host "¡Todas las tarjetas copiadas!"