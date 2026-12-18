import { useEffect, useState } from 'react'
import SportSeeApi from '../services/sportSeeApi'

/**
 * Charge les données normalisées du tableau de bord.
 * Le modèle SportSeeApi gère les requêtes et la préparation des données.
 *
 * @category Hooks personnalisés
 * @param {string|number} userId - Identifiant utilisateur provenant de l'URL.
 * @returns {{isLoading: boolean, error: Error|null, data: Object|null}} État du tableau de bord.
 */
export function useSportSeeData(userId) {
	const [data, setData] = useState(null)
	const [isLoading, setIsLoading] = useState(true)
	const [error, setError] = useState(null)

	useEffect(() => {
		let ignore = false
		const sportSeeApi = new SportSeeApi(userId)

		async function loadDashboardData() {
			setIsLoading(true)
			setError(null)

			try {
				const [user, activity, averageSessions, performance] = await Promise.all([
					sportSeeApi.getUserMainData(),
					sportSeeApi.getUserActivity(),
					sportSeeApi.getUserAverageSessions(),
					sportSeeApi.getUserPerformance(),
				])

				if (!ignore) {
					setData({ user, activity, averageSessions, performance })
				}
			} catch (requestError) {
				if (!ignore) {
					setError(requestError)
				}
			} finally {
				if (!ignore) {
					setIsLoading(false)
				}
			}
		}

		loadDashboardData()

		// Ignore les résultats devenus obsolètes après un changement de profil.
		return () => {
			ignore = true
		}
	}, [userId])

	return { data, isLoading, error }
}
