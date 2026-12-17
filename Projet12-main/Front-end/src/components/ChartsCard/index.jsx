import PropTypes from 'prop-types'

import './style.scss'

/**
 * Affiche une carte qui accueille un graphique.
 *
 * @category Composants
 * @component
 * @returns { React.Component } Un composant React.
 */
function ChartsCard({ className, content }) {
	return <div className={'charts-card ' + className}>{content}</div>
}

ChartsCard.propTypes = {
	/**
	 * Classe CSS de la carte graphique.
	 */
	className: PropTypes.string,
	/**
	 * Contenu de la carte graphique.
	 */
	content: PropTypes.object.isRequired,
}

export default ChartsCard
