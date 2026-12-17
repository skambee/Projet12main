import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Header from './components/Header'
import Sidebar from './components/Sidebar'

import Home from './pages/Home'
import Profil from './pages/Profil'
import Settings from './pages/Settings'
import Community from './pages/Community'

/**
 * Routeur qui affiche l’en-tête, la barre latérale et les quatre pages de l’application.
 *
 * @category Routeur
 * @component
 * @returns { React.Component } Un composant React.
 */
function Router() {
	// SOUTENANCE · DIAPO 12 [1] : /SportSee/profil/:userId est une route dynamique.
	// Le même composant Profil sert pour /12 et /18, seules les données changent.
	return (
		<React.StrictMode>
			<BrowserRouter basename="/SportSee">
				<Header />
				<Sidebar />
				<Routes>
					<Route exact path="/" element={<Home />} />
					<Route exact path="/profil/:userId" element={<Profil />} />
					<Route exact path="/settings" element={<Settings />} />
					<Route exact path="/community" element={<Community />} />
				</Routes>
			</BrowserRouter>
		</React.StrictMode>
	)
}

export default Router
