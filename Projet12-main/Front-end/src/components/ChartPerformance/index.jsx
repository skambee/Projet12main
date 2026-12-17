import {
	RadarChart,
	PolarGrid,
	PolarAngleAxis,
	Radar,
	ResponsiveContainer,
	PolarRadiusAxis,
	Text,
} from 'recharts'
import PropTypes from 'prop-types'

/**
 * Affiche le graphique radar de performance avec Recharts.
 *
 * @category Composants
 * @component
 * @returns { React.Component } Un composant React.
 */
function ChartPerformance({ data }) {
	/**
	 * Fonction qui affiche les libellés des axes du radar avec Text.
	 *
	 * @param { Object } payload - Informations fournies pour afficher le libellé.
	 * @param { Number } x - Position horizontale du libellé.
	 * @param { Number } y - Position verticale du libellé.
	 * @param { Number } cx - Position horizontale du centre du graphique.
	 * @param { Number } cy - Position verticale du centre du graphique.
	 * @param { Object } rest - Autres propriétés transmises au libellé.
	 * @returns Un composant Text contenant le libellé.
	 */
	const renderPolarAngleAxis = ({ payload, x, y, cx, cy, ...rest }) => {
		// SOUTENANCE · DIAPO 8 [3] : traduit les catégories de l'API.
		// Exemple : Strength devient Force sur le radar.
		/**
		 * Convertit les catégories de performance en libellés français.
		 *
		 * @param { String } value - Valeur brute du libellé.
		 * @returns { String } Libellé traduit.
		 */
		const formatLabel = (value) => {
			if (value === 'Energy') return 'Energie'
			if (value === 'Strength') return 'Force'
			if (value === 'Speed') return 'Vitesse'
			if (value === 'Intensity') return 'Intensité'
			return value
		}

		return (
			<Text
				{...rest}
				verticalAnchor="middle"
				y={y + (y - cy) / 10}
				x={x + (x - cx) / 100}
				fill="#FFFFFF"
				fontSize="0.75rem"
			>
				{formatLabel(
					data.kind[payload.value].charAt(0).toUpperCase() +
						data.kind[payload.value].slice(1)
				)}
			</Text>
		)
	}

	return (
		<>
			<ResponsiveContainer width="100%" height="100%">
				{/* SOUTENANCE · DIAPO 8 [4] : reverse change l'ordre visuel des axes. */}
				{/* La copie avec [...] évite de modifier le tableau d'origine. */}
				<RadarChart outerRadius={90} data={[...data.data].reverse()}>
					<PolarGrid radialLines={false} />
					<PolarAngleAxis
						dataKey="kind"
						tick={(props) => renderPolarAngleAxis(props)}
					/>
					<PolarRadiusAxis
						tickCount={6}
						tick={false}
						axisLine={false}
					/>
					{/* La valeur « value » détermine la longueur de chaque branche du radar. */}
					<Radar
						dataKey="value"
						stroke="#FF0101"
						fill="#FF0101"
						fillOpacity={0.6}
					/>
				</RadarChart>
			</ResponsiveContainer>
		</>
	)
}

ChartPerformance.propTypes = {
	/**
	 * Données à afficher dans le graphique.
	 */
	data: PropTypes.object.isRequired,
}

export default ChartPerformance
