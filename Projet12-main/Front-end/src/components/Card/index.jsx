import PropTypes from 'prop-types'

import './style.scss'

/**
 * Affiche une carte contenant une image et des informations textuelles.
 *
 * @category Composants
 * @component
 * @returns { React.Component } Un composant React.
 */
function Card({ userKeyData, unit, subtitle, className, logo }) {
	return (
		<div className="card ">
			<div className={'card-icon-wrapper ' + className}>
				<img src={logo} alt="" className="card-icon center" />
			</div>
			<div className="card-data-wrapper">
				<p className="card-title">
					{userKeyData.toLocaleString('en-US')}
					{unit}
				</p>
				<p className="card-subtitle">{subtitle}</p>
			</div>
		</div>
	)
}

Card.propTypes = {
	/**
	 * Valeur numérique à afficher dans la carte.
	 */
	userKeyData: PropTypes.number.isRequired,
	/**
	 * Unité associée à la valeur.
	 */
	unit: PropTypes.string.isRequired,
	/**
	 * Libellé secondaire de la carte.
	 */
	subtitle: PropTypes.string.isRequired,
	/**
	 * Classe CSS de la carte.
	 */
	className: PropTypes.string,
	/**
	 * Chemin du logo de la carte.
	 */
	logo: PropTypes.string.isRequired,
}

export default Card
