export const getRandomNumbers = ({ maxNumber, minNumber }) => {
  const calcRandomNumber = () => Math.floor(Math.random() * (maxNumber - minNumber + 1)) + minNumber

  const numberToGuess = calcRandomNumber()
  let initialRandomNumber = calcRandomNumber()

  // Asegurarse de que los números sean diferentes
  while (initialRandomNumber === numberToGuess) {
    initialRandomNumber = calcRandomNumber()
  }

  console.log('Número a adivinar:', numberToGuess)
  console.log('Número inicial:', initialRandomNumber)

  return {
    numberToGuess,
    initialRandomNumber,
  }
}
