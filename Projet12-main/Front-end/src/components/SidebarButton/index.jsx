import PropTypes from 'prop-types'

import './style.scss'

/**
 * Affiche un bouton contenant une image.
 *
 * @category Composants
 * @component
 * @returns { React.Component } Un composant React.
 */
function SidebarButton({ logo }) {
	return (
		<button className="sidebar-button">
			<img src={logo} alt="" className="sidebar-button-logo" />
		</button>
	)
}

SidebarButton.propTypes = {
	/**
	 * Chemin du logo.
	 */
	logo: PropTypes.string.isRequired,
}

export default SidebarButton
