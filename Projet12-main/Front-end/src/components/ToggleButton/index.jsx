import React from 'react'
import PropTypes from 'prop-types'

import './style.scss'

/**
 * Affiche un interrupteur qui déclenche une fonction.
 *
 * @category Composants
 * @component
 * @returns { React.Component } Un composant React.
 */
const ToggleSwitch = ({
	id,
	checked,
	onChange,
	name,
	optionLabels,
	small,
	disabled,
}) => {
	function handleKeyPress(e) {
		if (e.keyCode !== 32) return

		e.preventDefault()
		onChange(!checked)
	}

	return (
		<div className={'toggle-switch' + (small ? ' small-switch' : '')}>
			<input
				type="checkbox"
				name={name}
				className="toggle-switch-checkbox"
				id={id}
				checked={checked}
				onChange={(e) => onChange(e.target.checked)}
				disabled={disabled}
			/>
			{id ? (
				<label
					className="toggle-switch-label"
					tabIndex={disabled ? -1 : 1}
					onKeyDown={(e) => handleKeyPress(e)}
					htmlFor={id}
				>
					<span
						className={
							disabled
								? 'toggle-switch-inner toggle-switch-disabled'
								: 'toggle-switch-inner'
						}
						data-yes={optionLabels[0]}
						data-no={optionLabels[1]}
						tabIndex={-1}
					/>
					<span
						className={
							disabled
								? 'toggle-switch-switch toggle-switch-disabled'
								: 'toggle-switch-switch'
						}
						tabIndex={-1}
					/>
				</label>
			) : null}
		</div>
	)
}

ToggleSwitch.propTypes = {
	/**
	 * Identifiant de la case à cocher.
	 */
	id: PropTypes.string.isRequired,
	/**
	 * Indique si la case est cochée.
	 */
	checked: PropTypes.bool.isRequired,
	/**
	 * Fonction exécutée lors d’un clic sur la case.
	 */
	onChange: PropTypes.func.isRequired,
	/**
	 * Nom de la case à cocher.
	 */
	name: PropTypes.string,
	/**
	 * Libellés de la case à cocher.
	 */
	optionLabels: PropTypes.array,
	/**
	 * Indique si la case utilise le petit format.
	 */
	small: PropTypes.bool,
	/**
	 * Indique si la case est désactivée.
	 */
	disabled: PropTypes.bool,
}

ToggleSwitch.defaultProps = {
	optionLabels: ['Yes', 'No'],
}

export default ToggleSwitch
