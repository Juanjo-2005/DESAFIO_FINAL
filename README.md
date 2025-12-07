<!-- #cSpell:disable - Pa' la ortografía -->
# Batalla Final - Pikachu vs Groudon Primigenio

Este repositorio contiene una simulación simple en JavaScript (ES6+) del desafío: "Batalla de Leyendas".

Archivos:
- `batallaFinal.js` : archivo principal con la simulación de 5 turnos. Incluye:
  - Objetos `pikachu` y `groudon`.
  - Función `atacar(atacante, defensor, ataque)` que aplica daño (y reduce 40% si la habilidad "Tierra del Fin" aplica).
  - Selección aleatoria de ataques para ambos combatientes.
  - Demostración de `.filter()`, `.find()` y `.sort()`.

Cómo ejecutar (Windows PowerShell):

```powershell
node "c:\Users\Usuario\Downloads\Dev\DESAFIO_FINAL\batallaFinal.js"
```

Salida de ejemplo (captura de consola de una ejecución):

---
Comienza la batalla:
Pikachu vs Groudon Primigenio

--- Demostracion de metodos ES6 ---
Ataques electricos (filter): [ 'Impactrueno', 'Trueno' ]
Ataques ordenados por dano (sort): [ 'Trueno(100)', 'Impactrueno(40)', 'Placaje(20)' ]
Find buscando "Trueno": Trueno
----------------------------------

Turno 1 - Ataque de Pikachu...
Pikachu usó Placaje.
Daño final aplicado: 20
Salud restante de Groudon Primigenio: 999980

Contraataque de Groudon Primigenio...
Groudon Primigenio usó Rugido de Magma.
Daño final aplicado: 2
Salud restante de Pikachu: 98

Estado al final del turno 1: Pikachu 98%, Groudon 999980 HP
...
Groudon sigue de pie
---

Notas:
- Los valores de daño y salud están escalados para mantener una simulaciÃ³n breve de 5 turnos.
- Si deseas, puedo:
  - Ajustar equilibrio (daÃ±os/escala).
  - Hacer la selecciÃ³n de ataques completamente aleatoria o basada en estrategia.
  - Añadir logs en un archivo para la entrega.

