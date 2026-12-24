function Platform({ imgUrl, desc }) {
  return (
    <>
      <img src={imgUrl} className="mb-5" style={{width:"40%"}} />
      <p className="small text-muted mx-auto" style={{width:"70%"}}>{desc}</p>
    </>
  );
}

export default Platform;
