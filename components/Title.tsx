import { ReactNode } from "react"

export const Title=({children}:{children:ReactNode})=>{
    return(
        <h2 className="public-section-title">{children}</h2>
    )
}