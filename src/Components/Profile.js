const user = {
    name: 'Dakalo Kulati',
    imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSO18HRNEf4l1JSj_vSMKOCJgRRSC1Cq23d1w&s',
    imageSize: 400,
  };
  
  export default function Profile() {
    return (
      <>
        <h1>{user.name}</h1>
        <img
          className="avatar"
          src={user.imageUrl}
          alt={'Photo of ' + user.name}
          style={{
            width: user.imageSize,
            height: user.imageSize,
            borderRadius: '50%'  
          }}
        />
      </>
    );
  }
  