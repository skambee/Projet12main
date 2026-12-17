import { useEffect, useState } from 'react'
import {
	getUserActivity,
	getUserAverageSessions,
	getUserMainData,
	getUserPerformance,
} from '../services/sportSeeApi'

/**
 * Charge les données nécessaires au tableau de bord du profil.
 * Les requêtes et le formatage sont délégués au service SportSee.
 *
 * @category Hooks personnalisés
 * @param {string|number} userId - Identifiant utilisateur provenant de l’URL.
 * @returns {{isLoading: boolean, error: Error|null, data: Object|null}} État du tableau de bord.
 */
export function useSportSeeData(userId) {
	// SOUTENANCE · DIAPO 6 [1] : le hook centralise les données et les trois états du dashboard.
	// data = informations prêtes pour React ; isLoading = attente ; error = échec.
	const [data, setData] = useState(null)
	const [isLoading, setIsLoading] = useState(true)
	const [error, setError] = useState(null)

	// SOUTENANCE · DIAPO 6 [2] : useEffect recharge les données au montage
	// puis à chaque changement de userId (ex. profil 12 vers profil 18).
	useEffect(() => {
		let ignore = false

		async function loadDashboardData() {
			setIsLoading(true)
			setError(null)

			try {
				// SOUTENANCE · DIAPO 6 [3] : les quatre requêtes partent en parallèle.
				// Promise.all attend les quatre résultats ; si l'une échoue, on passe au catch.
				const [user, activity, averageSessions, performance] = await Promise.all([
					getUserMainData(userId),
					getUserActivity(userId),
					getUserAverageSessions(userId),
					getUserPerformance(userId),
				])

				// On n'applique le résultat que si cet effet est toujours actif.
				if (!ignore) {
					setData({ user, activity, averageSessions, performance })
				}
			} catch (requestError) {
				if (!ignore) {
					setError(requestError)
				}
			} finally {
				// Le chargement se termine, que la requête ait réussi ou échoué.
				if (!ignore) {
					setIsLoading(false)
				}
			}
		}

		loadDashboardData()

		// SOUTENANCE · DIAPO 6 [4] : nettoyage lors d'un changement de profil.
		// ignore bloque la mise à jour depuis une ancienne requête ; il n'annule PAS fetch.
		return () => {
			ignore = true
		}
	}, [userId])

	return { data, isLoading, error }
}
