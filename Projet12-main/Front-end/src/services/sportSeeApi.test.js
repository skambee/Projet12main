import SportSeeApi from './sportSeeApi'
import mainData from '../../public/mocked-data/user-main-data.json'
import activityData from '../../public/mocked-data/user-activity.json'
import averageSessionsData from '../../public/mocked-data/user-average-sessions.json'
import performanceData from '../../public/mocked-data/user-performance.json'

const resources = [
	['', 'user-main-data.json', mainData],
	['/activity', 'user-activity.json', activityData],
	['/average-sessions', 'user-average-sessions.json', averageSessionsData],
	['/performance', 'user-performance.json', performanceData],
]

const apiBaseUrl = 'http://localhost:3000'
const originalFetch = global.fetch
const jsonResponse = (data) => Promise.resolve({ ok: true, json: async () => data })

function getDashboardData(model) {
	return Promise.all([
		model.getUserMainData(),
		model.getUserActivity(),
		model.getUserAverageSessions(),
		model.getUserPerformance(),
	])
}

afterEach(() => {
	global.fetch = originalFetch
})

describe('SportSeeApi', () => {
	test.each([[12, 0.12], [18, 0.3]])(
		'normalise les quatre ressources du profil %i de manière identique dans les deux modes',
		async (userId, score) => {
			const rawActivity = activityData.find((item) => item.userId === userId)
			const originalSessions = JSON.parse(JSON.stringify(rawActivity.sessions))

			global.fetch = jest.fn((url) => {
				const resource = resources.find(([endpoint]) => url === `${apiBaseUrl}/user/${userId}${endpoint}`)
				const data = resource[2].find((item) => item.id === userId || item.userId === userId)
				return jsonResponse({ data })
			})
			const apiModel = new SportSeeApi(String(userId), { apiBaseUrl, useMockedData: false })
			const apiResults = await getDashboardData(apiModel)

			expect(global.fetch).toHaveBeenCalledTimes(4)
			for (const [endpoint] of resources) {
				expect(global.fetch).toHaveBeenCalledWith(`${apiBaseUrl}/user/${userId}${endpoint}`)
			}

			global.fetch = jest.fn((url) => {
				const resource = resources.find(([, filename]) => url.endsWith(`/mocked-data/${filename}`))
				return jsonResponse(resource[2])
			})
			const mockModel = new SportSeeApi(userId, { useMockedData: true })
			const mockResults = await getDashboardData(mockModel)

			expect(global.fetch).toHaveBeenCalledTimes(4)
			expect(mockResults).toEqual(apiResults)

			const [user, activity, averageSessions, performance] = mockResults
			expect(user).toEqual({
				id: userId,
				userInfos: mainData.find((item) => item.id === userId).userInfos,
				score,
				keyData: mainData.find((item) => item.id === userId).keyData,
			})
			expect(activity).toEqual({
				userId,
				sessions: originalSessions.map((session, index) => ({ ...session, index: index + 1 })),
			})
			expect(rawActivity.sessions).toEqual(originalSessions)
			expect(averageSessions).toEqual(averageSessionsData.find((item) => item.userId === userId))
			expect(performance).toEqual(performanceData.find((item) => item.userId === userId))
		}
	)

	test.each([[0, 0.5], [undefined, undefined]])(
		'conserve un score de zéro ou utilise zéro si aucun score ne figure dans les données',
		async (todayScore, score) => {
			global.fetch = jest.fn(() => jsonResponse({ data: { id: 12, todayScore, score } }))
			const model = new SportSeeApi(12, { useMockedData: false })
			expect((await model.getUserMainData()).score).toBe(0)
		}
	)

	test('propage les erreurs HTTP', async () => {
		global.fetch = jest.fn(async () => ({ ok: false, status: 404 }))
		const model = new SportSeeApi(999, { useMockedData: false })
		await expect(model.getUserMainData()).rejects.toThrow('404')
	})

	test('signale un utilisateur inexistant en mode simulé', async () => {
		global.fetch = jest.fn(() => jsonResponse(mainData))
		const model = new SportSeeApi(999, { useMockedData: true })
		await expect(model.getUserMainData()).rejects.toThrow('999')
	})

	test('propage les erreurs réseau', async () => {
		global.fetch = jest.fn().mockRejectedValue(new Error('Network error'))
		const model = new SportSeeApi(12, { useMockedData: false })
		await expect(model.getUserActivity()).rejects.toThrow('Network error')
	})
})
