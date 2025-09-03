import React, { useState } from "react"

export default function Home() {
  const iconOptions = ["rock", "paper", "scissor"]

  const [usersChosenOption, setUsersChosenOption] = useState<string>("")
  const [mickysChosenOption, setMickysChosenOption] = useState<string>("")
  const [result, setResult] = useState<string>("")

  const randomIconForMicky = () => {
    return iconOptions[Math.floor(Math.random() * iconOptions.length)]
  }

  // const rules = (user: string, micky: string) => {
  //   if (user === micky) {
  //     return "It was a draw! You both chose"
  //   } else if (
  //     (user === "rock" && micky === "scissor") ||
  //     (user === "scissor" && micky === "paper") ||
  //     (user === "paper" && micky === "rock")
  //   ) {
  //     return "You win!"
  //   } else {
  //     return "You lose!"
  //   }
  // }

  const clickingOnIcon = (user: string) => {
    const micky = randomIconForMicky()

    setUsersChosenOption(user)
    setMickysChosenOption(micky)
    if (user === micky) {
      return setResult("It was a draw! You both chose")
    } else if (
      (user === "rock" && micky === "scissor") ||
      (user === "scissor" && micky === "paper") ||
      (user === "paper" && micky === "rock")
    ) {
      return setResult("You win!")
    } else {
      return setResult("You lose!")
    }
  }

  const resetPlay = () => {
    setUsersChosenOption("")
    setMickysChosenOption("")
    setResult("")
  }

  return (
    <>
      <h1 className="text-3xl font-bold text-center mt-3">Rock Paper Scissor</h1>
      <div className="flex flex-col justify-evenly items-center min-h-screen">
        {/* <img src="/mickyMouse2.png" alt="" /> */}
        {/* <img src="/mickyMouse1.png" alt="" /> */}
        <div className="flex flex-col gap-3">
          <p className="text-2xl">
            You choose: <span className="text-2xl font-bold">{usersChosenOption}</span>
          </p>
          <p className="text-2xl">
            Micky Mouse choose: <span className="text-2xl font-bold">{mickysChosenOption}</span>
          </p>
          <p className="text-2xl">
            Result: <span className="text-2xl font-bold">{result}</span>
          </p>
        </div>
        <div className="flex flex-row justify-evenly w-full">
          <button value="rock" onClick={() => clickingOnIcon("rock")}>
            <img
              className="w-40 h-40 object-contain cursor-pointer
        hover:w-42 hover:h-42"
              src="/rock.png"
              alt="rock"
            />
          </button>
          <button value="paper" onClick={() => clickingOnIcon("paper")}>
            <img
              className="w-40 h-40 object-contain cursor-pointer
        hover:w-42 hover:h-42"
              src="/paper.png"
              alt="paper"
            />
          </button>
          <button value="scissor" onClick={() => clickingOnIcon("scissor")}>
            <img
              className="w-40 h-40 object-contain cursor-pointer
        hover:w-42 hover:h-42"
              src="/scissor.png"
              alt="scissor"
            />
          </button>
        </div>
        <button
          className="flex justify-center items-center border-2 pt-2 pr-4 pb-2 p-4 text-l font-bold cursor-pointer hover:text-white hover:bg-black"
          onClick={resetPlay}>
          Reset
        </button>
      </div>
    </>
  )
}
