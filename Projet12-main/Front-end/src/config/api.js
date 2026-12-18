const DEFAULT_API_BASE_URL = 'http://localhost:3000'

/**
 * Adresse de base utilisée pour appeler l’API SportSee.
 *
 * Créer un fichier `.env` et définir REACT_APP_API_BASE_URL pour personnaliser cette adresse.
 * Exemple : REACT_APP_API_BASE_URL=http://localhost:3000
 */
export const API_BASE_URL = (
	process.env.REACT_APP_API_BASE_URL || DEFAULT_API_BASE_URL
).replace(/\/$/, '')

/**
 * Construit l’URL publique des données simulées en développement comme en production.
 * Create React App définit PUBLIC_URL à partir de la configuration du projet.
 *
 * @param {string} fileName - Nom du fichier JSON simulé.
 * @returns {string} URL du fichier JSON simulé.
 */
export const getMockedDataUrl = (fileName) =>
	`${process.env.PUBLIC_URL}/mocked-data/${fileName}`

/**
 * Active les données JSON simulées au lieu de l’API du serveur.
 * Définir REACT_APP_USE_MOCKED_DATA=true dans `.env` pour activer ce mode.
 */
export const USE_MOCKED_DATA = process.env.REACT_APP_USE_MOCKED_DATA === 'true'
