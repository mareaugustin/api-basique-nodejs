
// const express = require('express');
// const app = express();
// const PORT = 3000;

// app.get('/', (req, res) => {
//     res.send('Hello World!');
//     console.log('Hello World!');

// });

// app.get('/etudiant',(req, res)=>{
//     const  donnees = [
//         {
//             "id": 1,
//             "Nom": "GANSBEOGO",
//             "Prenom": "Dieudonné"
//         },
//         {
//             "id": 2,
//             "Nom": "MILLOGO",
//             "Prenom": "Augustin"
//         }
//     ]

//     res.send(donnees)
//     console.log(donnees)
// })

// app.get('/etudiant/:id', (req, res) => {

//     const  data = [
//         {
//             "id": 1,
//             "Nom": "GANSBEOGO",
//             "Prenom": "Dieudonné"
//         },
//         {
//             "id": 2,
//             "Nom": "MILLOGO",
//             "Prenom": "Augustin"
//         }
//     ]
//     // res.send('Hello World!');
//     const donness = data.find( etudiant => etudiant.id === parseInt(req.params.id) );
//     res.send( donness );
//     console.log( data )

// });


// app.post('/ajouter-etudiant',(req, res)=>{
//     const data = [
//         {
//             "id": 1,
//             "Nom": "GANSBEOGO",
//             "Prenom": "Dieudonné"
//         },
//         {
//             "id": 2,
//             "Nom": "MILLOGO",
//             "Prenom": "Augustin"
//         }
//     ]
    
//     const body = {
//         "id": 3,
//         "Nom": "Maré",
//         "Prenom": "Auguste"
//     }

//     const donnees = [...data, body]
//     console.log(donnees)
//     res.send(donnees)
// })

// app.put('/modifier-etudiant/:id',(req, res)=>{
//     const data = [
//         {
//             "id": 1,
//             "Nom": "GANSBEOGO",
//             "Prenom": "Dieudonné"
//         },
//         {
//             "id": 2,
//             "Nom": "MILLOGO",
//             "Prenom": "Augustin"
//         },
//         {
//             "id": 3,
//             "Nom": "Maré",
//             "Prenom": "Auguste"
//         }
//     ]
    
//     const body = {
//         "id": parseInt(req.params.id),
//         "Nom": "Kaboré",
//         "Prenom": "Leon"
//     }

//     const donnees= data.map( etudiant => {
//         if(etudiant.id === parseInt(req.params.id)){
//             return body
//         }
//         return etudiant
//     } )
//     console.log(donnees)
//     res.send(donnees)
// })

// app.delete('/supprimer-etudiant/:id',(req, res)=>{
//     const data = [
//         {
//             "id": 1,
//             "Nom": "GANSBEOGO",
//             "Prenom": "Dieudonné"
//         },
//         {
//             "id": 2,
//             "Nom": "MILLOGO",
//             "Prenom": "Augustin"
//         },
//         {
//             "id": 3,
//             "Nom": "Maré",
//             "Prenom": "Auguste"
//         }
//     ]
    
//     const donnees = data.filter( etudiant => etudiant.id !== parseInt(req.params.id) )
//     console.log(donnees)
//     res.send(donnees)
// })


// // app.put('/modifier-etudiant/:id/:nom/:prenom',(req, res)=>{
// //     const data = [
// //         {
// //             "id": 1,
// //             "Nom": "GANSBEOGO",
// //             "Prenom": "Dieudonné"
// //         },
// //         {
// //             "id": 2,
// //             "Nom": "MILLOGO",
// //             "Prenom": "Augustin"
// //         },
// //         {
// //             "id": 3,
// //             "Nom": "Maré",
// //             "Prenom": "Auguste"
// //         }
// //     ]
    
// //     const body = {
// //         "id": parseInt(req.params.id),
// //         "Nom": req.params.nom,
// //         "Prenom": req.params.prenom
// //     }

// //     const modification = data.map( etudiant => {
// //         if(etudiant.id === parseInt(req.params.id)){
// //             return body
// //         }
// //         return etudiant
// //     } )
// //     console.log(modification)
// //     res.send(modification)
// // })



// app.listen(PORT, () => {
//     console.log(`Serveur démarré sur le port ${PORT}`);
//     console.log('Server is running on http://localhost:' + PORT)
// });
















/// fichier05_crud_complet_json.js


// const express = require('express');
// const app = express();
// const PORT = 3000;

// app.use(express.json());

// let etudiants = [
//     { id: 1, nom: 'Dupont', prenom: 'Jean', age: 20, telephone: '0123456789', sexe: 'M' },
//     { id: 2, nom: 'Martin', prenom: 'Marie', age: 22, telephone: '0987654321', sexe: 'F' }
// ];
// let nextId = 3;

// // GET - Tous les étudiants
// app.get('/etudiants', (req, res) => {
//     res.json(etudiants);
// });

// // GET - Un étudiant par ID
// app.get('/etudiants/:id', (req, res) => {
//     const etudiant = etudiants.find(e => e.id === parseInt(req.params.id));
//     if (!etudiant) {
//         return res.status(404).json({ message: 'Étudiant non trouvé' });
//     }
//     res.json(etudiant);
// });

// // POST - Créer un étudiant
// app.post('/etudiants', (req, res) => {
//     const { nom, prenom, age, telephone, sexe } = req.body;
    
//     if (!nom || !prenom || !age || !telephone || !sexe) {
//         return res.status(400).json({ message: 'Tous les champs sont requis' });
//     }

//     const nouvelEtudiant = {
//         id: nextId++,
//         nom,
//         prenom,
//         age: parseInt(age),
//         telephone,
//         sexe
//     };

//     etudiants.push(nouvelEtudiant);
//     res.status(201).json(nouvelEtudiant);
// });

// // PUT - Modifier un étudiant
// app.put('/etudiants/:id', (req, res) => {
//     const etudiant = etudiants.find(e => e.id === parseInt(req.params.id));
//     if (!etudiant) {
//         return res.status(404).json({ message: 'Étudiant non trouvé' });
//     }

//     const { nom, prenom, age, telephone, sexe } = req.body;
    
//     if (nom) etudiant.nom = nom;
//     if (prenom) etudiant.prenom = prenom;
//     if (age) etudiant.age = parseInt(age);
//     if (telephone) etudiant.telephone = telephone;
//     if (sexe) etudiant.sexe = sexe;

//     res.json(etudiant);
// });

// // DELETE - Supprimer un étudiant
// app.delete('/etudiants/:id', (req, res) => {
//     const index = etudiants.findIndex(e => e.id === parseInt(req.params.id));
//     if (index === -1) {
//         return res.status(404).json({ message: 'Étudiant non trouvé' });
//     }

//     etudiants.splice(index, 1);
//     res.json({ message: 'Étudiant supprimé' });
// });

// app.listen(PORT, () => {
//     console.log(`Serveur démarré sur le port ${PORT}`);
// });












// fichier07_creation_table.js

const mysql = require('mysql2');

const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: ',adgjmptw',
    database: 'ecole'
});

const createTableQuery = `
CREATE TABLE IF NOT EXISTS ifoaduser (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nom VARCHAR(100) NOT NULL,
    prenom VARCHAR(100) NOT NULL,
    age INT NOT NULL,
    telephone VARCHAR(20) NOT NULL,
    sexe ENUM('M', 'F') NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
)`;

db.query(createTableQuery, (err, results) => {
    if (err) {
        console.error('Erreur lors de la création de la table:', err);
    } else {
        console.log('Table étudiants créée ou déjà existante');
    }
    db.end();
});