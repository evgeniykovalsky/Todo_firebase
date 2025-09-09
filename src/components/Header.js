import React from "react";
export default function Header({authentification, logIn, logOut}){

    return(
        <>
            <div className="header">
            <h2>Список завдань</h2>
            {authentification ? <div className="login" onClick={logOut}>
            <div className="avatar">
            <img src={authentification.fotoUrl}/>
            </div>
            <div className="user__name">
            {authentification.displayName}
            </div>
            <div className="email">
            {authentification.email}
             </div>
             <p onClick={logOut}>Out</p>
            </div> :<div className="login" onClick={logIn}>
                Enter </div>}
            
           
            </div>
        </>
    );
}