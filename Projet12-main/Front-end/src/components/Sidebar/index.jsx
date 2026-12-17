import './style.scss'

import SidebarButton from '../SidebarButton'

import yoga from '../../assets/yoga.svg'
import swimming from '../../assets/swimming.svg'
import biking from '../../assets/biking.svg'
import haltere from '../../assets/haltere.svg'

/**
 * Affiche la barre latérale, ses boutons et la mention de copyright.
 *
 * @category Composants
 * @component
 * @returns { React.Component } Un composant React.
 */
function Sidebar() {
	return (
		<aside className="sidebar">
			<div className="sidebar-button-wrapper center">
				<SidebarButton logo={yoga} />
				<SidebarButton logo={swimming} />
				<SidebarButton logo={biking} />
				<SidebarButton logo={haltere} />
			</div>
			<p className="copyright">Copyright, SportSee 2020</p>
		</aside>
	)
}

export default Sidebar
