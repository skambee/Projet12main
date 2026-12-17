import ComingSoon from '../../components/ComingSoon'

/**
 * Affiche la page Communauté.
 *
 * @category Pages
 * @component
 * @returns { React.Component } Un composant React.
 */
function Community() {
	document.title = 'Communauté - SportSee'

	return (
		<section className="community">
			<ComingSoon />
		</section>
	)
}

export default Community
