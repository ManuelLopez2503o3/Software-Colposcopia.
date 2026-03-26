import React from "react";
import Link from "next/link";
import { divStyle404, imgStyle404, h1Style404, spanStyle404, pStyle404, buttonStyle404 } from "./styled";

export default function Error404() {
    return(
            <div style={divStyle404}>
                <br/><br/><br/><br/>
                <img className="warning" src="/img/Advertencia.jpg" width={600} height={400} style={imgStyle404}/>
                <br/><br/><br/><br/>
                <h1 style={h1Style404}>
                    <span style={spanStyle404}>
                            Opps! 
                    </span>Página no encontrada.
                </h1>
                <br/>
                <br/>
                <p style={pStyle404}>
                    La página que estás viendo no exíste.
                </p>
                <p style={pStyle404}>
                    Como llegaste aquí es un misterio, Pero puedes dar click aquí abajo.
                </p>
                <Link href="/">
                    <button className="buttonError404" type="button" style={buttonStyle404}
                    >Ir al inicio</button>
                </Link>
                <br/><br/><br/><br/>
            </div>
    );
}