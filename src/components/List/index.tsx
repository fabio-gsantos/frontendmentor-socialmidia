export const List = () => {
    return (
        <nav>
            <ul className="flex flex-col gap-5">

                <a href="https://github.com/fabio-gsantos" target="_blank">
                    <li className="bg-grey-700 hover:bg-green w-full rounded-sm p-2 text-white hover:text-black cursor-pointer">GitHub</li>
                </a>

                <a href="https://vercel.com/fabiog-santos-projects" target="_blank">
                    <li className="bg-grey-700 hover:bg-green w-full rounded-sm p-2 text-white hover:text-black">Vercel</li>
                </a>

                <a href="https://www.linkedin.com/in/fabio-gsantos/" target="_blank">
                    <li className="bg-grey-700 hover:bg-green w-full rounded-sm p-2 text-white hover:text-black">LinkedIn</li>
                </a>

                <a href="https://x.com" target="_blank">
                    <li className="bg-grey-700 hover:bg-green w-full rounded-sm p-2 text-white hover:text-black">X "Twitter"</li>
                </a>

                <a href="https://www.instagram.com" target="_blank">
                    <li className="bg-grey-700 hover:bg-green w-full rounded-sm p-2 text-white hover:text-black">Instagram</li>
                </a>
            </ul>
        </nav>
    )
}