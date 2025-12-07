// #cSpell:disable - Pa' la ortografía
// Battle simulation: Pikachu ⚡ vs Groudon Primigenio 🌋
// File: batallaFinal.js

const pikachu = {
	name: 'Pikachu',
	tipo: 'Electrico',
	level: 50,
	health: 100, // percentage
	ataques: [
		{ nombre: 'Impactrueno', danio: 40, tipo: 'Electrico' },
		{ nombre: 'Trueno', danio: 100, tipo: 'Electrico' },
		{ nombre: 'Placaje', danio: 20, tipo: 'Normal' }
	]
};

const groudon = {
	name: 'Groudon Primigenio',
	tipo: 'Tierra/Fuego',
	health: 1000000,
	habilidad: 'Tierra del Fin', // reduce electric damage by 40%
	ataques: [
		{ nombre: 'Terremoto', danio: 25000, tipo: 'Tierra' },
		{ nombre: 'Lanzallamas', danio: 15000, tipo: 'Fuego' },
		{ nombre: 'Rugido de Magma', danio: 20000, tipo: 'Fuego' }
	]
};

function atacar(atacante, defensor, ataque) {
	let danioFinal = ataque.danio;

	if (ataque.tipo === 'Electrico' && defensor.habilidad === 'Tierra del Fin') {
		danioFinal *= 0.6; // reduce 40%
	}

	// Aplicar daño
	defensor.health = Math.max(0, Math.round(defensor.health - danioFinal));

	console.log(`${atacante.name || atacante.nombre} usó ${ataque.nombre}.`);
	console.log(`Daño final aplicado: ${Math.round(danioFinal)}`);
	console.log(`Salud restante de ${defensor.name || defensor.nombre}: ${defensor.health}`);
	console.log('');
}

// Seleccion aleatoria de ataque
function selecionarAtaqueAleatorio(pokemon) {
	const idx = Math.floor(Math.random() * pokemon.ataques.length);
	return pokemon.ataques[idx];
}

// Demostrar uso de filter, find y sort
function demostrarMetodos(pokemon) {
	console.log('--- Demostracion de metodos ES6 ---');
	const electricos = pokemon.ataques.filter(a => a.tipo === 'Electrico');
	console.log('Ataques electricos (filter):', electricos.map(a => a.nombre));

	const ordenados = pokemon.ataques.slice().sort((a, b) => b.danio - a.danio);
	console.log('Ataques ordenados por dano (sort):', ordenados.map(a => `${a.nombre}(${a.danio})`));

	const trueno = pokemon.ataques.find(a => a.nombre === 'Trueno');
	console.log('Find buscando "Trueno":', trueno ? trueno.nombre : 'no encontrado');
	console.log('----------------------------------');
	console.log('');
}

// Simular 5 turnos con contraataques de Groudon
function simularBatalla(turnos = 5) {
	console.log('Comienza la batalla:');
	console.log(`${pikachu.name} vs ${groudon.name}`);
	console.log('');

	demostrarMetodos(pikachu);

	for (let turno = 1; turno <= turnos; turno++) {
		if (groudon.health <= 0 || pikachu.health <= 0) break;

		console.log(`Turno ${turno} - Ataque de ${pikachu.name}...`);
		const ataquePika = selecionarAtaqueAleatorio(pikachu);
		atacar(pikachu, groudon, ataquePika);

		if (groudon.health <= 0) {
			console.log('¡Victoria! Groudon ha sido derrotado.');
			return;
		}

		console.log(`Contraataque de ${groudon.name}...`);
		const ataqueG = selecionarAtaqueAleatorio(groudon);
		// Escalar dano de Groudon para porcentaje de Pikachu
		const escala = 100 / 1000000; // escala simple
		const ataqueGscalado = { ...ataqueG, danio: Math.max(1, Math.round(ataqueG.danio * escala)) };
		atacar(groudon, pikachu, ataqueGscalado);

		if (pikachu.health <= 0) {
			console.log('Pikachu ha sido derrotado. Groudon gana la batalla.');
			return;
		}

		console.log(`Estado al final del turno ${turno}: Pikachu ${pikachu.health}%, Groudon ${groudon.health} HP`);
		console.log('');
	}

	if (groudon.health > 0 && pikachu.health > 0) {
		console.log('Groudon sigue de pie');
	} else if (groudon.health <= 0) {
		console.log('¡Victoria! Groudon ha sido derrotado.');
	} else if (pikachu.health <= 0) {
		console.log('Pikachu ha caido. Groudon sigue de pie');
	}
}

simularBatalla(5);

