import {
	XAxis,
	Tooltip,
	BarChart,
	CartesianGrid,
	YAxis,
	Bar,
	Legend,
	ResponsiveContainer,
} from 'recharts'
import PropTypes from 'prop-types'

import CustomToolTip from './CustomToolTip'

import './style.scss'

/**
 * Affiche les barres d’activité avec Recharts.
 *
 * @category Composants
 * @component
 * @returns { React.Component } Un composant React.
 */
function ChartActivity({ data }) {
	// SOUTENANCE · DIAPO 9 [1] : data = activité normalisée (liste de séances).
	// Ex. chaque séance contient day, kilogram et calories.
	return (
		<>
			<h3 className="chartactivity-title">Activité quotidienne</h3>
			{/* SOUTENANCE · DIAPO 9 [2] : Recharts adapte le graphique à la taille de sa carte. */}
			<ResponsiveContainer width="100%" height="100%">
				<BarChart data={data} barSize={7} barGap={8}>
					<CartesianGrid strokeDasharray="3" vertical={false} />
					{/* Axe X : la date devient un numéro de jour grâce à tickFormatter. */}
					<XAxis
						dataKey="day"
						tick={{ fill: '#9B9EAC' }}
						tickLine={false}
						stroke="#DEDEDE"
						strokeWidth={2}
						tickMargin={16}
						tickFormatter={(day) => new Date(day).getDate()}
					/>
					{/* Deux axes Y distincts : kg et kCal n'ont pas la même unité. */}
					<YAxis
						yAxisId="kilogram"
						orientation="right"
						tickMargin={30}
						tick={{ fill: '#9B9EAC' }}
						tickLine={false}
						axisLine={false}
						domain={['dataMin-2', 'dataMax+1']}
						tickCount={3}
					/>
					<YAxis hide yAxisId="calories" />
					{/* SOUTENANCE · DIAPO 9 [3] : affiche les valeurs au survol. */}
					<Tooltip
						content={<CustomToolTip />}
						cursor={{ fill: 'rgba(196, 196, 196, 0.5)' }}
					/>
					{/* Deux séries de barres : poids en noir et calories en rouge. */}
					<Bar
						name="Poids (kg)"
						dataKey="kilogram"
						yAxisId="kilogram"
						fill="#282D30"
						radius={[3, 3, 0, 0]}
					/>
					<Bar
						name="Calories brûlées (kCal)"
						dataKey="calories"
						yAxisId="calories"
						fill="#E60000"
						radius={[3, 3, 0, 0]}
					/>
					<Legend
						verticalAlign="top"
						align="right"
						iconType="circle"
						iconSize="10"
						height={80}
					/>
				</BarChart>
			</ResponsiveContainer>
		</>
	)
}

ChartActivity.propTypes = {
	/**
	 * Données à afficher dans le graphique.
	 */
	data: PropTypes.arrayOf(PropTypes.object).isRequired,
}

export default ChartActivity
