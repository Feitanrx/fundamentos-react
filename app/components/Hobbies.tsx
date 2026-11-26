const hobbies = ["Games", "Series", "Esportes"]
    
const [hobbyPreferido, ...outrosHobbies] = hobbies;

const novosHobbies =["Festas","Etimologia"]

const meusHobbies = [...outrosHobbies, ...novosHobbies]

export const Hobbies = () => {
    return(
        <>
            <p>Aqui estão meus hobbies</p>
            <ul className="list-disc pl-10">
                <li className="font-bold">{hobbyPreferido}</li>
                {meusHobbies.map((meusHobbies, index) => <li key={`outroHobby-${index}`}>{meusHobbies}</li>)}
            </ul>
        </>
    );
};












