import { API_BASE_URL, USE_MOCKED_DATA, getMockedDataUrl } from '../config/api'
import {
	formatActivityData,
	formatAverageSessionsData,
	formatPerformanceData,
	formatUserMainData,
} from '../models/userData'

/**
 * Appelle une URL JSON et signale une erreur lorsque la réponse HTTP échoue.
 *
 * @category Services
 * @param {string} url - URL de la ressource à appeler.
 * @returns {Promise<*>} Réponse JSON décodée.
 */
async function fetchJson(url) {
	// SOUTENANCE · DIAPO 5 [1] : cette fonction évite de répéter fetch et la gestion HTTP.
	// await attend la réponse ; une erreur HTTP empêche d'afficher des données incorrectes.
	const response = await fetch(url)

	// SOUTENANCE · DIAPO 5 : response.ok distingue une réponse HTTP réussie d’une erreur.
	if (!response.ok) {
		throw new Error(`Request failed with status ${response.status}`)
	}

	return response.json()
}

/**
 * Recherche les données de l’utilisateur dans un ensemble de JSON simulés.
 *
 * @category Services
 * @param {Array<Object>} collection - Collection de données simulées.
 * @param {string|number} userId - Identifiant utilisateur provenant de l’URL.
 * @returns {Object} Données simulées correspondant à l’utilisateur.
 */
function selectMockedUserData(collection, userId) {
	// SOUTENANCE · DIAPO 5 [2] : en mode mock, on sélectionne l'utilisateur demandé.
	// userId vient de l'URL (texte) ; Number le convertit pour le comparer aux IDs JSON.
	const userIdAsNumber = Number(userId)
	const selectedData = collection.find(
		(item) => item.id === userIdAsNumber || item.userId === userIdAsNumber
	)

	if (!selectedData) {
		throw new Error(`No mocked data found for user ${userId}`)
	}

	return selectedData
}

/**
 * Récupère les données depuis l’API SportSee ou les fichiers simulés.
 * Les appels HTTP sont centralisés ; les composants React ne manipulent que les données préparées.
 *
 * @category Services
 * @param {string|number} userId - Identifiant de l’utilisateur demandé.
 * @param {string} endpoint - Partie finale de l’URL de l’API.
 * @param {string} mockFileName - Nom du fichier JSON simulé.
 * @returns {Promise<Object>} Données brutes renvoyées par la source.
 */
async function getSportSeeResource(userId, endpoint, mockFileName) {
	// SOUTENANCE · DIAPOS 5 ET 10 [3] : point d'entrée commun API / mocks.
	// Quel que soit le mode, les fonctions métier reçoivent le même type d'objet brut.
	// En mode démonstration hors backend : chargement des données mockées.
	if (USE_MOCKED_DATA) {
		const mockedCollection = await fetchJson(getMockedDataUrl(mockFileName))
		return selectMockedUserData(mockedCollection, userId)
	}

	// En mode API : appel du backend (ex. /user/12/activity).
	const response = await fetchJson(`${API_BASE_URL}/user/${userId}${endpoint}`)
	// L’API enveloppe les données dans « data » ; on renvoie uniquement ce contenu.
	return response.data
}

/**
 * Récupère et prépare le profil et le score de l’utilisateur.
 *
 * @category Services
 * @param {string|number} userId - Identifiant de l’utilisateur demandé.
 * @returns {Promise<Object>} Données principales normalisées.
 */
export async function getUserMainData(userId) {
	// SOUTENANCE · DIAPO 4 [4] : chaque fonction publique renvoie des données FORMATÉES.
	// Les graphiques ne connaissent donc ni les endpoints ni le format brut du backend.
	const data = await getSportSeeResource(userId, '', 'user-main-data.json')
	return formatUserMainData(data)
}

/**
 * Récupère et prépare les séances d’activité quotidienne.
 *
 * @category Services
 * @param {string|number} userId - Identifiant de l’utilisateur demandé.
 * @returns {Promise<Object>} Données d’activité préparées.
 */
export async function getUserActivity(userId) {
	const data = await getSportSeeResource(userId, '/activity', 'user-activity.json')
	return formatActivityData(data)
}

/**
 * Récupère et prépare les durées moyennes des sessions.
 *
 * @category Services
 * @param {string|number} userId - Identifiant de l’utilisateur demandé.
 * @returns {Promise<Object>} Données des sessions moyennes préparées.
 */
export async function getUserAverageSessions(userId) {
	const data = await getSportSeeResource(
		userId,
		'/average-sessions',
		'user-average-sessions.json'
	)
	return formatAverageSessionsData(data)
}

/**
 * Récupère et prépare les performances pour le radar.
 *
 * @category Services
 * @param {string|number} userId - Identifiant de l’utilisateur demandé.
 * @returns {Promise<Object>} Données de performance préparées.
 */
export async function getUserPerformance(userId) {
	const data = await getSportSeeResource(userId, '/performance', 'user-performance.json')
	return formatPerformanceData(data)
}
