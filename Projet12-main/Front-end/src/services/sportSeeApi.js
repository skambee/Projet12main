import { API_BASE_URL, USE_MOCKED_DATA, getMockedDataUrl } from '../config/api'

/**
 * Modèle de données SportSee associé à un utilisateur.
 * Centralise les requêtes vers l'API ou les fichiers JSON simulés et normalise
 * les quatre ressources dans un format commun utilisable par le tableau de bord.
 *
 * @category Modèles
 */
class SportSeeApi {
	/**
	 * @param {string|number} userId - Identifiant de l'utilisateur.
	 * @param {Object} [options] - Configuration facultative de la source.
	 * @param {string} [options.apiBaseUrl] - Adresse de base de l'API.
	 * @param {boolean} [options.useMockedData] - Active les données simulées.
	 */
	constructor(userId, { apiBaseUrl = API_BASE_URL, useMockedData = USE_MOCKED_DATA } = {}) {
		this.userId = Number(userId)
		this.apiBaseUrl = apiBaseUrl.replace(/\/$/, '')
		this.useMockedData = useMockedData
	}

	/**
	 * Charge une ressource JSON et vérifie le statut de la réponse HTTP.
	 *
	 * @private
	 * @param {string} url - URL de la ressource.
	 * @returns {Promise<*>} Réponse JSON décodée.
	 */
	async fetchJson(url) {
		const response = await fetch(url)

		if (!response.ok) {
			throw new Error(`Request failed with status ${response.status}`)
		}

		return response.json()
	}

	/**
	 * Récupère les données brutes de l'utilisateur auprès de la source configurée.
	 *
	 * @private
	 * @param {string} endpoint - Partie finale de l'URL de l'API.
	 * @param {string} mockFileName - Nom du fichier JSON simulé.
	 * @returns {Promise<Object>} Données brutes de l'utilisateur.
	 */
	async getResource(endpoint, mockFileName) {
		if (this.useMockedData) {
			const collection = await this.fetchJson(getMockedDataUrl(mockFileName))
			const data = collection.find(
				(item) => item.id === this.userId || item.userId === this.userId
			)

			if (!data) {
				throw new Error(`No mocked data found for user ${this.userId}`)
			}

			return data
		}

		const response = await this.fetchJson(
			`${this.apiBaseUrl}/user/${this.userId}${endpoint}`
		)

		return response.data
	}

	/**
	 * Normalise le profil, les données nutritionnelles et le score journalier.
	 *
	 * @returns {Promise<{id: number, userInfos: Object, score: number, keyData: Object}>}
	 * Données principales normalisées.
	 */
	async getUserMainData() {
		const data = await this.getResource('', 'user-main-data.json')

		return {
			id: data.id,
			userInfos: data.userInfos,
			// L'API peut fournir todayScore ou score selon l'utilisateur.
			score: data.todayScore ?? data.score ?? 0,
			keyData: data.keyData,
		}
	}

	/**
	 * Prépare les séances d'activité quotidienne pour l'histogramme.
	 *
	 * @returns {Promise<{userId: number, sessions: Array<Object>}>} Données d'activité.
	 */
	async getUserActivity() {
		const data = await this.getResource('/activity', 'user-activity.json')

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
	 * @returns {Promise<{userId: number, sessions: Array<Object>}>} Durées moyennes.
	 */
	async getUserAverageSessions() {
		const data = await this.getResource('/average-sessions', 'user-average-sessions.json')

		return {
			userId: data.userId,
			sessions: data.sessions,
		}
	}

	/**
	 * Prépare les valeurs et catégories de performance pour le graphique radar.
	 *
	 * @returns {Promise<{userId: number, kind: Object, data: Array<Object>}>} Performances.
	 */
	async getUserPerformance() {
		const data = await this.getResource('/performance', 'user-performance.json')

		return {
			userId: data.userId,
			kind: data.kind,
			data: data.data,
		}
	}
}

export default SportSeeApi
