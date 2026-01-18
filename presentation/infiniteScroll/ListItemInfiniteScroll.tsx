import FadeInImages from "../Images/FadeInImages"

interface listItemProps {
  number:number
}

const ListItemInfiniteScroll = ({number}:listItemProps) => {
  return(
    // <Image
    //   source={{uri:`https://picsum.photos/id/${number}/500/400`}}
    //   style={{
    //     height:400,
    //     width:'100%'
    //   }}
    // />
    <FadeInImages 
        uri={`https://picsum.photos/id/${number}/500/400`}
        style={{height:400,width:'100%'}}
        />
  )
}

export default ListItemInfiniteScroll
