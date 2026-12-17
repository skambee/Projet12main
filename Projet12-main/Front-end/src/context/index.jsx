import React, { useState, createContext } from 'react'
import PropTypes from 'prop-types'

export const Context = createContext()

/**
 * Fournit à l’application un état partagé grâce au contexte React.
 *
 * @returns { React.Component } Composant React retournant le Context.Provider, l’état et ses fonctions de mise à jour.
 */
export const Provider = ({ children }) => {
	const [userToggle, setUserToggle] = useState(false)

	return (
		<Context.Provider
			value={{
				userToggle,
				setUserToggle,
			}}
		>
			{children}
		</Context.Provider>
	)
}

Provider.propTypes = {
	/**
	 * Composants enfants du Provider.
	 */
	children: PropTypes.object.isRequired,
}
