import Image from "next/image"

const Logo = () => {
  return (
    <div
        className="flex justify-center mt-5"
    >
        <div
            className="relative w-40 aspect-square"
        >
            <Image
                src="/Logo.svg"
                alt="Logotipo Fresh Coffee"
                fill
            />
        </div>
    </div>
  )
}

export default Logo;