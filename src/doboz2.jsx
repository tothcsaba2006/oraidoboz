import { useState } from 'react'

function Masodikdoboz({ kiindulo, hatterSzin }) {
const [getSzamlalo, setSzamlalo] = useState(kiindulo)

return (
<div
style={{width:"200px" , height:"200px" , backgroundColor: hatterSzin}}
    className='p-2 m-5 rounded'
    onClick={()=> {setSzamlalo(getSzamlalo + 1);}}
>
<h1>{getSzamlalo}</h1>
</div>
)
}
export default Masodikdoboz