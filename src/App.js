//EX1

// import React from "react";
// function SchoolName(){
//   return(
//     <div>
//       <p>cmc rabat</p>
//     </div>
//   )
// }
// function ClassRoom(){
//   return(
//     <div>
//       <p>Salle :A1</p>
//     </div>
//   )
// }
// function Teacher(){
//   return(
//     <div>
//       <p>Mme Dupont</p>
//     </div>
//   )
// }
// function Subject(){
//   return(
//     <div>
//       <p>Maths</p>
//       <p>Informatiques</p>
//       <p>Alghorithmes</p>
//     </div>
//   )
// }
// function SchoolPage(){
//   return(
//     <div>
//   <SchoolName/>
//   <ClassRoom/>
//   <Teacher/>
//   <Subject/>
//     </div>
//   )
// }
// export default SchoolPage

//EX2
// import React from "react";
// class StudentClass extends React.Component{
//   render(){
//     return(
//       <div>
//         <p>Nom de l'étudiant</p>
//       </div>
//     )
//   }
// }
// class LevelClass extends React.Component{
//   render(){
//     return(
//       <div>
//         <p>Niveau : 1ère année</p>
//       </div>
//     )
//   }
// }
// class ScheduleClass extends React.Component{
//   render(){
//     return(
//       <div>
//         <p>emploi du temps</p>
//       </div>
//     )
//   }
// }
// class NoteClass extends React.Component{
//   render(){
//     return(
//       <div>
//         <p>Note : 15/20</p>
//       </div>
//     )
//   }
// }
// class SchoolDashboard extends React.Component{
//   render(){
//     return(
//       <div>
//         <ScheduleClass/>
//         <NoteClass/>
//         <LevelClass/>
//         <StudentClass/>
//       </div>
//     )
//   }
// }
// export default SchoolDashboard

//EX3
// import { tab } from "@testing-library/user-event/dist/tab";
// import React from "react";

// function Header(){
//   return<header>si RIAD</header>;
// }
// function Sidebar(){
//   return <aside> <ul><li>mama</li><li>baba</li><li>jedaa</li></ul></aside>;
// }
// function MainContent(){
//   return <main><p>contenu principaleeee</p></main>;
// }
// function Footer(){
//   return <footer><p>@tous les droits sont réserver</p></footer>;
// }


// function EcritDur(){
//   return(
//     <div>
//       <img src="" alt=""></img>
//       <h2>Nom : ABOUELAININE</h2>
//       <p>Email : riadabouelainine@gmail.com</p>
//       <button>Voir le profil</button>
//     </div>
//   )
// }
// function List(){
//   const languages=["HTML","react","Laravel"];
//   return(
//     <div>
//       <ul> {languages.map(function(languages){
//         return <li key={languages}>{languages}</li>
//       })}
//       </ul>
//     </div>
//   )
// }
// function TableauNotes() {
//   const notes = [14, 8, 11, 5, 17];
//   const seuil = 10;

//   return (
//     <table border="1">
//       <tbody>
//         {notes.map(function(note) {
//           const couleur = note < seuil ? "red" : "transparent";
//           return (
//             <tr style={{ backgroundColor: couleur }}>
//               <td>Note : {note} / 20</td>
//             </tr>
//           );
//         })}
//       </tbody>
//     </table>
//   );
// }
// function Cfonctionel(){
//   return(
//     <div>
//       <p>composant fonctionnelle</p>
//     </div>
//   )
// }
// class Cclasse extends React.Component{
//   render(){
//     return(
//       <div>
//         <p>composant  de classe</p>
//       </div>
//     )
//   }
// }
// function Galerie(){
//   return(
//     <div>
//       <img src="https://share.google/t3fRYm5STFyz61FM9" alt="ma photo"/>
//     </div>
//   )
// }
// function Booléenne(){
//   const condition= true
// return (
//     <div>
//       <h1>Statut du compte</h1>
//       {condition ? (
//         <p style={{ color: "green" }}>Vous êtes connecté au système.</p>
//       ) : (
//         <p style={{ color: "red" }}> Vous êtes déconnecté.</p>
//       )}
//     </div>
//   );
// }
// function Card(){
//   return(
//     <div>
//       <h1>hiiii</h1>
//       <p>riadabouelainine</p>
//     </div>
//   )
// }
// function ListCard() {
//   return(
//     <div>
//       <Card/>
//       <Card/>
//       <Card/>
//       <Card/>
//     </div>
//   );
// }
// function Couleurchoisi(){
//   const couleur="blue";
//   return(
//     <div>
//       <p style={{color:couleur}}>riad</p>
//     </div>
//   )
// }
// function Pageerreur(){
//   return(
//     <div>
//       <h3>404</h3>
//       <p>error</p>
//       <button>Retour à l’accueil</button>

//     </div>
//   )
// }
// function App(){
//   return(
//     <div>
//     <Header/>
//     <Sidebar/>
//     <MainContent/>
//     <Footer/>
//     <EcritDur/>
//     <List/>
//     <TableauNotes/>
//     <Cfonctionel/>
//     <Cclasse/>
//     <Galerie/>
//     <Booléenne/>
//     <ListCard/>
//     <Couleurchoisi/>
//     <Pageerreur/>
//     </div>

//   );
// }
// export default App

import React from "react";
function Message() {
  return (
    <div>
      <p>Bienvenue sur l’application </p>
    </div>
  )
}
function Title() {
  return (
    <div>
      <h1> riadabouelainine</h1>
    </div>
  )
}
function Footer() {
  return (
    <footer><p>Tous droits réservés </p></footer>
  )
}
function UserName(props) {
  return <p>nom utilisateur : {props.name}</p>
}
function City(props) {
  return <div>Ville : {props.ville}</div>
}
function Profile(props) {
  return (
    <div>
    <p>Nom : {props.nom}</p>
    <p>Age : {props.age} ans </p>
  </div>
  )
}
function Product(){
  
}
function App(){
  return(
    <div>
      <UserName/>
      <City/>
      <Profile/>
    </div>
  )
}
export default App














































































