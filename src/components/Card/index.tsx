import { List } from "../List"
import IMGFabio from '../../assets/Fabio.png'

export const Card = () => {
    return (
        <main className="flex items-center min-h-screen p-4 justify-center">
            <div className="bg-grey-800 w-full max-w-[384px] rounded-xl p-6 sm:p-10 text-center">
                <img src={IMGFabio} alt="Imagem de Perfil" className="size-22 rounded-full object-cover mx-auto mb-6" />
                <h1 className="text-white text-2xl">Fábio Gonçalves</h1>
                <p className="text-green mb-4">Brasília - DF</p>
                <p className="text-white text-sm mb-5">"Desenvolvedor em desenvolvimento."</p>
                <List />
            </div>
        </main>
    )
}