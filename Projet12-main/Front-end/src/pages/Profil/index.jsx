import { useParams } from 'react-router-dom'

import { useSportSeeData } from '../../hooks/useSportSeeData'
import Card from '../../components/Card'
import ChartsCard from '../../components/ChartsCard'
import ChartActivity from '../../components/ChartActivity'
import ChartAverageSessions from '../../components/ChartAverageSessions'
import ChartGoal from '../../components/ChartGoal'
import ChartPerformance from '../../components/ChartPerformance'

import energy from '../../assets/energy.svg'
import chicken from '../../assets/chicken.svg'
import apple from '../../assets/apple.svg'
import cheeseburger from '../../assets/cheeseburger.svg'

import './style.scss'

/**
 * Affiche la page Profil.
 *
 * @category Pages
 * @component
 * @returns { React.Component } Un composant React.
 */
function Profil() {
	document.title = 'Profil - SportSee'

	// SOUTENANCE · DIAPOS 3 ET 12 [1] : React Router lit l'ID dans l'URL.
	// Le hook récupère ensuite toutes les données associées à cet utilisateur.
	const { userId } = useParams()
	const { data, isLoading, error } = useSportSeeData(userId)

	// SOUTENANCE · DIAPO 11 [2] : l'utilisateur voit un état de chargement.
	if (isLoading) {
		return (
			<section className="profil-wrapper">
				<h2 className="center">Chargement...</h2>
			</section>
		)
	}

	// SOUTENANCE · DIAPO 11 [3] : en cas d'échec, on affiche un message
	// plutôt qu'un écran cassé ou des graphiques avec des données manquantes.
	if (error || !data) {
		return (
			<section className="profil-wrapper">
				<h2 className="center">Une erreur est survenue !</h2>
			</section>
		)
	}

	// SOUTENANCE · DIAPO 4 [4] : les données sont déjà normalisées.
	// Cette page ne fait aucun fetch : elle transmet des props aux composants.
	const { user, activity, averageSessions, performance } = data

	return (
		<section className="profil-wrapper">
			<div className="profil">
				<h2 className="profil-title">
					Bonjour{' '}
					<span className="profil-firstName">{user.userInfos.firstName}</span>
				</h2>
				<p className="profil-subtitle">
					Félicitations ! Vous avez explosé vos objectifs hier 👏
				</p>
				{/* SOUTENANCE · DIAPO 3 [5] : quatre graphiques + quatre cartes nutrition. */}
				<div className="dashboard">
					<div className="dashboard-charts-wrapper">
						<div className="activity-charts">
							<ChartActivity data={activity.sessions} />
						</div>
						<div className="small-card-wrapper">
							<ChartsCard
								className="average-sessions"
								content={
									<ChartAverageSessions data={averageSessions.sessions} />
								}
							/>
							<ChartsCard
								className="performance"
								content={<ChartPerformance data={performance} />}
							/>
							<ChartsCard
								className="score"
								content={<ChartGoal data={user} />}
							/>
						</div>
					</div>

					<div className="dashboard-aside">
						<Card
							userKeyData={user.keyData.calorieCount}
							unit="kCal"
							subtitle="Calories"
							className="calorie"
							logo={energy}
						/>
						<Card
							userKeyData={user.keyData.proteinCount}
							unit="g"
							subtitle="Protéines"
							className="protein"
							logo={chicken}
						/>
						<Card
							userKeyData={user.keyData.carbohydrateCount}
							unit="g"
							subtitle="Glucides"
							className="carbohydrate"
							logo={apple}
						/>
						<Card
							userKeyData={user.keyData.lipidCount}
							unit="g"
							subtitle="Lipides"
							className="lipid"
							logo={cheeseburger}
						/>
					</div>
				</div>
			</div>
		</section>
	)
}

export default Profil
