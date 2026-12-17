import PropTypes from 'prop-types'

/**
 * Affiche l’infobulle du graphique d’activité.
 *
 * @category Composants
 * @component
 * @returns { React.Component } Un composant React.
 */
function CustomToolTip({ active, payload }) {
	if (active && payload && payload.length) {
		return (
			<div className="tooltip">
				<p>{payload[0].value + 'kg'}</p>
				<p>{payload[1].value + 'Kcal'}</p>
			</div>
		)
	}
	return null
}

CustomToolTip.propTypes = {
	/**
	 * Indique si l’infobulle est affichée.
	 */
	active: PropTypes.bool,
	/**
	 * Données transmises à l’infobulle.
	 */
	payload: PropTypes.arrayOf(PropTypes.object),
}

export default CustomToolTip
