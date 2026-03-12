type ListParams = {
  fuck : string
}
function List(props : ListParams) {
  return <p>{props.fuck}</p>
}
function Descreption() {
  return (
    <>
    <div>descreption</div>
    <List fuck="this ih the list" />
    </>
  )
}
export default Descreption