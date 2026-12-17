import ComingSoon from '../../components/ComingSoon'

/**
 * Affiche la page Paramètres.
 *
 * @category Pages
 * @component
 * @returns { React.Component } Un composant React.
 */
function Settings() {
	document.title = 'Réglage - SportSee'

	return (
		<section className="settings">
			<ComingSoon />
		</section>
	)
}

export default Settings
