/**
 * Normalise les données principales afin que le score ait toujours le même nom.
 * Selon l’utilisateur, l’API peut fournir `score` ou `todayScore`.
 *
 * @category Modèles
 * @param {Object} data - Données utilisateur brutes de l’API ou des fichiers simulés.
 * @returns {{id: number, userInfos: Object, score: number, keyData: Object}} Données utilisateur normalisées.
 */
export function formatUserMainData(data) {
	// SOUTENANCE · DIAPO 7 [1] : le backend fournit todayScore pour certains profils
	// et score pour d'autres ; ici on crée toujours la propriété normalisée « score ».
	return {
		id: data.id,
		userInfos: data.userInfos,
		// SOUTENANCE · DIAPO 7 [2] : ?? retient la première valeur non nulle/indéfinie.
		// Exemple : utilisateur 12 → 0,12 ; utilisateur 18 → 0,30 ; sinon 0.
		// Contrairement à ||, le nombre 0 est conservé s'il est présent.
		score: data.todayScore ?? data.score ?? 0,
		keyData: data.keyData,
	}
}

/**
 * Prépare les séances d’activité quotidienne pour l’histogramme.
 *
 * @category Modèles
 * @param {Object} data - Données d’activité brutes.
 * @returns {{userId: number, sessions: Array<Object>}} Données d’activité préparées.
 */
export function formatActivityData(data) {
	// SOUTENANCE · DIAPO 9 [3] : on conserve les champs day, kilogram et calories
	// et on ajoute un index (1 à 7) sans muter les sessions fournies par l'API.
	return {
		userId: data.userId,
		sessions: data.sessions.map((session, index) => ({
			...session,
			index: index + 1,
		})),
	}
}

/**
 * Prépare les durées moyennes des sessions pour le graphique en courbe.
 *
 * @category Modèles
 * @param {Object} data - Données brutes des sessions moyennes.
 * @returns {{userId: number, sessions: Array<Object>}} Données des sessions moyennes préparées.
 */
export function formatAverageSessionsData(data) {
	return {
		userId: data.userId,
		sessions: data.sessions,
	}
}

/**
 * Conserve une structure stable des performances pour le graphique radar.
 *
 * @category Modèles
 * @param {Object} data - Données de performance brutes.
 * @returns {{userId: number, kind: Object, data: Array<Object>}} Données de performance préparées.
 */
export function formatPerformanceData(data) {
	// SOUTENANCE · DIAPO 8 [4] : les valeurs de performance gardent leur structure
	// {kind, value} et le dictionnaire kind, utilisés par le diagramme radar.
	return {
		userId: data.userId,
		kind: data.kind,
		data: data.data,
	}
}
