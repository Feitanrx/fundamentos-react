import { FC } from "react"

type MeuNomeProps = {name : string;age: number;birthDate : Date};

export const MeuNome: FC <MeuNomeProps> = ({name, age, birthDate}) => (
            <p>
                Eu sou o {name} e tenho {age} e nasci {birthDate.toLocaleDateString("pt-BR")}
             </p>
    )
