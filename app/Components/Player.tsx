type ball={goal : string}

function Player(props:ball) {
  return <div>{props.goal}</div>
}
export default Player