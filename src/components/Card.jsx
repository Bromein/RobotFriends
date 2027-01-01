import React from 'react';



const Card = ({ name, email, id }) => {
    return (
        <>
            <section className="bg-light-green dib br3 pa3 ma2 grow bw2 shadow-5 tc">
                <img src={`https://robohash.org/${id}?size=300x300`} alt="robot"/>
                <section>
                    <h2>{name}</h2>
                    <p>{email}</p>
                </section>
            </section>
        </>
    )
}

export default Card;