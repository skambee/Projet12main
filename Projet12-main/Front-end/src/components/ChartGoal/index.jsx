import { PieChart, Pie, ResponsiveContainer, Cell } from 'recharts'
import PropTypes from 'prop-types'

import './style.scss'

/**
 * Affiche le score quotidien de l’utilisateur dans un anneau de progression.
 * Le modèle fournit un score compris entre 0 et 1.
 * Le second secteur complète l’anneau pour représenter 100 %.
 *
 * @category Composants
 * @component
 * @param {{data: {score: number}}} props - Données utilisateur déjà normalisées.
 * @returns {React.Component} Composant React de l’anneau de score.
 */
function ChartGoal({ data }) {
    // SOUTENANCE · DIAPOS 7 ET 8 [1] : data.score vaut entre 0 et 1.
    // On écarte les valeurs non numériques, puis on limite le résultat à [0, 1].
    const score = Number.isFinite(data.score) ? Math.min(1, Math.max(0, data.score)) : 0
    // SOUTENANCE · DIAPO 8 [2] : le PieChart reçoit deux parts totalisant 100 %.
    // Pour Karl : 0,12 (rouge) + 0,88 (fond) = 1.
    const segments = [
        { name: 'Progression', value: score },
        { name: 'Reste', value: 1 - score },
    ]

    return (
        <>
            <h3 className="chartgoal-title">Score</h3>
            <ResponsiveContainer width="70%" height="70%" className="center">
                {/* SOUTENANCE · DIAPO 8 [3] : innerRadius crée le trou central. */}
                {/* L'arc rouge représente le score et l'autre part complète l'anneau. */}
                <PieChart>
                    <Pie
                        data={segments}
                        dataKey="value"
                        nameKey="name"
                        cx="50%"
                        cy="50%"
                        innerRadius="72%"
                        outerRadius="85%"
                        startAngle={90}
                        endAngle={-270}
                        stroke="none"
                        isAnimationActive={false}
                    >
                        <Cell fill="#FF0000" />
                        <Cell fill="#FBFBFB" />
                    </Pie>
                </PieChart>
            </ResponsiveContainer>
            {/* Affichage du score sous forme de pourcentage, arrondi à l'unité. */}
            <div className="chartgoal-label center">
                <p className="percent">{Math.round(score * 100)}%</p>
                <p>de votre</p>
                <p>objectif</p>
            </div>
        </>
    )
}

ChartGoal.propTypes = {
    /** Données principales contenant le score quotidien normalisé. */
    data: PropTypes.shape({
        score: PropTypes.number.isRequired,
    }).isRequired,
}

export default ChartGoal
