
import { useState, useContext } from "react";
import { Link } from "react-router-dom";
import "./Etudiants.css";

import StudentCard from "../components/StudentCard";
import StudentForm from "../components/StudentForm";

import { StudentContext } from "../components/StudentContext";

function Etudiants() {
    const { etudiants, setEtudiants } = useContext(StudentContext);

    const [recherche, setRecherche] = useState("");
    const [etudiantAModifier, setEtudiantAModifier] = useState(null);
    const [afficherFormulaire, setAfficherFormulaire] = useState(false);

    // Ajouter un étudiant
    function ajouterEtudiant(nouvelEtudiant) {
        const etudiantAvecId = {
            ...nouvelEtudiant,
            id: Date.now(),
        };

        setEtudiants([...etudiants, etudiantAvecId]);
        setAfficherFormulaire(false);
        setEtudiantAModifier(null);
    }

    // Supprimer un étudiant
    function supprimerEtudiant(id) {
        setEtudiants(
            etudiants.filter((etudiant) => etudiant.id !== id)
        );
    }

    // Sélectionner un étudiant à modifier
    function modifierEtudiant(etudiant) {
        setEtudiantAModifier(etudiant);
        setAfficherFormulaire(true);
    }

    // Modifier un étudiant
    function enregistrerModification(etudiantModifie) {
        setEtudiants(
            etudiants.map((etudiant) =>
                etudiant.id === etudiantAModifier.id
                    ? { ...etudiant, ...etudiantModifie }
                    : etudiant
            )
        );

        setEtudiantAModifier(null);
        setAfficherFormulaire(false);
    }

    // Filtrer les étudiants
    const etudiantsFiltres = etudiants.filter((etudiant) =>
        etudiant.filiere?.toLowerCase().includes(recherche.toLowerCase())
    );

    return (
        <div className="etudiants">

            <h1>Gestion des étudiants</h1>

            <input
                type="text"
                placeholder="Rechercher par filière..."
                value={recherche}
                onChange={(e) => setRecherche(e.target.value)}
            />

            <button
                onClick={() => {
                    setEtudiantAModifier(null);
                    setAfficherFormulaire(!afficherFormulaire);
                }}
            >
                {afficherFormulaire ? "Fermer" : "Ajouter un étudiant"}
            </button>

            {afficherFormulaire && (
                <StudentForm
                    onAjouter={etudiantAModifier ? enregistrerModification : ajouterEtudiant}
                />
            )}

            <div className="liste-etudiants">

                {etudiantsFiltres.map((student) => (
                    <div key={student.id}>

                        <StudentCard
                            id={student.id}
                            nom={student.nom}
                            email={student.email}
                            tel={student.tel}
                            filiere={student.filiere}
                            annee={student.annee}
                            groupe={student.groupe}
                            ville={student.ville}
                            image={student.image}
                            onSupprimer={() => supprimerEtudiant(student.id)}
                            onModifier={() => modifierEtudiant(student)}
                        />

                        <Link to={`/etudiants/${student.id}`}>
                            Voir les détails
                        </Link>

                    </div>
                ))}

                {etudiantsFiltres.length === 0 && (
                    <p>Aucun étudiant trouvé.</p>
                )}

            </div>

        </div>
    );
}

export default Etudiants;
