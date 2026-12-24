function Platform({ imgUrl, desc }) {
  return (
    <>
      <img src={imgUrl} />
      <p className="fs-4">{desc}</p>
    </>
  );
}

export default Platform;
