import Data from "./Data"


export default function Home() { 


    return (
        <>
            <div style={{

                display:"grid",
                gridTemplateColumns:"2fr 2fr 2fr",
                border: "3px solid pink",
                gap: "15px",
                padding: "30px",
                margin:"10px",
                borderRadius:"20px"

            }}>
                {Data.map((item) => (
                    <div style={{
                        border:"2px solid gray",
                        borderRadius:"20px",
                        padding: "10px"


                    }}>
                        <img src={item.image} alt="item.title" />
                        <h3>Title : {item.title}</h3>
                        <p>Description : {item.description}</p>
                        <p>Price : {item.price}</p>
                        <button id="btn">Add to Cart</button>
                    </div>
                ))}

            </div>
        </>
    )
}