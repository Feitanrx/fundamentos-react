//export default function Page() {
//	return <div>Hello, World!</div>
//}

import { MeuNome } from "../components/MeuNome";
import { Hobbies } from "../components/Hobbies";

const page = () => (
    <div>
        <MeuNome name={"Joao F"} age = {33} birthDate={new Date(1993, 7, 24)}/>
        <Hobbies />
    </div>
)

export default page;