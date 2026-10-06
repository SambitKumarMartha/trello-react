import { Authban } from "../components/authbanner"
import { Authcred } from "../components/authcredentials"
export function Auth() {
    return <div style={{display:'flex'}}>
       <div style={{flex:1}}> <Authban /></div>
        <div style={{flex:1}}> <Authcred /></div>
    </div>
}