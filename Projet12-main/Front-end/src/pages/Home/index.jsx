import { useContext } from 'react'

import { Context } from '../../context'

import ToggleButton from '../../components/ToggleButton'
import ComingSoon from '../../components/ComingSoon'

import './style.scss'

/**
 * Affiche la page d’accueil.
 *
 * @category Pages
 * @component
 * @returns { React.Component } Un composant React.
 */
function Home() {
	document.title = 'Accueil - SportSee'
	const { userToggle, setUserToggle } = useContext(Context)

	return (
		<section className="home">
			<div className="user-switch-wrapper">
				<p className="user-switch">
					Switch <span>Utilisateur</span> :
				</p>
				<ToggleButton
					id="userLink"
					checked={userToggle}
					onChange={setUserToggle}
					optionLabels={['18', '12']}
				/>
			</div>
			<ComingSoon />
		</section>
	)
}

export default Home
